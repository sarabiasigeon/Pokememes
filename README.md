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

1. Elige tu monstruo inicial (Nv. 5) y aparecerás en un mapa de 20×10 casillas. Tu personaje es un entrenador 2D que lleva en la **cabeza al pokememe activo** (cámbialo tocando a un miembro del equipo). La **cÁMARA GIGANTE** abarca gran parte del camino (9 filas de alto) y se queda quieta mientras caminas; solo se desliza hacia donde vas cuando el jugador se acerca a la parte que no alcanza a ver. Pulsa el botón **📦 MOCHILA** para abrir tu inventario: ahí están los objetos (poción, zapato, caramelo), las monedas 💰 y la medalla 🏅.
2. Al oeste está **PUEBLO BIGATO**, de 10×9 casillas (el tamaño exacto de la pantalla de los primeros Pokémon de Game Boy):
   - 🏪 **TIENDA**: compra con monedas 💰 (🧪 Poción 30, 👟 Zapato Dorado 50, 🍬 Caramelo Raro 80).
   - 🏥 **Centro Pokememe** (casa roja): cura a tu equipo gratis.
   - 🏠 **Casa de Doña Yema**: consejos de abuela.
   - **4 NPCs** (Profe Ratón, Niño Turbo, Abuela Katia, Corredor Novato): chócalos para que te expliquen cómo funciona todo.
3. Muévete con el **D-pad táctil** (en móvil) o con **WASD / flechas** del teclado.
4. Los otros 8 pokememes se esconden en el **PRADO ALTO** 🌿: toda la maleza está junta en una sola mancha de hierba alta al este del pueblo (y otro prado igual al este de Pueblo Machaca). Dentro del prado, las **ZONAS OSCURAS** 🌑 te dicen **DÓNDE** viven pokememes más fuertes (Nv. 2–5), pero **NO CUÁL** te saltará. Y como en los juegos reales, **nada es obligatorio**: cada paso en la hierba tiene una **probabilidad aleatoria** de encuentro — ±30% dentro de las zonas oscuras (la "hierba oscura" de los originales) y ±10% en la hierba alta normal, con pokememe y nivel aleatorios. Puedes cruzar un prado entero sin que te salte nada… o no.
5. **Objetos sueltos** 🧪👟🍬 brillan por las rutas: písalos para guardarlos en la mochila (ábrela con el botón 📦 MOCHILA).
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

## RÍO BIGATO 🌊 entre los dos pueblos

De camino de PUEBLO BIGATO a PUEBLO MACHACA cruzas un área nueva: la **arena serpenteante junto al RÍO**:

1. El **río va en zigzag** arriba-abajo (a veces se acerca a ti, a veces se aleja) y **no se puede caminar sobre el agua**: solo pisas la **orilla de arena** que lo acompaña en todo el recorrido.
2. Al otro lado de la arena está el **BOSQUE** 🌲: árboles por todas partes que no se dejan (solo se atraviesa por la arena).
3. En medio del recorrido hay un **pequeño prado** de hierba alta con **zonas oscuras** 🌑 de pokememes **Nv. 3–6** (un poco más fuertes que en la ruta). Ahí mismo, bien escondido entre la hierba, brilla un **👟 Zapato Dorado** tirado.
4. Más **objetos tirados por la arena**: una 🧪 Poción al entrar y un 🍬 Caramelo Raro al final.
5. **4 entrenadores nuevos** te bloquean el paso:
   - 🎣 **PESCADOR TRUCHA**: Jelly Fit Nv. 6 + Fantacaldo Nv. 7 (80 💰).
   - 🎣 **PESCADOR RED**: Jelly Fit Nv. 7 + Banana Negra Nv. 6 (80 💰).
   - 🪓 **LEÑADOR ROBLE**: Masca Huevos Nv. 6 + Pigeon Nv. 6 (70 💰).
   - 🪓 **LEÑADOR PIÑA**: Banana Negra Nv. 7 + Masca Huevos Nv. 7 (90 💰).

## Pueblo Machaca 🏟️ y el Líder Migra

Al final de la arena del río, cruzando el **borde derecho**, llega el siguiente área (también puedes volver pisando el borde izquierdo). Como en los juegos originales, pisar el borde es **un paso más**: sin pausas ni pantallas de carga — das el paso y ya estás caminando por la zona nueva con la cámara siguiéndote.

1. Al este del RÍO BIGATO queda **PUEBLO MACHACA**, con casas nuevas (Doña Marta y el Novato Chino te ponen en contexto) y el **GIMNASIO** 🏟️ de color morado.
2. Choca contra **LÍDER MIGRA** 👨🏾 (puedes hablarle, pero si quieres la medalla tienes que pelear): batalla de gimnasio contra **2 pokememes seguidos** — Incapie Nv. 9 y Machete Oxidado Nv. 10 — sin opción de captura.
3. Si le ganas: 🏅 **MEDALLA BIGATA** + **200 💰**, y la medalla se queda luciendo en tu mochila para siempre.
4. Si pierdes, Migra te cura el equipo y te manda a entrenar a las zonas oscuras (puedes reintentar cuando quieras).
5. Con la medalla en el bolsillo, Migra ya no da revancha: "¡Sigue cazando, campeón!".

## RUTA BRAVA 🪨 y PUEBLO BRAVO 💨: el segundo gimnasio

Sal por el **borde derecho** de Pueblo Machaca (un paso más, sin pausa) y entras en la **RUTA BRAVA**, un camino de montaña construido por columnas con el mismo sistema que el río:

1. **Camino de tierra** 🥾 serpenteante arriba-abajo entre **rocas** grises bloqueantes, con **parches de hierba alta** pegados al camino (Nv. 5–8 en sus zonas oscuras).
2. **4 entrenadores de montaña**: MONTAÑERO PEDRO 🧗 (120 💰), VAQUERA ROSA 🤠 (130 💰), BUSCADOR NIDO 🧭 (140 💰) y MONTAÑERA CIMA 🧗 (160 💰), con equipos de Nv. 10–12.
3. **Objetos tirados** por el camino: una **Super Poción** 💊 (cura 90 PS), un **Super Zapato** 🥾 (+40% captura) y un Caramelo Raro.
4. Al final, el **PUEBLO BRAVO**: gimnasio 2 🏟️, **Centro Pokememe** 🏥 (curación gratis) y una **TIENDA MEJORADA** 🏪 que vende **Super Poción** 💊 (70 💰) y **Super Zapato** 🥾 (90 💰), además de lo clásico.
5. El jefe final del recorrido: **LÍDER TORMENTA** 💨, con **3 pokememes seguidos** — Jelly Fit Nv. 12, Machete Oxidado Nv. 13 y Valla Dolid Nv. 13. Si le ganas: 🌪️ **MEDALLA TORMENTA** + **400 💰**, y las dos medallas lucen juntas en tu mochila.

Todo el recorrido es reversible: PUEBLO BIGATO ↔ RÍO BIGATO ↔ PUEBLO MACHACA ↔ RUTA BRAVA ↔ PUEBLO BRAVO.

## Estructura

```
index.html    Pantallas (título, selección, batalla, mapa, resultado)
styles.css    Estilo retro Game-Boy con HUD de batalla y mapa
game.js       Sprites SVG, datos de monstruos, tabla de tipos, motor de combate y motor de mapa
juego.html    Todo en un solo archivo (HTML + CSS + JS inline) para compartir fácil
```
