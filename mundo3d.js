let M3D = null;
const CARGADOR3D = typeof THREE !== "undefined" ? new THREE.TextureLoader() : null;

function textura3D(url) {
  const tex = CARGADOR3D.load(url);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  if (THREE.sRGBEncoding !== undefined) tex.encoding = THREE.sRGBEncoding;
  return tex;
}

function sprite3D(url, escala, y) {
  const mat = new THREE.SpriteMaterial({ map: textura3D(url), transparent: true });
  const s = new THREE.Sprite(mat);
  s.scale.set(escala, escala, 1);
  s.position.y = y;
  return s;
}

function tipoCasilla3D(x, y) {
  const ed = EDIFICIOS.find((e) => e.area === estado.area && x >= e.x && x < e.x + e.w && y >= e.y && y < e.y + e.h);
  if (ed) return ed.puerta.x === x && ed.puerta.y === y ? "puerta" : "edificio";
  if (estado.area === 4) {
    if (PRADO4.has(x + "," + y)) return "prado";
    if (CAMINO4N.has(x + "," + y) || CAMINO4S.has(x + "," + y) || CAMINO4.has(x + "," + y)) return "tierra";
    return "montana";
  }
  if (x < anchoPisoFila(y)) return "piso";
  if (CAMINOS_TOWN[estado.area] && CAMINOS_TOWN[estado.area].has(x + "," + y)) return "tierra";
  if ((estado.area === 1 || estado.area === 3) && PRADO.has(x + "," + y)) return "prado";
  return "hierba";
}

function enZonaOscura3D(x, y) {
  return estado.zonas.some((z) => z.celdas.some((celda) => celda.x === x && celda.y === y));
}

function iniciarMundo3D() {
  if (M3D || typeof THREE === "undefined") return;
  const cont = $("#mundo3d");
  if (!cont) return;
  try {
    document.body.classList.add("modo3d");
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(cont.clientWidth, cont.clientHeight);
    if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
    cont.appendChild(renderer.domElement);
    const escena = new THREE.Scene();
    escena.background = new THREE.Color(0x9fd4ef);
    escena.fog = new THREE.Fog(0x9fd4ef, 16, 34);
    const camara3d = new THREE.PerspectiveCamera(55, cont.clientWidth / Math.max(1, cont.clientHeight), 0.1, 120);
    escena.add(new THREE.AmbientLight(0xffffff, 0.65));
    const sol = new THREE.DirectionalLight(0xfff4d6, 0.9);
    sol.position.set(8, 14, 6);
    escena.add(sol);
    const grupo = new THREE.Group();
    escena.add(grupo);
    M3D = { renderer, escena, camara3d, grupo, area: null, jugador: null, objetivo: new THREE.Vector3(), desde: new THREE.Vector3(), listo: false };
    window.addEventListener("resize", () => {
      const w = cont.clientWidth, h = Math.max(1, cont.clientHeight);
      M3D.renderer.setSize(w, h);
      M3D.camara3d.aspect = w / h;
      M3D.camara3d.updateProjectionMatrix();
    });
    animarMundo3D();
  } catch (e) {
    document.body.classList.remove("modo3d");
    M3D = null;
  }
}

function material3D(color) {
  return new THREE.MeshLambertMaterial({ color });
}

function limpiarGrupo3D() {
  while (M3D.grupo.children.length) {
    const c = M3D.grupo.children.pop();
    if (c.geometry) c.geometry.dispose();
    if (c.material && c.material.dispose) c.material.dispose();
  }
}

function construirMundo3D() {
  if (!M3D) return;
  limpiarGrupo3D();
  M3D.area = estado.area;
  const geoSuelo = new THREE.BoxGeometry(1, 0.4, 1);
  const materiales = {};
  const mat = (c) => materiales[c] || (materiales[c] = material3D(c));
  for (let y = 0; y < MAPA_FILAS; y++) {
    for (let x = 0; x < MAPA_COLS; x++) {
      const tipo = tipoCasilla3D(x, y);
      const oscuro = enZonaOscura3D(x, y);
      let color = 0xa8d48a;
      if (tipo === "piso") color = 0xd9cfae;
      else if (tipo === "tierra" || tipo === "puerta") color = 0xb59a6a;
      else if (tipo === "prado") color = oscuro ? 0x2e5c33 : 0x6aa84f;
      else if (tipo === "hierba") color = oscuro ? 0x3a5c40 : 0xa8d48a;
      else if (tipo === "montana") color = 0x57534e;
      const suelo = new THREE.Mesh(geoSuelo, mat(color));
      suelo.position.set(x, 0, y);
      M3D.grupo.add(suelo);
      if (tipo === "prado") {
        const mechon = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 5), mat(oscuro ? 0x1e3d24 : 0x4e8c3a));
        mechon.position.set(x + ((x * 7 + y * 3) % 3 - 1) * 0.22, 0.55, y + ((y * 5 + x) % 3 - 1) * 0.22);
        M3D.grupo.add(mechon);
      } else if (tipo === "montana") {
        const alto = 1.6 + ((x * 11 + y * 7) % 5) * 0.5;
        const pico = new THREE.Mesh(new THREE.ConeGeometry(0.75, alto, 6), mat(x % 2 ? 0x6b7280 : 0x57534e));
        pico.position.set(x, 0.2 + alto / 2, y);
        M3D.grupo.add(pico);
        if ((x * 3 + y) % 4 === 0) {
          const nieve = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.5, 6), mat(0xf4f6f8));
          nieve.position.set(x, 0.2 + alto - 0.22, y);
          M3D.grupo.add(nieve);
        }
      } else if (tipo === "hierba" && (x * 5 + y * 3) % 4 === 0) {
        const arbusto = new THREE.Mesh(new THREE.SphereGeometry(0.32, 6, 5), mat(0x4e8c3a));
        arbusto.position.set(x, 0.55, y);
        M3D.grupo.add(arbusto);
      }
    }
  }
  EDIFICIOS.filter((e) => e.area === estado.area).forEach((e) => {
    const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(e.w - 0.2, 2, e.h - 0.2), mat(e.tipo === "gimnasio" ? 0x8b7bd8 : e.tipo === "tienda" ? 0xd98f4e : e.tipo === "centro" ? 0xe57373 : 0xb0713f));
    cuerpo.position.set(e.x + e.w / 2 - 0.5, 1.2, e.y + e.h / 2 - 0.5);
    M3D.grupo.add(cuerpo);
    const techo = new THREE.Mesh(new THREE.ConeGeometry(Math.max(e.w, e.h) * 0.72, 1.2, 4), mat(e.tipo === "gimnasio" ? 0x5b4bb5 : 0x8a4423));
    techo.position.set(e.x + e.w / 2 - 0.5, 2.8, e.y + e.h / 2 - 0.5);
    techo.rotation.y = Math.PI / 4;
    M3D.grupo.add(techo);
    const puerta = new THREE.Mesh(new THREE.BoxGeometry(0.6, 1, 0.15), mat(0x4a2c12));
    puerta.position.set(e.puerta.x, 0.7, e.puerta.y + 0.45);
    M3D.grupo.add(puerta);
  });
  Object.keys(LETREROS[estado.area] || {}).forEach((celda) => {
    const [lx, ly] = celda.split(",").map(Number);
    const poste = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.9, 0.12), mat(0x5d3a1e));
    poste.position.set(lx, 0.65, ly);
    M3D.grupo.add(poste);
    const tabla = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.1), mat(0x8a5a2e));
    tabla.position.set(lx, 1.2, ly);
    M3D.grupo.add(tabla);
  });
  estado.objetos.forEach((o) => {
    const esfera = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), mat(0xe5484d));
    esfera.position.set(o.x, 0.75, o.y);
    M3D.grupo.add(esfera);
  });
  NPCS.filter((n) => n.area === estado.area).forEach((n) => {
    const s = sprite3D(datosPixel("npc:" + n.nombre, PIX_PERSONA, paletaPersona(n)), n.jefe ? 1.35 : 1.15, 0.85);
    s.position.set(n.x, 0.85, n.y);
    M3D.grupo.add(s);
  });
  const svgJugador = "data:image/svg+xml," + encodeURIComponent(spriteJugadorPixel(estado.activo, "abajo", 0));
  M3D.jugador = sprite3D(svgJugador, 1.2, 0.8);
  M3D.jugador.position.set(estado.posJugador.x, 0.8, estado.posJugador.y);
  M3D.desde.copy(M3D.jugador.position);
  M3D.grupo.add(M3D.jugador);
}

function sincronizarMundo3D() {
  if (typeof THREE === "undefined") return;
  if (!M3D) iniciarMundo3D();
  if (!M3D) return;
  if (M3D.area !== estado.area) construirMundo3D();
  if (!M3D.jugador) return;
  M3D.objetivo.set(estado.posJugador.x, 0.8, estado.posJugador.y);
}

function animarMundo3D() {
  requestAnimationFrame(animarMundo3D);
  if (!M3D || !M3D.jugador) return;
  M3D.desde.lerp(M3D.objetivo, 0.14);
  M3D.jugador.position.x = M3D.desde.x;
  M3D.jugador.position.z = M3D.desde.z;
  M3D.jugador.position.y = 0.8 + Math.abs(Math.sin(Date.now() / 220)) * 0.08;
  M3D.camara3d.position.set(M3D.desde.x, 6.5, M3D.desde.z + 8.5);
  M3D.camara3d.lookAt(M3D.desde.x, 1, M3D.desde.z - 2);
  M3D.renderer.render(M3D.escena, M3D.camara3d);
}
