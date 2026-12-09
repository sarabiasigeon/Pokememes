# Plantillas reutilizables 🧰

Codigo listo para copiar en **mapas, caminos y futuras secciones** del juego. El archivo `reutilizable.js` trae las dos plantillas; en el juego vivo estan integradas en `game.js` (funciones `construirColumnas` y `camara`).

## 1. Geografia por columnas (`construirColumnas`)

Define una seccion como una lista de **columnas** (una por franja vertical del mapa) y el constructor reparte cada casilla en su capa. Lo que no es agua, arena ni prado queda como bosque.

```js
const GEO_RIO = construirColumnas([
  { x: 0, agua: [1, 3], arena: [4, 5] },
  { x: 1, agua: [1, 3], arena: [4, 5] },
  { x: 2, agua: [1, 3], arena: [4, 5] },
  { x: 3, agua: [2, 4], arena: [5, 6], prado: [[7, 8]] }
], 10);

const RIO = GEO_RIO.agua;
const SAND = GEO_RIO.arena;
const PRADO = GEO_RIO.prado;
const BOSQUE = GEO_RIO.bosque;
```

- Cada columna: `x` mas tramos `[yDesde, yHasta]`. `prado` lleva listas de tramos porque puede haber varios: `prado: [[7, 8], [9, 9]]`.
- El segundo parametro es el numero de filas del mapa (10 en Pokememes).
- Para renombrar las capas (piedra, camino, lava...) cambia las claves del objeto `capas` y las condiciones.

## 2. Camara que sigue al jugador (`camaraSeguir` / `activarCamara`)

La ventana del mapa es un visor recortado; el mapa completo se mueve con `transform` para dejar al jugador centrado, sin pasarse de los bordes.

**HTML:**

```html
<div id="mapa-camara">
  <div id="mapa" class="mapa"></div>
</div>
```

**CSS:**

```css
#mapa-camara { overflow: hidden; border: 4px solid #2b2b2b; --casilla: 44px; height: calc(var(--casilla) * 7 + 10px); }
#mapa { width: max-content; transition: transform .16s ease-out; will-change: transform; }
.casilla { width: var(--casilla); height: var(--casilla); }
```

**JS:**

```js
const seguir = activarCamara("mapa-camara", "mapa",
  () => estado.posJugador,
  () => estado.salvaje || estado.jefatura
);
```

- El tercer parametro devuelve la posicion del jugador `{ x, y }` (se consulta en cada llamada, asi que siempre esta fresca).
- El cuarto parametro bloquea la camara (por ejemplo durante batallas); pasa `null` si no lo necesitas.
- Llama `seguir()` cada vez que el jugador cambie de casilla (al final de pintar el mapa). El `resize` ya queda conectado solo.
- El `transition: transform .16s ease-out` del CSS hace que el seguimiento sea suave.
- `camaraSeguir` centra al jugador siempre. En el juego vivo (`game.js`, funcion `camara`) hay una variante **camara gigante con zona muerta**: el visor muestra 9 filas, la camara se queda quieta mientras el jugador camina por lo visible y solo se desliza cuando se acerca a lo que no alcanza a ver (margen de 2 casillas, reiniciada en cada cambio de area).
