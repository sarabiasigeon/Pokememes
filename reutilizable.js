function construirColumnas(cols, filas) {
  const capas = { agua: new Set(), arena: new Set(), prado: new Set(), bosque: new Set() };
  cols.forEach((col) => {
    const x = col.x;
    for (let y = 0; y < filas; y++) {
      const enAgua = col.agua && y >= col.agua[0] && y <= col.agua[1];
      const enArena = col.arena && y >= col.arena[0] && y <= col.arena[1];
      const enPrado = col.prado && col.prado.some(([a, b]) => y >= a && y <= b);
      if (enAgua) capas.agua.add(x + "," + y);
      else if (enArena) capas.arena.add(x + "," + y);
      else if (enPrado) capas.prado.add(x + "," + y);
      else capas.bosque.add(x + "," + y);
    }
  });
  return capas;
}

function camaraSeguir(visorId, mapaId, pos, bloqueada) {
  if (bloqueada) return;
  const cam = document.getElementById(visorId);
  const mapa = document.getElementById(mapaId);
  if (!cam || !mapa || !mapa.children.length) return;
  const cell = mapa.children[0];
  if (!cell || typeof cell.offsetWidth !== "number" || !cell.offsetWidth) return;
  const pasoX = cell.offsetWidth + 2;
  const pasoY = cell.offsetHeight + 2;
  const px = 6 + pos.x * pasoX + cell.offsetWidth / 2;
  const py = 6 + pos.y * pasoY + cell.offsetHeight / 2;
  const mw = mapa.offsetWidth, mh = mapa.offsetHeight;
  const vw = cam.clientWidth, vh = cam.clientHeight;
  if (!vw || !vh || !mw || !mh) return;
  const dx = Math.min(0, Math.max(vw - mw, vw / 2 - px));
  const dy = Math.min(0, Math.max(vh - mh, vh / 2 - py));
  if (!isFinite(dx) || !isFinite(dy)) return;
  mapa.style.transform = `translate(${dx}px, ${dy}px)`;
}

function activarCamara(visorId, mapaId, obtenerPos, estaBloqueada) {
  const seguir = () => camaraSeguir(visorId, mapaId, obtenerPos(), estaBloqueada && estaBloqueada());
  window.addEventListener("resize", seguir);
  return seguir;
}
