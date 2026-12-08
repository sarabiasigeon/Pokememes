# Pokememes 🔥🐦🌵🗡️🌑🦶☁️🥚🍜

![Portada de Pokememes](portada.png)

🔊 **Sonidos chiptune sin archivos**: todo el audio se genera en vivo con Web Audio API — pasos, hablar con NPCs, puertas de casas, ataques, golpes y críticos, curación, veneno, Zapato Poké, captura, subida de nivel, monedas, tienda, cambios de área, victoria, derrota y la fanfarria de la medalla. Botón 🔊/🔇 para silenciar (se recuerda tu preferencia).

🕹️ **TODO en pixel art estilo GBA (gens 3-5)**: tiles de 16×16 píxeles con detalles de los clásicos — hierba con mechones y flores, techos con brillo y sombra, muros con ventanas, toldo a rayas en la tienda, letrero con cruz en el centro, puertas con marco y escalón. Tu entrenador es un sprite estilo GBA con gorra, mochila y **animación de caminar en 4 direcciones** (y la cabeza de tu pokememe activo, como siempre). Al pisar la hierba, los mechones tapan tus pies. Los **9 pokememes son sprites de pixel art puro**: cada diseño original se muestreó a una rejilla de 48×48 píxeles con paleta limpia de 24 colores y se dibuja píxel a píxel sin difuminado, con escala entera — la misma criatura de siempre, con look GBA. En batalla hay plataformas de hierba bajo los pokememes y las barras de PS cambian de verde a amarillo y rojo. El movimiento es por casillas (cuadrícula 20×10).

Juego de batalla por turnos estilo Pokémon, 100% navegador (cero dependencias, cero build).
Elige entre tres monstruos legendarios y pelea contra el resto:

## Los monstruos

| Monstruo | Tipo | Descripción |
|---|---|---|
| **Pigeon** | Volador | Una paloma gordita e imponente. Ataques: Picotazo Gordo, Ala Borrachona, Migas de Pan y el especial ⭐ **BOMBA DE PICHÍ**. |
| **Nopal** | Planta | Un nopal con la cara pintada con lápiz labial. Ataques: Lluvia de Púas, Nopalazo, Pedicure Secreto y el especial ⭐ **Lápiz Labial ETERNO** (drena vida). |
| **Machete Oxidado** | Metal | Un machete herrumbroso con brazos de aura gaseosa. Ataques: Tajo Oxidado (puede envenenar con tétanos), Puño de Aura, Puliendos y el especial ⭐ **PERCUTIR TODO**. |
| **Banana Negra** | Veneno | Una banana tan negra que la oscuridad le saca fotos. Ataques: Latigazo Blandito, Mancha Infame (envenena), Aguacate Prestado y el especial ⭐ **NOCHE DE BANANA**. |
| **Incapie** | Lucha | Cuerpo chiquito, pies GIGANTES con cordones. Ataques: Patadón de Gigante, Pisotón Aplasta-Óxido, Tenis Nuevos y el especial ⭐ **PATADA DE 40 METROS**. |
| **Jelly Fit** | Agua | Una nube cuajada con dos patitas, no se le ve el cuerpo. Ataques: Gotines Cuajados, Bofetón Húmedo, Recarga de Nube y el especial ⭐ **TSUNAMI DE JELLY**. |
| **Masca Huevos** | Normal | Un huevo ovalado con marcas de mordida. Ataques: Mordisco Tímido, Cascarazo, Yema Ardiente y el especial ⭐ **MASCADA REGENERADORA** (se mete en una boca, se hace mascar y recupera 46 PS). |
| **Fantacaldo** | Fantasma | Caldo de pollo vivo con la cara en la pata. Ataques: Pozolera Fantasmal, Mordisco del Ancestro, Recalentadito y el especial ⭐ **SOPA DEL MÁS ALLÁ**. |
| **Valla Dolid** | Siniestro | Duende lector de mangas, chiquito y flacucho, con lentes redondos y su tomo 43 siempre en la mano. Ataques: Golpe de Tomo, Leer en Silencio y el especial ⭐ **SPOILER FINAL**. |

## Tabla de tipos (oficial de Pokémon, Gen VI+)

Superficaz ×2 en verde, poco eficaz ×0.5 en gris, **IMMUNE ×0** en rojo:

| Ataque ▼ / Defensa ▶ | Normal | Agua | Planta | Volador | Veneno | Lucha | Fantasma | Metal | Siniestro |
|---|---|---|---|---|---|---|---|---|---|
| **Normal** | | | | | | | **×0** | ×0.5 | |
| **Fuego** | | | ×2 | | | | | ×0.5 | |
| **Agua** | | ×0.5 | ×0.5 | | | | | ×0.5 | |
| **Planta** | | ×2 | ×0.5 | ×0.5 | ×0.5 | | | ×0.5 | |
| **Volador** | | | ×2 | | | ×2 | | ×0.5 | |
| **Veneno** | | | ×2 | | ×0.5 | | | **×0** | |
| **Lucha** | ×2 | | | ×0.5 | ×0.5 | | **×0** | ×2 | ×2 |
| **Fantasma** | **×0** | | | | | | ×2 | | |
| **Metal** | | ×0.5 | | | | | | ×0.5 | |
| **Siniestro** | | | | | | ×0.5 | ×2 | | ×0.5 |

Datos curiosos del roster:
- **Pigeon** (Volador) pica fuerte a Nopal 🌵 y a Incapie 🦶.
- **Masca Huevos** 🥚 no toca a **Fantacaldo** 🍜: el fantasma viene y se va. Su único daño posible es a los demás tipos.
- **Banana Negra** 🌑 no puede pudrir metales (**×0** contra el Machete).
- **Incapie** 🦶 traqué al Machete (Lucha ×2 vs Metal) pero no puede con Fantacaldo.
- **Valla Dolid** ya leyó tu derrota: sus lentes ven el futuro, pega fuerte a Fantacaldo (Siniestro ×2 vs Fantasma) pero Incapie lo trae de brutos (Lucha ×2 vs Siniestro).
- El agua ya no oxida nada aquí: la tabla oficial marca Agua ×0.5 vs Metal.

Ataque superficaz = daño ×2. Ataque chafa = daño ×0.5.

## Cómo jugar

1. Abre `index.html` en tu navegador (o sírvelo con `python3 -m http.server` para jugar por GitHub Pages).
2. Pulsa **¡A PELEAR!** y elige tu monstruo.
3. Cada turno eliges un ataque; la CPU responde. Gana quien deje al otro en K.O.
4. **Modo cadena** 🔗: al derrotar a un rival, entra de inmediato otro monstruo (en orden aleatorio). Tu monstruo conserva su HP entre peleas, recibe +25% de HP de descanso y se limpia veneno/estados. Si derrotas a los 7 rivales: 👑 **CAMPEÓN POKEMEME**. Si caes, te muestra tu racha de victorias.
5. El ataque ⭐ **ESPECIAL** es el más potente, pero necesita 3 turnos de recarga.

Extras: golpes críticos, envenenamiento por óxido, curaciones, chips de estado, log de batalla con comentarios y números de daño flotantes.

## Mapa experimental 🗺️ y sistema de niveles

Pulsa **🗺️ EXPLORAR EL MAPA** en el título para jugar el modo de exploración:

1. Elige tu monstruo inicial (Nv. 5) y aparecerás en un mapa de 20×10 casillas. Tu personaje es un entrenador 2D que lleva en la **cabeza al pokememe activo** (cámbialo tocando a un miembro del equipo). El mapa se ve **completo en vertical** (las 10 filas de una vez, para que siempre veas por dónde van los caminos y las falsas salidas del laberinto) y si tu pantalla es estrecha, la cámara sigue al jugador hacia los lados. Pulsa el botón **📦 MOCHILA** para abrir tu inventario: ahí están los objetos (poción, zapato, caramelo), las monedas 💰, la medalla 🏅 y los **MINIMAPAS de las 3 áreas de un vistazo** (Ruta Bigato, Camino Zigzag con sus pasillos y prado laberíntico, y Pueblo Machaca). El área actual va resaltada y grande, las otras en pequeñito. Se ven pueblos 🟩/edificios (tienda azul, centro rojo, gimnasio morado), caminos, rocas, vallas, zonas oscuras, objetos escondidos (puntos amarillos) y **tu posición con un punto rojo parpadeante**.
2. Al oeste está **PUEBLO BIGATO**, de 10×9 casillas (el tamaño exacto de la pantalla de los primeros Pokémon de Game Boy):
   - 🏪 **TIENDA**: compra con monedas 💰 (🧪 Poción 30, 👟 Zapato Dorado 50, 🍬 Caramelo Raro 80).
   - 🏥 **Centro Pokememe** (casa roja): cura a tu equipo gratis.
   - 🏠 **Casa de Doña Yema**: consejos de abuela.
   - **4 NPCs** (Profe Ratón, Niño Turbo, Abuela Katia, Corredor Novato): chócalos para que te expliquen cómo funciona todo.
3. Muévete con el **D-pad táctil** (en móvil) o con **WASD / flechas** del teclado.
4. Los otros 8 pokememes se esconden en el **PRADO ALTO** 🌿: toda la maleza está junta en una sola mancha de hierba alta al este del pueblo (y otro prado igual al este de Pueblo Machaca). Dentro del prado, las **ZONAS OSCURAS** 🌑 te dicen **DÓNDE** hay un pokememe, pero **NO CUÁL** te saltará hasta que pisas la zona (Nv. 2–5).
5. **Objetos sueltos** 🧪👟🍬 brillan por las rutas: písalos para guardarlos en la mochila (úsala desde la barra del mapa).
6. Ganas **monedas** 💰 por derrotar (10 + nivel×4) o capturar (+15) pokememes.
7. En las batallas silvestres aparece el botón **⚽ CAPTURAR**: lanza el Zapato Poké con estas probabilidades según el HP del rival:
   - HP del rival alto (verde): **15%**
   - HP medio (amarillo): **45%**
   - HP bajo (rojo): **75%**
   - Con Zapato Dorado activado: **+20%** extra.
8. Si ganas (sin capturar) recibes **XP** y tu monstruo **sube de nivel**, aumentando sus estadísticas: **+8 HP, +2 ATK, +2 DEF, +1 VEL por nivel**.
9. Cuando capturas/derrotas a los 8: 🏆 **¡POKÉDEX COMPLETA!**
10. El equipo también se cura al volver al mapa, y puedes tocar a cualquier miembro del equipo para hacerlo el activo.

Subir de nivel importa: un Pigeon Nv. 5 tiene 147 HP; a Nv. 14 ya llega con 219 HP y mucho más ataque.

## Camino Zigzag 🚧 y Pueblo Machaca 🏟️

Camina hasta el **borde derecho** del mapa y lo cruzarás al siguiente área (también puedes volver pisando el borde izquierdo):

1. **CAMINO ZIGZAG**: senderos de tierra en **zigzag de tramos rectos y anchos (3 casillas)** — abajo, izquierda, abajo, izquierda... — entre paredes de roca 🪨. Cada pasillo está **dividido por una valla** 🚧 en dos carriles: el de abajo es tierra firme y el de arriba suele ser **hierba alta** 🌿 (con sus zonas oscuras): se entra por el hueco del inicio y se sale **brincando la valla hacia abajo**. La **entrada es una mediana** 🚧: un hueco visible entre dos vallas de madera por el que se entra desde la ruta.
2. **VALLAS de un solo sentido** 🚧: como en los Pokémon clásicos, no puedes pasarlas **de frente**, pero desde arriba **¡las saltas!** (con su sonidito de brinco). Solo caes hacia abajo: para volver, rodea por el camino. Hay hasta un **bolsillo secreto** nada más entrar si saltas la valla correcta.
3. **PRADO LABERINTO**: el tramo final es un gran laberinto de hierba alta 🌿 con **4 zonas oscuras** 🌑 de pokememes **Nv. 4–7**, filas de vallas que solo se cruzan brincando hacia abajo, un **pilar de roca** que obliga a rodear y una **salida por la esquina este** que desemboca en el pueblo. Sus **FALSAS SALIDAS** esconden tesoros: un **Caramelo Raro** 🍬 en el callejón oeste (con salto secreto de vuelta al camino) y un **Zapato Dorado** 👟 en el mirador norte. Y ojo: hay una **puerta oculta** en la esquina oeste para regresar si te equivocas de brinco.
4. **ENTRENADORES del camino** ⚔️: 4 peleadores te cortan el paso y solo se puede responder a golpes — **PIBE MOTO** 👦🏼 (pasillo central), **DON FRENO** 🧔🏾 (pasillo bajo), **VIGIA DEL PRADO** 👮🏽 (dentro del laberinto, con su Valla Dolid) y **NENA BRINCO** 👧🏻 (el mirador secreto del laberinto). Cada uno saca 2 pokememes seguidos, sin captura, y al vencerlos te pagan un premio 💰 (60 a 120). Ya vencidos, se quedan en su sitio charlando.
5. También patrulla el cruce **DOÑA VALLA** 👩🏽, que te explica el truco de las vallas.
6. Al otro lado queda **PUEBLO MACHACA**, con casas nuevas (Doña Marta y el Novato Chino te ponen en contexto) y el **GIMNASIO** 🏟️ de color morado.
7. Choca contra **LÍDER MIGRA** 👨🏾 (puedes hablarle, pero si quieres la medalla tienes que pelear): batalla de gimnasio contra **2 pokememes seguidos** — Incapie Nv. 9 y Machete Oxidado Nv. 10 — sin opción de captura.
8. Si le ganas: 🏅 **MEDALLA BIGATA** + **200 💰**, y la medalla se queda luciendo en tu mochila para siempre.
9. Si pierdes, Migra te cura el equipo y te manda a entrenar a las zonas oscuras (puedes reintentar cuando quieras).
7. Con la medalla en el bolsillo, Migra ya no da revancha: "¡Sigue cazando, campeón!".

## Estructura

```
index.html    Pantallas (título, selección, batalla, mapa, resultado)
styles.css    Estilo retro Game-Boy con HUD de batalla y mapa
game.js       Sprites SVG, datos de monstruos, tabla de tipos, motor de combate y motor de mapa
juego.html    Todo en un solo archivo (HTML + CSS + JS inline) para compartir fácil
```
