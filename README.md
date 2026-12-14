# Pokememes 🎮

Juego estilo Pokemon **100% en 3D estilo voxel de juguete** (motor Three.js), hecho con HTML/CSS/JS sin dependencias externas.

## El mundo 🌍

Un solo mapa: **PUEBLO MAZACUATA** 🏘️, con sus caminos del norte y del sur, la TIENDA 🏪 (pociones y zapatos), el CENTRO POKEMEME 🏥 (cura gratis) y el **PRADO NEGRO** 🌑 del este.

## Los pokememes 🐣

Solo 3, todos visibles caminando en 3D dentro del prado negro:

- 🥚 **Masca Huevos** (nivel bajo: 2-4)
- 🐦 **Pigeon** (nivel bajo: 2-3)
- 🪱 **Incapie** (nivel medio: 5-7)

## Reglas del prado 🌿

- La hierba **VERDE CLARO es segura**: ahi NUNCA aparecen pokememes.
- La hierba **NEGRA** es su casa: cada paso tiene **10% de sorpresa**, y si pisas justo donde esta el pokememe visible, pelea seguro.
- El prado **NUNCA se gasta**: puedes pelear en la misma mancha todas las veces que quieras.
- Las manchas oscuras crecen **juntitas**, en una sola masa compacta.

## El 3D 🎥

- Camara en tercera persona detras de tu personaje voxel (gorra roja), que camina con bracitos que se mecen y gira hacia donde va.
- Tu **pokememe activo te sigue** flotando a tu lado.
- NPCs voxel con sus colores propios, edificios con techos piramidales, toldo a rayas en la tienda, cruz en el centro, letreros con poste, objetos flotando, nubes paseandose por el cielo y **sombras suaves en tiempo real**.
- Niebla al fondo: camina para descubrir el mapa.

## Como jugar 🕹️

1. Abre `index.html` (o `juego.html`, todo en un solo archivo) y dale a **EXPLORAR EL MAPA**.
2. Elige tu inicial entre los 3 pokememes.
3. Camina con la cruceta o las flechas. Entra al prado negro y busca a los salvajes.
4. Pelea por turnos, baja su vida y lanza el **Zapato Poke** ⚽ para capturarlos.
5. Completa la Pokedex de los 3.

## Archivos 📁

- `index.html` + `game.js` + `mundo3d.js` + `three.min.js` + `styles.css`: version por partes.
- `juego.html`: TODO en un solo archivo (para jugar offline con doble clic).
