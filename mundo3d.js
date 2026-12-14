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

function azar3D(x, y, k, n) {
  return (x * 928371 + y * 123457 + k * 7919) % n;
}

function tipoCasilla3D(x, y) {
  const ed = EDIFICIOS.find((e) => e.area === estado.area && x >= e.x && x < e.x + e.w && y >= e.y && y < e.y + e.h);
  if (ed) return ed.puerta.x === x && ed.puerta.y === y ? "puerta" : "edificio";
  if (x < anchoPisoFila(y)) return "piso";
  if (CAMINOS_TOWN[estado.area] && CAMINOS_TOWN[estado.area].has(x + "," + y)) return "tierra";
  if (PRADO.has(x + "," + y)) return "prado";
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
    renderer.setSize(Math.max(1, cont.clientWidth), Math.max(1, cont.clientHeight));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
    cont.appendChild(renderer.domElement);
    const escena = new THREE.Scene();
    escena.background = new THREE.Color(0x9fd4ef);
    escena.fog = new THREE.Fog(0x9fd4ef, 18, 38);
    const camara3d = new THREE.PerspectiveCamera(50, Math.max(1, cont.clientWidth) / Math.max(1, cont.clientHeight), 0.1, 120);
    escena.add(new THREE.HemisphereLight(0xe8f6ff, 0x7fa860, 0.85));
    escena.add(new THREE.AmbientLight(0xffffff, 0.35));
    const sol = new THREE.DirectionalLight(0xfff3d9, 1.0);
    sol.position.set(8, 14, 6);
    sol.castShadow = true;
    sol.shadow.mapSize.width = 1024;
    sol.shadow.mapSize.height = 1024;
    sol.shadow.camera.left = -14;
    sol.shadow.camera.right = 14;
    sol.shadow.camera.top = 14;
    sol.shadow.camera.bottom = -14;
    sol.shadow.camera.near = 1;
    sol.shadow.camera.far = 45;
    escena.add(sol);
    escena.add(sol.target);
    const grupo = new THREE.Group();
    escena.add(grupo);
    const nubes = new THREE.Group();
    escena.add(nubes);
    for (let i = 0; i < 7; i++) {
      const nube = new THREE.Group();
      const matNube = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const piezas = [[0, 0, 0, 1.6, 0.5, 0.9], [0.9, 0.25, 0.1, 1.0, 0.45, 0.7], [-0.8, 0.2, -0.1, 0.9, 0.4, 0.7]];
      piezas.forEach(([px, py, pz, w, h, d]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), matNube);
        m.position.set(px, py, pz);
        nube.add(m);
      });
      nube.position.set(-6 + azar3D(i, 3, 1, 34), 8.5 + azar3D(i, 7, 2, 40) / 10, -4 + azar3D(i, 11, 3, 18));
      nube.userData.vel = 0.12 + azar3D(i, 5, 4, 20) / 100;
      nubes.add(nube);
    }
    M3D = { renderer, escena, camara3d, grupo, nubes, sol, cont, area: null, jugador: null, acompanante: null, objetos3d: [], mats: {}, ancho: 0, alto: 0, objetivo: new THREE.Vector3(), desde: new THREE.Vector3(), fase: 0, listo: false };
    window.addEventListener("resize", () => medirMundo3D());
    animarMundo3D();
  } catch (e) {
    M3D = null;
    cont.textContent = "\u26a0\ufe0f Este juego es 3D y tu navegador no activ\u00f3 WebGL. Actualiza Chrome o activa la aceleraci\u00f3n de hardware.";
  }
}

function medirMundo3D() {
  if (!M3D) return;
  const w = Math.max(1, M3D.cont.clientWidth);
  const h = Math.max(1, M3D.cont.clientHeight);
  M3D.renderer.setSize(w, h);
  M3D.camara3d.aspect = w / h;
  M3D.camara3d.updateProjectionMatrix();
}

function material3D(color) {
  if (!M3D.mats[color]) M3D.mats[color] = new THREE.MeshLambertMaterial({ color });
  return M3D.mats[color];
}

function caja3D(w, h, d, color, x, y, z, sombra) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material3D(color));
  m.position.set(x, y, z);
  if (sombra) {
    m.castShadow = true;
    m.receiveShadow = true;
  }
  return m;
}

function limpiarGrupo3D() {
  while (M3D.grupo.children.length) {
    const c = M3D.grupo.children.pop();
    c.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
  }
  Object.keys(M3D.mats).forEach((k) => {
    M3D.mats[k].dispose();
    delete M3D.mats[k];
  });
}

function voxelPersona(p, jefe) {
  const g = new THREE.Group();
  const piel = p.piel || "#e8b98a";
  const camisa = p.camisa || "#4a90d9";
  const pantalon = p.pantalon || "#3b4a63";
  const pelo = p.pelo || "#4a3220";
  const gorra = p.gorra || null;
  const c = (hex) => new THREE.Color(hex).getHex();
  g.add(caja3D(0.15, 0.36, 0.16, c(pantalon), -0.11, 0.18, 0, true));
  g.add(caja3D(0.15, 0.36, 0.16, c(pantalon), 0.11, 0.18, 0, true));
  g.add(caja3D(0.44, 0.5, 0.27, c(camisa), 0, 0.61, 0, true));
  const brazoI = caja3D(0.12, 0.44, 0.15, c(camisa), -0.29, 0.62, 0, true);
  const brazoD = caja3D(0.12, 0.44, 0.15, c(camisa), 0.29, 0.62, 0, true);
  g.add(brazoI);
  g.add(brazoD);
  g.add(caja3D(0.34, 0.32, 0.3, c(piel), 0, 1.03, 0, true));
  if (gorra) {
    g.add(caja3D(0.37, 0.13, 0.33, c(gorra), 0, 1.24, 0, true));
    g.add(caja3D(0.3, 0.05, 0.16, c(gorra), 0, 1.17, 0.22, true));
  } else {
    g.add(caja3D(0.36, 0.13, 0.32, c(pelo), 0, 1.24, 0, true));
  }
  if (jefe) g.add(caja3D(0.5, 0.08, 0.33, 0xf2c531, 0, 0.34, 0, true));
  g.userData.brazos = [brazoI, brazoD];
  return g;
}

function arbol3D(x, y, conNieve) {
  const g = new THREE.Group();
  const tono = [0x3e8c3a, 0x2f7a33, 0x4a9c44][azar3D(x, y, 5, 3)];
  g.add(caja3D(0.24, 0.5, 0.24, 0x6b4a2a, 0, 0.25, 0, true));
  g.add(caja3D(0.85, 0.4, 0.85, tono, 0, 0.65, 0, true));
  g.add(caja3D(0.6, 0.36, 0.6, tono, 0, 1.0, 0, true));
  g.add(caja3D(0.36, 0.3, 0.36, tono, 0, 1.3, 0, true));
  if (conNieve) g.add(caja3D(0.3, 0.14, 0.3, 0xf4f8fb, 0, 1.48, 0, true));
  return g;
}

function roca3D(x, y) {
  const g = new THREE.Group();
  const tono = [0x7a8288, 0x6b7278, 0x8a9198][azar3D(x, y, 6, 3)];
  g.add(caja3D(0.8, 0.55, 0.8, tono, 0, 0.27, 0, true));
  g.add(caja3D(0.5, 0.4, 0.5, tono, 0.08, 0.72, -0.05, true));
  return g;
}

function construirMundo3D() {
  if (!M3D) return;
  limpiarGrupo3D();
  M3D.area = estado.area;
  M3D.zonasRef = estado.zonas;
  M3D.objetos3d = [];
  const base = new THREE.Mesh(new THREE.BoxGeometry(MAPA_COLS + 2, 0.6, MAPA_FILAS + 2), material3D(0x4a3b28));
  base.position.set(MAPA_COLS / 2 - 0.5, -0.42, MAPA_FILAS / 2 - 0.5);
  base.receiveShadow = true;
  M3D.grupo.add(base);
  const geoSuelo = new THREE.BoxGeometry(0.94, 0.5, 0.94);
  for (let y = 0; y < MAPA_FILAS; y++) {
    for (let x = 0; x < MAPA_COLS; x++) {
      const tipo = tipoCasilla3D(x, y);
      const oscuro = enZonaOscura3D(x, y);
      let color = 0x8fce6e;
      if (tipo === "piso") color = [0xe2d7b8, 0xdccfae, 0xe8ddc0][azar3D(x, y, 1, 3)];
      else if (tipo === "tierra" || tipo === "puerta") color = [0xcbb27f, 0xc4a973][azar3D(x, y, 2, 2)];
      else if (tipo === "prado") color = oscuro ? 0x2f5d36 : [0x5fae4a, 0x57a644, 0x67b551][azar3D(x, y, 3, 3)];
      else if (tipo === "hierba") color = oscuro ? 0x3a5c40 : [0x8fce6e, 0x86c766, 0x97d477][azar3D(x, y, 1, 3)];
      else if (tipo === "montana") color = [0x8a9a6a, 0x82925f][azar3D(x, y, 4, 2)];
      const suelo = new THREE.Mesh(geoSuelo, material3D(color));
      suelo.position.set(x, 0, y);
      suelo.receiveShadow = true;
      M3D.grupo.add(suelo);
      if (tipo === "prado") {
        const tono = oscuro ? 0x1e4226 : 0x3e8c3a;
        for (let k = 0; k < 3; k++) {
          const mx = x + (azar3D(x, y, 10 + k, 7) / 10 - 0.3);
          const mz = y + (azar3D(x, y, 20 + k, 7) / 10 - 0.3);
          M3D.grupo.add(caja3D(0.16, 0.34 + azar3D(x, y, 30 + k, 5) / 20, 0.16, tono, mx, 0.42, mz, false));
        }
      } else {
        const dado = azar3D(x, y, 9, 100);
        if (tipo === "hierba" && dado < 22) {
          M3D.grupo.add(caja3D(0.5, 0.28, 0.5, 0x4a8c3e, x, 0.38, y, false));
        } else if (tipo === "hierba" && dado >= 22 && dado < 30) {
          const flor = [0xffffff, 0xf2c531, 0xe0559a][azar3D(x, y, 11, 3)];
          M3D.grupo.add(caja3D(0.06, 0.2, 0.06, 0x3e8c3a, x, 0.34, y, false));
          M3D.grupo.add(caja3D(0.14, 0.1, 0.14, flor, x, 0.47, y, false));
        } else if (tipo === "tierra" && dado < 10) {
          M3D.grupo.add(caja3D(0.2, 0.12, 0.2, 0x9a8a68, x, 0.3, y, false));
        }
      }
    }
  }
  EDIFICIOS.filter((e) => e.area === estado.area).forEach((e) => {
    const cx = e.x + e.w / 2 - 0.5;
    const cz = e.y + e.h / 2 - 0.5;
    const cuerpo = { tienda: 0xd98f4e, centro: 0xe57373, gimnasio: 0x8b7bd8, casa: 0xb0713f }[e.tipo];
    M3D.grupo.add(caja3D(e.w - 0.3, 2.2, e.h - 0.3, cuerpo, cx, 1.1, cz, true));
    const techoColor = e.tipo === "gimnasio" ? 0x5b4bb5 : e.tipo === "centro" ? 0xa8443f : 0x8a4423;
    const techo = new THREE.Mesh(new THREE.ConeGeometry(Math.max(e.w, e.h) * 0.75, 1.1, 4), material3D(techoColor));
    techo.position.set(cx, 2.75, cz);
    techo.rotation.y = Math.PI / 4;
    techo.castShadow = true;
    M3D.grupo.add(techo);
    M3D.grupo.add(caja3D(0.34, 0.34, 0.08, 0xbfe3f2, e.puerta.x - 0.85, 1.5, e.y + e.h - 0.42, false));
    M3D.grupo.add(caja3D(0.34, 0.34, 0.08, 0xbfe3f2, e.puerta.x + 0.85, 1.5, e.y + e.h - 0.42, false));
    M3D.grupo.add(caja3D(0.62, 1.0, 0.1, 0x4a2c12, e.puerta.x, 0.72, e.puerta.y + 0.42, false));
    M3D.grupo.add(caja3D(0.1, 0.1, 0.12, 0xf2c531, e.puerta.x + 0.18, 0.72, e.puerta.y + 0.48, false));
    if (e.tipo === "tienda") {
      for (let i = 0; i < 4; i++) {
        M3D.grupo.add(caja3D(0.34, 0.1, 0.6, i % 2 ? 0xf5f0e6 : 0xe5484d, e.x + 0.35 + i * 0.42, 2.05, e.y + e.h + 0.05, false));
      }
    } else if (e.tipo === "centro") {
      M3D.grupo.add(caja3D(0.5, 0.14, 0.14, 0xffffff, cx, 3.35, cz, false));
      M3D.grupo.add(caja3D(0.14, 0.5, 0.14, 0xffffff, cx, 3.35, cz, false));
    } else if (e.tipo === "gimnasio") {
      M3D.grupo.add(caja3D(0.9, 0.16, 0.16, 0xf2c531, cx, 2.0, e.y + e.h - 0.4, false));
    }
  });
  Object.keys(LETREROS[estado.area] || {}).forEach((celda) => {
    const [lx, ly] = celda.split(",").map(Number);
    M3D.grupo.add(caja3D(0.12, 0.8, 0.12, 0x5d3a1e, lx, 0.55, ly, true));
    M3D.grupo.add(caja3D(0.9, 0.55, 0.1, 0x8a5a2e, lx, 1.15, ly, true));
    M3D.grupo.add(caja3D(0.74, 0.4, 0.06, 0xe8ddc0, lx, 1.15, ly + 0.06, false));
  });
  estado.objetos.forEach((o) => {
    const def = PIX_OBJETOS[o.tipo];
    if (!def) return;
    const s = sprite3D(datosPixel("objeto:" + o.tipo, def.filas, def.paleta), 0.7, 0.8);
    s.position.set(o.x, 0.8, o.y);
    M3D.grupo.add(s);
    M3D.objetos3d.push({ s, base: 0.8, fase: azar3D(o.x, o.y, 12, 628) / 100 });
  });
  NPCS.filter((n) => n.area === estado.area).forEach((n) => {
    const persona = voxelPersona(n.pixel, n.jefe);
    persona.position.set(n.x, 0.25, n.y);
    if (n.jefe) persona.scale.set(1.2, 1.2, 1.2);
    M3D.grupo.add(persona);
  });
  estado.zonas.forEach((z) => {
    if (!z.visible || typeof SPRITES === "undefined" || !SPRITES[z.id]) return;
    const s = sprite3D("data:image/svg+xml," + encodeURIComponent(SPRITES[z.id]), 0.85, 0.65);
    s.position.set(z.visible.x, 0.65, z.visible.y);
    M3D.grupo.add(s);
    M3D.objetos3d.push({ s, base: 0.65, fase: azar3D(z.visible.x, z.visible.y, 15, 628) / 100 });
  });
  const personaJugador = voxelPersona({ gorra: "#d94f52", piel: "#e8b98a", camisa: "#d94f52", pantalon: "#3b5b8f" }, false);
  personaJugador.position.set(estado.posJugador.x, 0.25, estado.posJugador.y);
  M3D.grupo.add(personaJugador);
  M3D.jugador = personaJugador;
  M3D.desde.set(estado.posJugador.x, 0.25, estado.posJugador.y);
  M3D.objetivo.copy(M3D.desde);
  M3D.rastro = [{ x: estado.posJugador.x, z: estado.posJugador.y }];
  M3D.acompanante = null;
  if (estado.activo && typeof SPRITES !== "undefined" && SPRITES[estado.activo]) {
    const compi = sprite3D("data:image/svg+xml," + encodeURIComponent(SPRITES[estado.activo]), 0.9, 0.6);
    compi.position.set(estado.posJugador.x, 0.6, estado.posJugador.y + 0.9);
    M3D.grupo.add(compi);
    M3D.acompanante = compi;
  }
}

function sincronizarMundo3D() {
  if (typeof THREE === "undefined") return;
  if (!M3D) iniciarMundo3D();
  if (!M3D) return;
  if (M3D.ancho !== M3D.cont.clientWidth || M3D.alto !== M3D.cont.clientHeight) {
    M3D.ancho = M3D.cont.clientWidth;
    M3D.alto = M3D.cont.clientHeight;
    medirMundo3D();
  }
  if (M3D.area !== estado.area || M3D.zonasRef !== estado.zonas) construirMundo3D();
  if (!M3D.jugador) return;
  M3D.objetivo.set(estado.posJugador.x, 0.25, estado.posJugador.y);
  if (!M3D.rastro) M3D.rastro = [];
  const ultima = M3D.rastro[M3D.rastro.length - 1];
  if (!ultima || ultima.x !== estado.posJugador.x || ultima.z !== estado.posJugador.y) {
    M3D.rastro.push({ x: estado.posJugador.x, z: estado.posJugador.y });
    if (M3D.rastro.length > 14) M3D.rastro.shift();
  }
}

function animarMundo3D() {
  requestAnimationFrame(animarMundo3D);
  if (!M3D || !M3D.jugador) return;
  const t = Date.now();
  M3D.desde.lerp(M3D.objetivo, 0.16);
  const dx = M3D.objetivo.x - M3D.desde.x;
  const dz = M3D.objetivo.z - M3D.desde.z;
  const dist = Math.sqrt(dx * dx + dz * dz);
  if (dist > 0.03) {
    M3D.fase += 0.32;
    const swing = Math.sin(M3D.fase) * 0.55;
    if (M3D.jugador.userData.brazos) {
      M3D.jugador.userData.brazos[0].rotation.x = swing;
      M3D.jugador.userData.brazos[1].rotation.x = -swing;
    }
    M3D.jugador.position.y = 0.25 + Math.abs(Math.sin(M3D.fase)) * 0.06;
    const objetivoRot = Math.atan2(dx, dz);
    let diff = objetivoRot - M3D.jugador.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    M3D.jugador.rotation.y += diff * 0.25;
  } else {
    M3D.fase = 0;
    if (M3D.jugador.userData.brazos) {
      M3D.jugador.userData.brazos[0].rotation.x *= 0.8;
      M3D.jugador.userData.brazos[1].rotation.x *= 0.8;
    }
    M3D.jugador.position.y = 0.25;
  }
  M3D.jugador.position.x = M3D.desde.x;
  M3D.jugador.position.z = M3D.desde.z;
  if (M3D.acompanante) {
    const atras = M3D.rastro[Math.max(0, M3D.rastro.length - 7)] || { x: M3D.desde.x, z: M3D.desde.z };
    M3D.acompanante.position.x += (atras.x - M3D.acompanante.position.x) * 0.07;
    M3D.acompanante.position.z += (atras.z + 0.85 - M3D.acompanante.position.z) * 0.07;
    M3D.acompanante.position.y = 0.6 + Math.sin(t / 260) * 0.07;
  }
  M3D.objetos3d.forEach((o) => {
    o.s.position.y = o.base + Math.sin(t / 380 + o.fase) * 0.1;
  });
  M3D.nubes.children.forEach((nube) => {
    nube.position.x += nube.userData.vel;
    if (nube.position.x > MAPA_COLS + 8) nube.position.x = -8;
  });
  M3D.sol.position.set(M3D.desde.x + 8, 14, M3D.desde.z + 6);
  M3D.sol.target.position.set(M3D.desde.x, 0, M3D.desde.z);
  M3D.sol.target.updateMatrixWorld();
  M3D.camara3d.position.set(M3D.desde.x, 7.2, M3D.desde.z + 8.8);
  M3D.camara3d.lookAt(M3D.desde.x, 0.6, M3D.desde.z - 1.5);
  M3D.renderer.render(M3D.escena, M3D.camara3d);
}
