"use strict";

const SPRITES = {
  pigeon: `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="50" cy="63" rx="31" ry="24" fill="#94a3b8" stroke="#2b2b2b" stroke-width="2.5"/>
    <ellipse cx="27" cy="66" rx="11" ry="17" fill="#7c8aa0" stroke="#2b2b2b" stroke-width="2.5"/>
    <ellipse cx="73" cy="66" rx="11" ry="17" fill="#7c8aa0" stroke="#2b2b2b" stroke-width="2.5"/>
    <ellipse cx="50" cy="74" rx="14" ry="11" fill="#e6e9ef" opacity="0.7"/>
    <circle cx="50" cy="30" r="17" fill="#a8b5c9" stroke="#2b2b2b" stroke-width="2.5"/>
    <path d="M36 18 Q43 12 49 17" fill="none" stroke="#2b2b2b" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M64 18 Q57 12 51 17" fill="none" stroke="#2b2b2b" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="43" cy="27" r="3.4" fill="#111"/>
    <circle cx="57" cy="27" r="3.4" fill="#111"/>
    <circle cx="44.2" cy="25.8" r="1.1" fill="#fff"/>
    <circle cx="58.2" cy="25.8" r="1.1" fill="#fff"/>
    <path d="M44 34 L56 34 L50 43 Z" fill="#f77f00" stroke="#2b2b2b" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M42 87 l-5 9 M42 87 l5 9" stroke="#f77f00" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M58 87 l-5 9 M58 87 l5 9" stroke="#f77f00" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="20" cy="93" r="2.2" fill="#d9a406"/>
    <circle cx="80" cy="92" r="1.8" fill="#d9a406"/>
    <circle cx="27" cy="90" r="1.4" fill="#c07a00"/>
  </svg>`,

  nopal: `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="17" cy="52" rx="11" ry="17" fill="#4e9a2f" stroke="#2b2b2b" stroke-width="2.5"/>
    <ellipse cx="83" cy="52" rx="11" ry="17" fill="#4e9a2f" stroke="#2b2b2b" stroke-width="2.5"/>
    <ellipse cx="50" cy="22" rx="14" ry="13" fill="#6abf4b" stroke="#2b2b2b" stroke-width="2.5"/>
    <ellipse cx="50" cy="62" rx="27" ry="31" fill="#6abf4b" stroke="#2b2b2b" stroke-width="2.5"/>
    <g stroke="#2b4a1a" stroke-width="1.6" stroke-linecap="round">
      <path d="M30 38 l-3 -5"/><path d="M70 38 l3 -5"/><path d="M26 78 l-4 3"/>
      <path d="M74 78 l4 3"/><path d="M50 92 l0 4"/><path d="M36 25 l-4 -3"/>
      <path d="M64 25 l4 -3"/><path d="M24 52 l-5 -1"/><path d="M76 52 l5 1"/>
    </g>
    <circle cx="41" cy="52" r="3.4" fill="#111"/>
    <circle cx="59" cy="52" r="3.4" fill="#111"/>
    <circle cx="42.2" cy="50.8" r="1.1" fill="#fff"/>
    <circle cx="60.2" cy="50.8" r="1.1" fill="#fff"/>
    <ellipse cx="35" cy="63" rx="4.5" ry="2.6" fill="#f7a1b5" opacity="0.85"/>
    <ellipse cx="65" cy="63" rx="4.5" ry="2.6" fill="#f7a1b5" opacity="0.85"/>
    <path d="M39 68 Q50 62 61 68 Q50 80 39 68 Z" fill="#d81e5b" stroke="#7a0f33" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M39 68 Q50 71 61 68" fill="none" stroke="#7a0f33" stroke-width="1.4"/>
    <path d="M36 79 l-3 5 M64 79 l3 5" stroke="#2b4a1a" stroke-width="2" stroke-linecap="round"/>
  </svg>`,

  machete: `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g fill="#7fd1a8">
      <circle cx="20" cy="62" r="11" opacity="0.45"/>
      <circle cx="14" cy="80" r="7" opacity="0.35"/>
      <circle cx="27" cy="76" r="8" opacity="0.4"/>
      <circle cx="34" cy="70" r="9" opacity="0.5"/>
      <circle cx="45" cy="74" r="9" opacity="0.4"/>
      <circle cx="56" cy="78" r="8" opacity="0.45"/>
      <circle cx="66" cy="82" r="7" opacity="0.35"/>
      <circle cx="20" cy="62" r="5" opacity="0.7" fill="#a8e6c9"/>
      <circle cx="34" cy="70" r="4" opacity="0.7" fill="#a8e6c9"/>
      <circle cx="50" cy="74" r="4" opacity="0.65" fill="#a8e6c9"/>
    </g>
    <path d="M30 44 L84 16 L94 26 L46 54 Z" fill="#b7bfc8" stroke="#2b2b2b" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M84 16 L94 26 L84 22.5 Z" fill="#8d979f"/>
    <g opacity="0.9">
      <path d="M54 40 q6 -6 12 -2 q4 3 -1 6 q-7 4 -12 0 q-3 -2 1 -4 Z" fill="#b5651d"/>
      <ellipse cx="76" cy="25" rx="5.5" ry="3.5" fill="#8a4b1d" transform="rotate(-20 76 25)"/>
      <ellipse cx="47" cy="47" rx="5" ry="3" fill="#8a4b1d" transform="rotate(-20 47 47)"/>
      <ellipse cx="66" cy="30" rx="3" ry="2" fill="#7c4416"/>
      <circle cx="58" cy="44" r="2" fill="#7c4416"/>
      <circle cx="82" cy="28" r="1.6" fill="#6b3a12"/>
      <circle cx="41" cy="49" r="1.6" fill="#6b3a12"/>
    </g>
    <path d="M33 44 L82 19.5" stroke="#eef2f5" stroke-width="2.4" fill="none"/>
    <path d="M52 41 l5 -1 l-1 5 l5 -1 l-1 4" fill="none" stroke="#8a4b1d" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M64 33 q5 4 2 9 q6 0 4 7" fill="none" stroke="#b5651d" stroke-width="3" stroke-linecap="round"/>
    <path d="M38 46 q6 -3 11 1" fill="none" stroke="#b5651d" stroke-width="3.2"/>
    <circle cx="60" cy="36" r="5.4" fill="#fff" stroke="#2b2b2b" stroke-width="2"/>
    <circle cx="61.5" cy="37" r="2.6" fill="#111"/>
    <path d="M52 29 l8 3" stroke="#2b2b2b" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="32" y1="46" x2="14" y2="64" stroke="#2b2b2b" stroke-width="14" stroke-linecap="round"/>
    <line x1="32" y1="46" x2="14" y2="64" stroke="#7a4a21" stroke-width="10" stroke-linecap="round"/>
    <line x1="18" y1="59" x2="22" y2="55" stroke="#5c3517" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="24" y1="53" x2="28" y2="49" stroke="#5c3517" stroke-width="2.5" stroke-linecap="round"/>
    <line x1="12" y1="66" x2="16" y2="62" stroke="#5c3517" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  banana: `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M30 14 Q88 28 92 80 Q93 87 86 84 Q60 76 46 48 Q36 30 28 20 Q24 15 30 14 Z" fill="#1c1c1e" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M34 18 Q84 32 88 78" fill="none" stroke="#3d3d46" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M40 22 Q78 36 84 70" fill="none" stroke="#2b2b33" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M28 20 L22 8 L34 10 Z" fill="#5c4326" stroke="#000" stroke-width="2" stroke-linejoin="round"/>
    <g opacity="0.55">
      <ellipse cx="72" cy="70" rx="5" ry="3" fill="#0a0a0a"/>
      <ellipse cx="50" cy="38" rx="3.5" ry="2" fill="#0a0a0a"/>
      <circle cx="80" cy="56" r="1.8" fill="#050505"/>
      <circle cx="58" cy="64" r="1.6" fill="#050505"/>
    </g>
    <circle cx="58" cy="50" r="4.2" fill="#ffe066" stroke="#000" stroke-width="1.4"/>
    <circle cx="58" cy="50" r="1.8" fill="#111"/>
    <circle cx="68" cy="52" r="4.2" fill="#ffe066" stroke="#000" stroke-width="1.4"/>
    <circle cx="68" cy="52" r="1.8" fill="#111"/>
    <path d="M52 62 Q63 56 74 62 Q63 74 52 62 Z" fill="#4a1259" stroke="#2b0b33" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M54 62 L58 66 L61 62 L64 66 L67 62 L70 65 L73 62" fill="none" stroke="#f8f4e3" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M54 46 L62 44" stroke="#000" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M66 43 L74 45" stroke="#000" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,

  incapie: `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="30" cy="86" rx="23" ry="11" fill="#c0392b" stroke="#2b2b2b" stroke-width="2.5"/>
    <ellipse cx="70" cy="86" rx="23" ry="11" fill="#c0392b" stroke="#2b2b2b" stroke-width="2.5"/>
    <path d="M14 84 L28 79 M20 86.5 L34 82 M52 84 L66 79 M58 86.5 L72 82" stroke="#f8f4e3" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="50" cy="58" rx="17" ry="16" fill="#f0932b" stroke="#2b2b2b" stroke-width="2.5"/>
    <rect x="36" y="67" width="28" height="5.5" rx="2.75" fill="#c0392b" stroke="#2b2b2b" stroke-width="1.5"/>
    <circle cx="41" cy="69.7" r="1.6" fill="#f8d38a"/>
    <circle cx="59" cy="69.7" r="1.6" fill="#f8d38a"/>
    <circle cx="29" cy="54" r="7" fill="#f0932b" stroke="#2b2b2b" stroke-width="2.5"/>
    <circle cx="71" cy="54" r="7" fill="#f0932b" stroke="#2b2b2b" stroke-width="2.5"/>
    <path d="M24 50 L34 47 M66 47 L76 50" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>
    <circle cx="50" cy="30" r="14.5" fill="#f0932b" stroke="#2b2b2b" stroke-width="2.5"/>
    <path d="M36 28 Q50 21 64 28" fill="none" stroke="#c0392b" stroke-width="5.5"/>
    <circle cx="36.5" cy="29" r="3" fill="#c0392b" stroke="#2b2b2b" stroke-width="1.4"/>
    <circle cx="63.5" cy="31" r="3" fill="#c0392b" stroke="#2b2b2b" stroke-width="1.4"/>
    <circle cx="45" cy="31" r="3.2" fill="#111"/>
    <circle cx="55" cy="31" r="3.2" fill="#111"/>
    <circle cx="46.2" cy="29.8" r="1" fill="#fff"/>
    <circle cx="56.2" cy="29.8" r="1" fill="#fff"/>
    <path d="M40 25.5 L48 27.5 M60 25.5 L52 27.5" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M44 39.5 Q50 43.5 56 39.5" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,

  jellyfit: `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g fill="#eef3f8" stroke="#2b2b2b" stroke-width="2.5">
      <circle cx="30" cy="42" r="15"/>
      <circle cx="70" cy="42" r="15"/>
      <circle cx="50" cy="30" r="17"/>
      <path d="M18 46 Q18 66 50 66 Q82 66 82 46 Z"/>
    </g>
    <g fill="#c9d8e8" opacity="0.8">
      <ellipse cx="26" cy="56" rx="7" ry="5"/>
      <ellipse cx="74" cy="56" rx="7" ry="5"/>
      <ellipse cx="50" cy="61" rx="10" ry="4"/>
    </g>
    <circle cx="43" cy="38" r="3.2" fill="#111"/>
    <circle cx="57" cy="38" r="3.2" fill="#111"/>
    <circle cx="44.2" cy="36.8" r="1" fill="#fff"/>
    <circle cx="58.2" cy="36.8" r="1" fill="#fff"/>
    <path d="M37 33 L44 35 M63 33 L56 35" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M44 48 Q50 54 56 48" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>
    <g stroke="#5aa7d9" stroke-width="2.4" stroke-linecap="round" fill="none">
      <path d="M24 72 l-3 7"/>
      <path d="M76 72 l3 7"/>
      <path d="M50 71 l0 6"/>
    </g>
    <g stroke="#5aa7d9" stroke-width="1.4" stroke-linecap="round" fill="none">
      <path d="M18 74 q5 3 0 6"/>
      <path d="M84 76 q5 3 0 6"/>
    </g>
    <ellipse cx="38" cy="93" rx="14" ry="6.5" fill="#f0932b" stroke="#2b2b2b" stroke-width="2.5"/>
    <ellipse cx="66" cy="93" rx="12.5" ry="6" fill="#f0932b" stroke="#2b2b2b" stroke-width="2.5"/>
    <path d="M26 91.5 L34 88.5 M30 93.5 L38 90.5 M56 91.5 L64 88.5 M60 93.5 L68 90.5" stroke="#f8f4e3" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  mascuevos: `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 14 C66 14 76 30 78 46 Q70 50 77 58 Q70 64 74 70 C72 82 62 88 50 88 C38 88 28 82 26 70 C22 44 34 14 50 14 Z" fill="#fdf6e3" stroke="#2b2b2b" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M77 58 Q71 61 74 70" fill="none" stroke="#d9c9a3" stroke-width="2" stroke-linecap="round"/>
    <path d="M78 46 Q72 48 77 58" fill="none" stroke="#d9c9a3" stroke-width="2" stroke-linecap="round"/>
    <path d="M79 44 l7 2 l-6 3 Z" fill="#fdf6e3" stroke="#2b2b2b" stroke-width="1.4"/>
    <path d="M75 71 l6 4 l-7 1 Z" fill="#fdf6e3" stroke="#2b2b2b" stroke-width="1.4"/>
    <circle cx="88" cy="52" r="1.6" fill="#d9c9a3"/>
    <circle cx="86" cy="68" r="1.3" fill="#d9c9a3"/>
    <circle cx="44" cy="42" r="3.4" fill="#111"/>
    <circle cx="58" cy="42" r="3.4" fill="#111"/>
    <circle cx="45.2" cy="40.8" r="1.1" fill="#fff"/>
    <circle cx="59.2" cy="40.8" r="1.1" fill="#fff"/>
    <path d="M38 36 L46 38 M64 36 L56 38" stroke="#111" stroke-width="2.3" stroke-linecap="round"/>
    <path d="M46 52 Q52 56 58 52" fill="none" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="37" cy="49" rx="4" ry="2.4" fill="#f7a1b5" opacity="0.7"/>
    <ellipse cx="65" cy="49" rx="4" ry="2.4" fill="#f7a1b5" opacity="0.7"/>
    <path d="M30 22 q4 -4 9 -2" fill="none" stroke="#e8dfc8" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,

  fantacaldo: `
  <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <g opacity="0.5" fill="none" stroke="#b8c9a8" stroke-width="2.6" stroke-linecap="round">
      <path d="M30 20 q5 -8 0 -14"/>
      <path d="M66 16 q-6 -6 -2 -12"/>
      <path d="M48 14 q4 -6 0 -10"/>
    </g>
    <g opacity="0.4" fill="#b8c9a8">
      <circle cx="14" cy="52" r="6"/>
      <circle cx="86" cy="48" r="5"/>
      <circle cx="10" cy="66" r="4"/>
    </g>
    <path d="M14 44 Q14 74 50 76 Q86 74 86 44 Z" fill="#e6f0da" stroke="#2b2b2b" stroke-width="2.5" opacity="0.9"/>
    <ellipse cx="50" cy="44" rx="36" ry="10" fill="#d4a94a" stroke="#2b2b2b" stroke-width="2.5" opacity="0.85"/>
    <g fill="#b98d2f" opacity="0.8">
      <circle cx="26" cy="45" r="2.2"/>
      <circle cx="74" cy="46" r="2"/>
      <circle cx="36" cy="42.5" r="1.6"/>
      <circle cx="68" cy="42" r="1.6"/>
    </g>
    <ellipse cx="60" cy="34" rx="16" ry="12" fill="#b5651d" stroke="#2b2b2b" stroke-width="2.5" transform="rotate(-24 60 34)"/>
    <line x1="70" y1="24" x2="80" y2="12" stroke="#2b2b2b" stroke-width="7" stroke-linecap="round"/>
    <line x1="70" y1="24" x2="80" y2="12" stroke="#f3efe4" stroke-width="5" stroke-linecap="round"/>
    <circle cx="82" cy="11" r="3.6" fill="#f3efe4" stroke="#2b2b2b" stroke-width="1.6"/>
    <circle cx="78.5" cy="8.5" r="3.2" fill="#f3efe4" stroke="#2b2b2b" stroke-width="1.6"/>
    <circle cx="55" cy="33" r="3" fill="#fff" stroke="#2b2b2b" stroke-width="1.4"/>
    <circle cx="55.6" cy="33.6" r="1.5" fill="#111"/>
    <circle cx="65" cy="30" r="3" fill="#fff" stroke="#2b2b2b" stroke-width="1.4"/>
    <circle cx="65.6" cy="30.6" r="1.5" fill="#111"/>
    <path d="M49 28 L57 30 M72 24 L65 27" stroke="#2b2b2b" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M54 40 Q60 46 66 39 Q63 44 60 43 Q57 45 54 40 Z" fill="#4a1259" stroke="#2b0b33" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M54 40 Q60 42 66 39" fill="none" stroke="#f8f4e3" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M18 44 Q50 38 82 44" fill="none" stroke="#8a741f" stroke-width="2" opacity="0.6"/>
  </svg>`
};

const MONSTRUOS = {
  pigeon: {
    id: "pigeon",
    nombre: "Pigeon",
    tipo: "volador",
    hpMax: 115,
    ataque: 22,
    defensa: 18,
    velocidad: 8,
    claseCss: "tipo-volador",
    descripcion: "Una paloma tan gordita que deja huella en el cemento. Vive de migas de pan y de drama.",
    fraseVictoria: "Prrru-pruuu… (traducción: los débiles reposan en la chicken-fritta)",
    fraseDerrota: "Pigeon se cae redondito del atardecer… plaf.",
    ataques: [
      { nombre: "Picotazo Gordo", potencia: 24, clase: "atk-normal", tipo: "normal", texto: "embiste con todo el peso de su cuerpo redondo" },
      { nombre: "Ala Borrachona", potencia: 18, clase: "atk-agua", tipo: "normal", texto: "suelta un ala infame que huele a chicharrón" },
      { nombre: "Migas de Pan", cura: 34, clase: "atk-planta", tipo: "normal", texto: "revuelca el buche y encuentra migas misteriosas" },
      { nombre: "BOMBA DE PICHÍ", potencia: 40, clase: "atk-secreto", tipo: "volador", texto: "suelta un misil blanco densísimo del buche", especial: true }
    ]
  },
  nopal: {
    id: "nopal",
    nombre: "Nopal",
    tipo: "planta",
    hpMax: 105,
    ataque: 18,
    defensa: 22,
    velocidad: 10,
    claseCss: "tipo-planta",
    descripcion: "Un nopal que se maquilla con lápiz labial. Vegano, pívete y no le tiembla el pulso.",
    fraseVictoria: "Besitos 💋 (traducción: savia riches, savia riches)",
    fraseDerrota: "Alguien peló a Nopal… y lo convirtió en jugo verde 🥤",
    ataques: [
      { nombre: "Lluvia de Púas", potencia: 20, clase: "atk-planta", tipo: "planta", texto: "suelta una andanada de púas voladoras" },
      { nombre: "Nopalazo", potencia: 25, clase: "atk-normal", tipo: "normal", texto: "suelta un chicote con la penca entera" },
      { nombre: "Pedicure Secreto", cura: 36, clase: "atk-agua", tipo: "normal", texto: "se riega con agua Bendita de Oxapampa y se recupera" },
      { nombre: "Lápiz Labial ETERNO", potencia: 22, drena: 22, clase: "atk-secreto", tipo: "planta", texto: "suelta un beso eterno labial que drena tu espíritu", especial: true }
    ]
  },
  machete: {
    id: "machete",
    nombre: "Machete Oxidado",
    tipo: "metal",
    hpMax: 90,
    ataque: 30,
    defensa: 12,
    velocidad: 18,
    claseCss: "tipo-metal",
    descripcion: "Un machete herrumbroso con brazos de aura gaseosa. Baja del techo a las 3 AM sin permiso.",
    fraseVictoria: "SHIIIING… (traducción: la herrumbre vence)",
    fraseDerrota: "Un mago lo sacó de su asueto y lo obligó a descansar 🫠",
    ataques: [
      { nombre: "Tajo Oxidado", potencia: 30, clase: "atk-normal", tipo: "normal", veneno: true, texto: "suelta un tajo oxidado que podría causar tétanos" },
      { nombre: "Puño de Aura", potencia: 22, clase: "atk-fantasma", tipo: "normal", texto: "su brazo de gas entra por la puerta y saluda a la cara" },
      { nombre: "Puliendos", cura: 26, clase: "atk-electrico", tipo: "normal", texto: "se limpia con Critical Lime y recupera filo vital" },
      { nombre: "PERCUTIR TODO", potencia: 46, clase: "atk-secreto", tipo: "metal", texto: "su aura inhala alv y suelta un tajo apocalíptico", especial: true }
    ]
  },
  banana: {
    id: "banana",
    nombre: "Banana Negra",
    tipo: "veneno",
    hpMax: 100,
    ataque: 20,
    defensa: 15,
    velocidad: 15,
    claseCss: "tipo-veneno",
    descripcion: "Una banana tan negra que la oscuridad le saca fotos. Nadie sabe dónde está el tallo ni la punta.",
    fraseVictoria: "La banana negra siempre llega… de madrugada 🌑",
    fraseDerrota: "La pelaron al mediodía… no sobrevivió a la luz 🍌",
    ataques: [
      { nombre: "Latigazo Blandito", potencia: 20, clase: "atk-normal", tipo: "normal", texto: "suelta un chicote suave de banana muy madura" },
      { nombre: "Mancha Infame", potencia: 22, clase: "atk-veneno", tipo: "veneno", veneno: true, texto: "muerde con una mancha negra y posibles daños colaterales" },
      { nombre: "Aguacate Prestado", cura: 30, clase: "atk-planta", tipo: "normal", texto: "roba un aguacate ajeno y recupera vitalidad" },
      { nombre: "NOCHE DE BANANA", potencia: 42, clase: "atk-secreto", tipo: "veneno", texto: "apaga las luces y golpea desde la oscuridad", especial: true }
    ]
  },
  incapie: {
    id: "incapie",
    nombre: "Incapie",
    tipo: "lucha",
    hpMax: 95,
    ataque: 26,
    defensa: 13,
    velocidad: 22,
    claseCss: "tipo-lucha",
    descripcion: "Cuerpo chiquito, pies GIGANTES. Calcula la vida en pasos y no le temblas: ni a él.",
    fraseVictoria: "¡Le metí la 42 del 45! (traducción: el futsol es una ciencia)",
    fraseDerrota: "Se le cargaron los cordones… y se atoró",
    ataques: [
      { nombre: "Patadón de Gigante", potencia: 26, clase: "atk-normal", tipo: "normal", texto: "eleva su pie del 45 y lo suelta con todo y moral" },
      { nombre: "Pisotón Aplasta-Óxido", potencia: 24, clase: "atk-lucha", tipo: "lucha", texto: "aplasta con su pieón cualquier resto de herrumbre" },
      { nombre: "Tenis Nuevos", cura: 28, clase: "atk-agua", tipo: "normal", texto: "se compra tenis relucientes y recupera la moral" },
      { nombre: "PATADA DE 40 METROS", potencia: 44, clase: "atk-secreto", tipo: "lucha", texto: "se amarra los cordones y suelta una patada que entra por la ventana", especial: true }
    ]
  },
  jellyfit: {
    id: "jellyfit",
    nombre: "Jelly Fit",
    tipo: "agua",
    hpMax: 110,
    ataque: 16,
    defensa: 20,
    velocidad: 12,
    claseCss: "tipo-agua",
    descripcion: "Una nube cuajada con dos patitas. Nadie ha visto el cuerpo: solo pies que salen de la niebla. Deporte acuático oficial.",
    fraseVictoria: "Chhh… (traducción: la nube siempre gana la regadera)",
    fraseDerrota: "Se evaporó de la vergüenza… volvió en forma de lluvia 🌧️",
    ataques: [
      { nombre: "Gotines Cuajados", potencia: 21, clase: "atk-agua", tipo: "agua", texto: "suelta chorritos espesos de nube gelatina" },
      { nombre: "Bofetón Húmedo", potencia: 23, clase: "atk-normal", tipo: "normal", texto: "suelta una cachetada húmeda que retumba" },
      { nombre: "Recarga de Nube", cura: 32, clase: "atk-planta", tipo: "normal", texto: "se recarga en la lluvia suspirando y vuelve a la carga" },
      { nombre: "TSUNAMI DE JELLY", potencia: 45, clase: "atk-secreto", tipo: "agua", texto: "infla su nube hasta reventar y bota una ola gelatinosa", especial: true }
    ]
  },
  mascuevos: {
    id: "mascuevos",
    nombre: "Masca Huevos",
    tipo: "normal",
    hpMax: 100,
    ataque: 18,
    defensa: 18,
    velocidad: 14,
    claseCss: "tipo-normal",
    descripcion: "Un huevo ovalado con marcas de mordida. No se sabe si escapa de las bocas o las visita voluntariamente.",
    fraseVictoria: "Chuc-chuc… (traducción: los dientes ajenos son mi spa)",
    fraseDerrota: "Lo mascaron de verdad esta vez… terminó en pan con huevo 🍞",
    ataques: [
      { nombre: "Mordisco Tímido", potencia: 20, clase: "atk-normal", tipo: "normal", texto: "suelta un mordisquito que ni él se cree" },
      { nombre: "Cascarazo", potencia: 24, clase: "atk-normal", tipo: "normal", texto: "suelta un cabezazo de cáscara dura" },
      { nombre: "Yema Ardiente", potencia: 22, clase: "atk-fuego", tipo: "fuego", texto: "eyecta yema hirviendo a presión" },
      { nombre: "MASCADA REGENERADORA", cura: 46, clase: "atk-secreto", tipo: "normal", texto: "se mete en la boca rival, se hace mascar contea y sale diputado y renovado", especial: true }
    ]
  },
  fantacaldo: {
    id: "fantacaldo",
    nombre: "Fantacaldo",
    tipo: "fantasma",
    hpMax: 105,
    ataque: 20,
    defensa: 14,
    velocidad: 16,
    claseCss: "tipo-fantasma",
    descripcion: "Caldo de pollo que no se dejó enfriar. Su alma vive en la pata y si le tomas la temperatura, se te apaga el termómetro.",
    fraseVictoria: "Chup-chup… (traducción: los vivos también se pueden comer)",
    fraseDerrota: "Se le cargó la sopa… y quedó en simple agua de pollo 😱",
    ataques: [
      { nombre: "Pozolera Fantasmal", potencia: 21, clase: "atk-fantasma", tipo: "fantasma", texto: "suelta una oleada de caldo que atraviesa la cáscara" },
      { nombre: "Mordisco del Ancestro", potencia: 23, clase: "atk-normal", tipo: "normal", texto: "la pata muerde por su propia cuenta y con resentimiento" },
      { nombre: "Recalentadito", cura: 30, clase: "atk-electrico", tipo: "normal", texto: "se recalienta en el comal cósmico y vuelve más espeso" },
      { nombre: "SOPA DEL MÁS ALLÁ", potencia: 47, clase: "atk-secreto", tipo: "fantasma", texto: "sirve un tazón del más allá que asusta hasta al muerto", especial: true }
    ]
  }
};

const TABLA_TIPOS = {
  normal: { metal: 0.5, fantasma: 0 },
  fuego: { planta: 2, metal: 0.5, fuego: 0.5 },
  agua: { agua: 0.5, planta: 0.5 },
  planta: { agua: 2, planta: 0.5, veneno: 0.5, volador: 0.5, metal: 0.5 },
  volador: { planta: 2, lucha: 2, metal: 0.5 },
  veneno: { planta: 2, veneno: 0.5, metal: 0 },
  lucha: { normal: 2, metal: 2, veneno: 0.5, volador: 0.5, fantasma: 0 },
  fantasma: { fantasma: 2, normal: 0 },
  metal: { agua: 0.5, metal: 0.5 }
};

function multiplicadorTipo(tipoAtaque, tipoDefensor) {
  return (TABLA_TIPOS[tipoAtaque] || {})[tipoDefensor] ?? 1;
}

const inicioEfectivoMensaje = {
  normal: "¡Un golpe directo y torpe! ¡Es superficaz!",
  volador: "¡Las alas pican donde más duele! ¡Es superficaz!",
  planta: "¡Las raíces beben el agua enemiga! ¡Es superficaz!",
  veneno: "¡El tóxico derrite lo verde! ¡Es superficaz!",
  lucha: "¡El pie del 45 reventó todo lo duro! ¡Es superficaz!",
  fantasma: "¡El caldo pose el alma! ¡Es superficaz!"
};
const pocoEfectivoMensaje = "¡No fue muy eficaz… estuvo chafa!";
const inmuneMensaje = "¡No le afecta NADA! ¡Inmune total!";

const $ = (sel) => document.querySelector(sel);
const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

function vibrar(patron) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try { navigator.vibrate(patron); } catch (e) {}
  }
}

function activarTactil() {
  const sel = ".tarjeta, .btn-ataque, .btn-grande";
  document.addEventListener("touchstart", (e) => {
    const t = e.target.closest(sel);
    if (t) t.classList.add("tocado");
    vibrar(12);
  }, { passive: true });
  ["touchend", "touchcancel"].forEach((ev) => {
    document.addEventListener(ev, (e) => {
      const t = e.target.closest ? e.target.closest(sel) : null;
      if (t) t.classList.remove("tocado");
    }, { passive: true });
  });
}

const estado = {
  jugador: null,
  rival: null,
  turnoBloqueado: false,
  terminator: false,
  victorias: 0,
  pendientes: [],
  equipo: {},
  activo: null,
  zonas: [],
  zonaActiva: null,
  salvaje: false,
  posJugador: { x: 1, y: 3 },
  dir: "abajo",
  paso: 0,
  modoSeleccion: "cadena",
  monedas: 60,
  bonusCaptura: 0,
  mochila: { pocion: 1, zapato: 0, caramelo: 0 },
  objetos: [],
  npcLinea: {},
  area: 1,
  jefatura: false,
  medallaMigra: false,
  guardado: {}
};

const MAPA_COLS = 20;
const MAPA_FILAS = 10;
const PUEBLO = { x0: 0, y0: 0, w: 10, h: 9 };
const PUEBLO2 = { w: 10, h: 9 };
const CAMINO = new Set();
[[0, 4, 5, 6], [4, 5, 2, 6], [4, 12, 2, 3], [12, 13, 2, 7], [12, 17, 6, 7], [17, 18, 3, 7], [17, 19, 3, 4]].forEach(([x0, x1, y0, y1]) => {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) CAMINO.add(x + "," + y);
});
const NOMBRES_AREA = { 1: "RUTA BIGATO", 2: "MAZMORRA BIGATO", 3: "PUEBLO MACHACA" };
const EDIFICIOS = [
  { area: 1, tipo: "tienda", x: 2, y: 1, w: 3, h: 2, puerta: { x: 3, y: 2 } },
  { area: 1, tipo: "casa", x: 7, y: 1, w: 2, h: 2, puerta: { x: 8, y: 2 } },
  { area: 1, tipo: "centro", x: 2, y: 5, w: 2, h: 2, puerta: { x: 3, y: 6 } },
  { area: 3, tipo: "gimnasio", x: 5, y: 2, w: 4, h: 3, puerta: { x: 7, y: 4 } },
  { area: 3, tipo: "casa", x: 2, y: 2, w: 2, h: 2, puerta: { x: 3, y: 3 } }
];
const NPCS = [
  { area: 1, x: 6, y: 4, cara: "🧝", nombre: "Profe Ratón", pixel: { pelo: "#c8c8c8", piel: "#e8b98a", camisa: "#f0ede4", pantalon: "#6b7280" }, lineas: [
    "¡Hola! Bienvenido a PUEBLO BIGATO.",
    "En las ZONAS OSCURAS del este se esconden pokememes salvajes.",
    "Verás DÓNDE están (casillas oscuras juntas), pero NO CUÁL te saltará. ¡Sorpresa!"
  ]},
  { area: 1, x: 8, y: 6, cara: "👦", nombre: "Niño Turbo", pixel: { pelo: "#3d2b1f", piel: "#e8b98a", camisa: "#e5484d", pantalon: "#3b4a63" }, lineas: [
    "¡Yo ya capturé uno! Primero le bajas la vida.",
    "Con HP en rojo, el Zapato Poké ⚽ atrapa 75% de las veces.",
    "Y con un Zapato Dorado 👟 de la tienda, +20% extra."
  ]},
  { area: 1, x: 5, y: 7, cara: "👵", nombre: "Abuela Katia", pixel: { pelo: "#e8e8e8", piel: "#e8c39a", camisa: "#8e6bb5", pantalon: "#55516b" }, lineas: [
    "Escúchame, niño: en la 🏪 TIENDA se compra con monedas 💰.",
    "Ganas monedas derrotando o capturando pokememes.",
    "La 🏥 CASA ROJA es el Centro Pokememe: entra y cura a tu equipo gratis."
  ]},
  { area: 1, x: 3, y: 8, cara: "🏃", nombre: "Corredor Novato", pixel: { pelo: "#c98a3d", piel: "#f0c9a0", camisa: "#5cb85c", pantalon: "#d9d3c0" }, lineas: [
    "Cada victoria da PX y tus pokememes SUBEN DE NIVEL.",
    "Por nivel: +8 HP, +2 ATK, +2 DEF, +1 VEL.",
    "Toca a un miembro del equipo para que sea el activo: ¡tu personaje llevará su cabeza!"
  ]},
  { area: 3, x: 8, y: 6, cara: "👨🏾", nombre: "LÍDER MIGRA", jefe: true, pixel: { gorra: "#7b5cd6", piel: "#7a4a22", camisa: "#2f2a45", pantalon: "#1c1c2a" }, lineas: [
    "Soy MIGRA, líder del gimnasio de PUEBLO MACHACA.",
    "Mi equipo es puro acero y patadas de gigante.",
    "Si me ganas te doy la MEDALLA BIGATA 🏅. ¡A PELEAR!"
  ]},
  { area: 3, x: 1, y: 6, cara: "🧕🏽", nombre: "Doña Marta", pixel: { pelo: "#2b2b2b", piel: "#c98a5a", camisa: "#e58fb1", pantalon: "#6b5540" }, lineas: [
    "PUEBLO MACHACA les da la bienvenida a los valientes.",
    "Nadie le gana a Migra: tiene un Incapie Nv. 9 y un Machete Nv. 10.",
    "Si te falta vida, el pasto del este tiene objetos tirados."
  ]},
  { area: 3, x: 4, y: 8, cara: "🧒🏽", nombre: "Novato Chino", pixel: { gorra: "#f2c531", piel: "#c98a5a", camisa: "#3b82c4", pantalon: "#4a5a3a" }, lineas: [
    "En la MAZMORRA hay zonas oscuras con pokememes más fuertes.",
    "Yo entré caminando y salí corriendo.",
    "Cuando le ganes a Migra, ¡enséñame la medalla!"
  ]}
];
const OBJETO_ICONO = { pocion: "🧪", caramelo: "🍬", zapato: "👟" };
const OBJETO_NOMBRE = { pocion: "Poción", caramelo: "Caramelo Raro", zapato: "Zapato Dorado" };
const PRECIOS = { pocion: 30, zapato: 50, caramelo: 80 };

function mezclar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prepararPendientes(miId) {
  estado.pendientes = mezclar(Object.keys(MONSTRUOS).filter((id) => id !== miId)).map((id) => instancia(id, 5));
}

function instancia(id, nivel = 5) {
  const base = MONSTRUOS[id];
  const n = nivel - 1;
  const hpMax = base.hpMax + n * 8;
  return {
    id,
    nombre: base.nombre,
    tipo: base.tipo,
    claseCss: base.claseCss,
    nivel,
    xp: 0,
    hpMax,
    hp: hpMax,
    ataque: base.ataque + n * 2,
    defensa: base.defensa + n * 2,
    velocidad: base.velocidad + n,
    ataqueMod: 1,
    defensaMod: 1,
    venenoTurnos: 0,
    cooldownEspecial: 0,
    ataques: base.ataques.map((a) => ({ ...a, usosEspecial: a.especial ? 1 : Infinity })),
    fraseVictoria: base.fraseVictoria,
    fraseDerrota: base.fraseDerrota
  };
}

function xpNecesaria(m) {
  return 20 + m.nivel * 10;
}

function ganarXP(m, xp) {
  m.xp += xp;
  while (m.xp >= xpNecesaria(m)) {
    m.xp -= xpNecesaria(m);
    m.nivel++;
    m.hpMax += 8;
    m.ataque += 2;
    m.defensa += 2;
    m.velocidad += 1;
    m.hp = Math.min(m.hpMax, m.hp + 8);
    log(`⬆ ¡${m.nombre} subió al nivel ${m.nivel}! (+8 HP, +2 ATK, +2 DEF, +1 VEL)`, "curacion");
    sonar("nivel");
  }
}

function enemigoPosible(miId) {
  const ids = Object.keys(MONSTRUOS).filter((id) => id !== miId);
  return ids[Math.floor(Math.random() * ids.length)];
}

const PIXEL_URLS = {};
const PIXEL_CACHE = {};

function svgPixel(filas, paleta) {
  let rects = "";
  filas.forEach((fila, y) => {
    for (let x = 0; x < fila.length; x++) {
      const col = paleta[fila[x]];
      if (col) rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${col}"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${filas[0].length} ${filas.length}" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid meet">${rects}</svg>`;
}
function datosPixel(clave, filas, paleta) {
  if (!PIXEL_CACHE[clave]) PIXEL_CACHE[clave] = "data:image/svg+xml," + encodeURIComponent(svgPixel(filas, paleta));
  return PIXEL_CACHE[clave];
}
function fondoPixel(clave, filas, paleta) {
  return `url("${datosPixel(clave, filas, paleta)}")`;
}
function rasterizarPixel(svg, res) {
  try {
    if (typeof Image === "undefined") return null;
    const img = new Image();
    const svgFijo = svg.replace(/<svg([^>]*)>/, (m, attrs) => (/width=/.test(attrs) ? m : `<svg${attrs} width="100" height="100">`));
    return new Promise((terminar) => {
      img.onload = () => {
        try {
          const c1 = document.createElement("canvas");
          if (!c1.getContext) return terminar(null);
          c1.width = res;
          c1.height = res;
          const g1 = c1.getContext("2d");
          g1.imageSmoothingEnabled = false;
          g1.drawImage(img, 0, 0, res, res);
          const c2 = document.createElement("canvas");
          c2.width = res * 4;
          c2.height = res * 4;
          const g2 = c2.getContext("2d");
          g2.imageSmoothingEnabled = false;
          g2.drawImage(c1, 0, 0, c2.width, c2.height);
          terminar(c2.toDataURL());
        } catch (e) {
          terminar(null);
        }
      };
      img.onerror = () => terminar(null);
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgFijo);
    });
  } catch (e) {
    return null;
  }
}
function pintarPixel(el, clave, svg, res) {
  if (PIXEL_URLS[clave]) {
    el.innerHTML = `<img class="pixel-sprite" alt="" src="${PIXEL_URLS[clave]}">`;
    return;
  }
  el.innerHTML = svg;
  const promesa = rasterizarPixel(svg, res);
  if (promesa) promesa.then((url) => {
    if (!url) return;
    PIXEL_URLS[clave] = url;
    if (el.dataset.id === clave) el.innerHTML = `<img class="pixel-sprite" alt="" src="${url}">`;
  });
}
function insertarSprite(el, id) {
  el.dataset.id = id;
  pintarPixel(el, "monstruo:" + id, SPRITES[id], 24);
}
const JUGADORES = {
  abajo: [[
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...WWWWWW...",
"...SSSSSS...",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".WCCCCCCCCW.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"...PP..PP...",
"..KKK..KKK..",
"..KKK..KKK.."
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...WWWWWW...",
"...SSSSSS...",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".WCCCCCCCCW.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"..PPP..PP...",
".KKK...KKK..",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...WWWWWW...",
"...SSSSSS...",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".WCCCCCCCCW.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"...PP..PPP..",
"..KKK...KKK.",
"............"
]],
  arriba: [[
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"...PP..PP...",
"..KKK..KKK..",
"..KKK..KKK.."
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"..PPP..PP...",
".KKK...KKK..",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..RRRRRRRR..",
"..CCCCCCCC..",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
".CCCCCCCCCC.",
"..BCCCCCCB..",
"..CCCCCCCC..",
"..PPPPPPPP..",
"...PP..PP...",
"...PP..PPP..",
"..KKK...KKK.",
"............"
]],
  der: [[
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
"..CCCCCCCCC.",
"..BCCCCCCC..",
"..BCCCCCC...",
"..CCCCCCCC..",
"...PPPPPP...",
"...PP.PP....",
"...PP.PP....",
"..KKK.KKK...",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
"..CCCCCCCCC.",
"..BCCCCCCC..",
"..BCCCCCC...",
"..CCCCCCCC..",
"..PPPPPPP...",
"..PP...PP...",
".KKK....PP..",
"........KKK.",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
"..CCCCCCCCC.",
"..BCCCCCCC..",
"..BCCCCCC...",
"..CCCCCCCC..",
"...PPPPPP...",
"...PP.PP....",
"...KKK.KK...",
".......KKK..",
"............"
]],
  izq: [[
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
".CCCCCCCCC..",
"..CCCCCCCB..",
"...CCCCCCB..",
"..CCCCCCCC..",
"...PPPPPP...",
"....PP.PP...",
"....PP.PP...",
"...KKK.KKK..",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
".CCCCCCCCC..",
"..CCCCCCCB..",
"...CCCCCCB..",
"..CCCCCCCC..",
"...PPPPPPP..",
"...PP...PP..",
"..PP....KKK.",
".KKK........",
"............"
], [
"...RRRRRR...",
"..RRRRRRRR..",
"..RRRRRRRR..",
"...SSSSSS...",
"....SSSS....",
"...CCCCCC...",
"..CCCCCCCC..",
".CCCCCCCCC..",
"..CCCCCCCB..",
"...CCCCCCB..",
"..CCCCCCCC..",
"...PPPPPP...",
"....PP.PP...",
"...KK.KKK...",
"..KKK.......",
"............"
]]
};

function spriteJugadorPixel(id, dir, frame) {
  const filas = JUGADORES[dir][frame];
  const interior = SPRITES[id].replace(/<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const p = paletaJugador();
  let cuerpo = "";
  filas.forEach((fila, y) => {
    for (let x = 0; x < fila.length; x++) {
      const col = p[fila[x]];
      if (col) cuerpo += `<rect x="${x * 4}" y="${y * 4}" width="4" height="4" fill="${col}"/>`;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 64" shape-rendering="crispEdges"><g transform="translate(7 0) scale(0.34)">${interior}</g>${cuerpo}</svg>`;
}
function insertarJugadorPixel(el, id, dir = "abajo", frame = 0) {
  el.dataset.id = "jugador:" + id + ":" + dir + ":" + frame;
  pintarPixel(el, "jugador:" + id + ":" + dir + ":" + frame, spriteJugadorPixel(id, dir, frame), 26);
}

const PIX_HIERBA = [
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGGGG",
"GGGgGGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGGgGGG",
"GGGGGGGGGGGGgGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGgGG",
"GGGgGGGGGGGGGgGG"
];
const PIX_HIERBA_FLOR = [
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGGGG",
"GGGFFGGGGGGgGGGG",
"GGGFYGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGFFGGG",
"GGGGGGGgGGGFYGGG",
"GGGGGGGGGGGGgGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGgGG",
"GGGgGGGGGGGGGgGG"
];
const PIX_HIERBA_A = [
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGGGG",
"GGGgGGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGgGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGGGGGG",
"GGGGGGGgGGGGgGGG",
"GGGGGGGGGGGGgGGG",
"GGgGGGGGGGGGGGGG",
"GGggGGGGGGGGGgGG",
"GGGgGGGGGGGGGgGG"
];
const PIX_HIERBA_B = [
"GGGGGGGGGGGGGGGG",
"GGGGGGGGGGGGGGGG",
"GGGGGgGGGGGGGGGG",
"GGGGGggGGGGGGGGG",
"GGGGGGgGGGGGGgGG",
"GGGGGGGGGGGGGgGG",
"GGGGGGGGGGGGGGGG",
"GGGGgGGGGGGGGGGG",
"GGGGgGGGGGGGGGGG",
"GGGGgGGGGGGGGGgG",
"GGGGGGGGGGGGGGgG",
"GgGGGGGGGGGGGGgG",
"GgGGGGGGGgGGGGGG",
"GGGGGGGGGggGGGGG",
"GGGGGGGGGGgGGGGG",
"GGGGGGGGGGGGGGGG"
];

const PIX_TIERRA = [
"LLLLLLLLLLLLLLLL",
"TTTTTTTTTTTTTTTT",
"TTtTTTTTTTTTTTTT",
"TTTTTTTTTTTTTtTT",
"TTTTTTTTTTTTTTTT",
"TTTTTTtTTTTTTTTT",
"TTTTTTddTTTTTTTT",
"TTTTTTTTTTTTTTTT",
"TTTTTTTTTTTTTTTT",
"TTTTTTTTtTTTTTTT",
"TTTtTTTTTTTTTTTT",
"TTTTTTTTTTtTTTTT",
"TTTTTTTTTTTTTTTT",
"TTTTddTTTTTTTTTT",
"TTTTTTTTTTTTtTTT",
"TTTTTTTTTTTTTTTT"
];
const PIX_ROCA = [
"RRRRRRRRRRRRRRRR",
"RRllRRRRRRRRRRRR",
"RRlRRRRRRRRRllRR",
"RRRRRRRRRRRRRlRR",
"RRRRRRRRRRRRRRRR",
"RRRRllRRRRRRRRRR",
"RRRRRRrrrRRRRrRR",
"RRRRRRrrrRRRRRRR",
"RRRRRRrrrRRRRRRR",
"RRRRRRRRRRRrrrRR",
"RRRRRRRRRRRRrRRR",
"RRRrrRRRRRRRRRRR",
"RRRRrRRRRRRRRRRR",
"RRRRRRrrRRRRRRRR",
"RRRRRRRRRRRRRRRR",
"RRRRRRRRRRRRRRRR"
];
const PIX_PISO = [
"pppppppppppppppp",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPqPPPP",
"pPPPPPPPpPPPPPPP",
"pPPqPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pppppppppppppppp",
"pPPPPPPPpPPPPqPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPqPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP",
"pPPPPPPPpPPPPPPP"
];
const PIX_MURO_LISO = [
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMmMMMMMMmMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mmmmmmmmmmmmmmmm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMmMMMMMMmMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm"
];
const PIX_MURO_VENTANA = [
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMVVVVVVVVMMMm",
"mMMMVwwWWWWVMMMm",
"mMMMVwWWWWWVMMMm",
"mMMMVWWWWWWVMMMm",
"mmmmVWWWWWWVmmmm",
"mMMMVWWWWWWVMMMm",
"mMMMVWWWWWWVMMMm",
"mMMMVWWWWWWVMMMm",
"mMMMVVVVVVVVMmMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm"
];
const PIX_MURO_SIMBOLO = [
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMmVVVVVVmMMMm",
"mMMMMVWWWWVMMMMm",
"mMMMMVWRRWVMMMMm",
"mMMMMVRRRRVMMMMm",
"mmmmmVRRRRVmmmmm",
"mMMMMVWRRWVMMMMm",
"mMMMMVWWWWVMMMMm",
"mMMMMVVVVVVMMMMm",
"mMMMMMmMMMMMMmMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm"
];
const PIX_TOLDO = [
"BBBBWWWWBBBBWWWW",
"BBBBWWWWBBBBWWWW",
"BBBBWWWWBBBBWWWW",
"BBBBWWWWBBBBWWWW",
"bbbbwwwwbbbbwwww",
"BBBBWWWWBBBBWWWW",
"BBBMWWWMBBBMWWWM",
"mmmmmmmmmmmmmmmm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMmMMMMMMmMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm",
"mMMMMMMMMMMMMMMm"
];
const PIX_TECHO = [
"LLLLLLLLLLLLLLLL",
"LLLLLLLLLLLLLLLL",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"TTTTtTTTTtTTTTtT",
"DDDDDDDDDDDDDDDD",
"DDDDDDDDDDDDDDDD"
];
const PIX_PUERTA = [
"DDDDDDDDDDDDDDDD",
"DDDDDDDDDDDDDDDD",
"DDHHHHHHHHHHHHDD",
"DDHHHHHHHHHHHHDD",
"DDHHHHHHHHHHHHDD",
"DDHHKKKKKKKKHHDD",
"DDHHKHHHHHHKHHDD",
"DDHHKHHHHHHKHHDD",
"DDHHKHHHHHHKWHDD",
"DDHHKHHHHHHKHHDD",
"DDHHKHHHHHHKHHDD",
"DDHHKKKKKKKKHHDD",
"DDHHHHHHHHHHHHDD",
"DDHHHHHHHHHHHHDD",
"LLLLLLLLLLLLLLLL",
"LLLLLLLLLLLLLLLL"
];
const PIX_PERSONA = [
"..HHHHHH....",
".HHHHHHHH...",
".HSSSSSSH...",
".SSKSSKSS...",
"..SSSSSS....",
"..CCCCCC....",
".CCCCCCCC...",
"SCCCCCCCCS..",
".CCCCCCCC...",
"..CCCCCCC...",
"..PPPPPPP...",
"..PPPPPPP...",
"..PP..PP....",
"..PP..PP....",
".KKK..KKK...",
".KKK..KKK..."
];
const PIX_PALETAS = {
  hierba: [{ G: "#7fbf5a", g: "#5e9c40", F: "#e5484d", Y: "#ffd93b" }, { G: "#86c663", g: "#65a548", F: "#e5484d", Y: "#ffd93b" }],
  hierbaOscura: [{ G: "#3c5a30", g: "#2c451f", F: "#7a2e31", Y: "#9c8530" }, { G: "#416130", g: "#304d24", F: "#7a2e31", Y: "#9c8530" }],
  camino: [{ T: "#b59a6a", t: "#a3885a", L: "#cbb287", d: "#8f7448" }, { T: "#b09565", t: "#9e8355", L: "#c6ad82", d: "#8a6f44" }],
  caminoOscuro: [{ T: "#5f5240", t: "#544837", L: "#6a5c48", d: "#483d2f" }, { T: "#655745", t: "#594d3c", L: "#70614d", d: "#4d4234" }],
  roca: [{ R: "#4a4f58", r: "#33373d", l: "#5c626c" }, { R: "#50555e", r: "#393d45", l: "#626872" }],
  piso: [{ P: "#e3d9b8", p: "#c9bc95", q: "#b3a67f" }, { P: "#e6dcbc", p: "#ccc09a", q: "#b6a985" }],
  muroTienda: { M: "#d98f4e", m: "#a56a34", D: "#8a5528", B: "#3a76c4", W: "#f2f4f8", b: "#2b5a9e" },
  muroCasa: { M: "#b0713f", m: "#7d4e29", D: "#6e4523", V: "#4a2d14", W: "#cfe6ef", w: "#ffffff" },
  muroCentro: { M: "#e57373", m: "#a84f4f", D: "#964545", V: "#5a2d2d", W: "#fdf6f0", R: "#e5484d", w: "#ffffff" },
  muroGimnasio: { M: "#7b5cd6", m: "#513aa0", D: "#4a3785", V: "#2e2160", W: "#d9d2f2", w: "#f2eefc" },
  puerta: { D: "#5d3a1e", H: "#8a5a2e", K: "#4a2c12", W: "#ffd93b", L: "#a3885a" },
  toldo: { M: "#d98f4e", m: "#a56a34", B: "#3a76c4", W: "#f2f4f8", b: "#2b5a9e" }
};
const PIX_TECHOS = {
  tienda: { T: "#a8602a", t: "#8a4d20", D: "#6e3d19", L: "#c47a3c" },
  casa: { T: "#7d4a24", t: "#653a1c", D: "#523016", L: "#98603a" },
  centro: { T: "#b03e3e", t: "#93302f", D: "#782625", L: "#cc5a5a" },
  gimnasio: { T: "#54389e", t: "#422b7d", D: "#342163", L: "#6f4cc0" }
};
const PIX_OBJETOS = {
  pocion: { filas: ["...WW...","...WW...","..GGGG..",".GGGGGG.",".GGRRGG.",".GRRRRG.",".GGRRGG.","..GGGG.."], paleta: { W: "#c9a36a", G: "#8fd4e8", R: "#e5484d" } },
  caramelo: { filas: ["........","..RRRR..",".RRWWRR.",".RWWRRR.",".RRRRRR.",".RRRRRW.","..RRRR..","........"], paleta: { R: "#e0559a", W: "#ffe3f1" } },
  zapato: { filas: ["........","........",".KKK....",".KKKK...",".KKKKKKK",".KKKKKWW",".WWWWWWW","........"], paleta: { K: "#e5484d", W: "#f5f0e6" } }
};
const MURO_TILES = { tienda: PIX_MURO_LISO, casa: PIX_MURO_LISO, gimnasio: PIX_MURO_VENTANA, centro: PIX_MURO_LISO };
function paletaPersona(npc) {
  const p = npc.pixel || {};
  return { H: p.gorra || p.pelo || "#5a3a1e", S: p.piel || "#e8b98a", K: "#1c1c1c", C: p.camisa || "#4a90d9", P: p.pantalon || "#3b4a63", B: "#2b2b2b" };
}
function paletaJugador() {
  return { R: "#d94f52", W: "#f5f0e6", S: "#e8b98a", C: "#d94f52", B: "#5a3a1e", P: "#3b5b8f", K: "#2b2b2b" };
}
function fondoCasilla(x, y) {
  const variante = (x * 7 + y * 13) % 2;
  if (estado.area === 2) {
    if (CAMINO.has(x + "," + y)) return fondoPixel("camino" + variante, PIX_TIERRA, PIX_PALETAS.camino[variante]);
    return fondoPixel("roca" + variante, PIX_ROCA, PIX_PALETAS.roca[variante]);
  }
  const ed = EDIFICIOS.find((e) => e.area === estado.area && x >= e.x && x < e.x + e.w && y >= e.y && y < e.y + e.h);
  if (ed) {
    if (ed.puerta.x === x && ed.puerta.y === y) return fondoPixel("puerta", PIX_PUERTA, PIX_PALETAS.puerta);
    if (y === ed.y) return fondoPixel("techo-" + ed.tipo, PIX_TECHO, PIX_TECHOS[ed.tipo]);
    if (ed.tipo === "tienda" && y === ed.y + 1) return fondoPixel("toldo", PIX_TOLDO, PIX_PALETAS.toldo);
    if (ed.tipo === "centro" && (x - ed.x) % 2 === 1) return fondoPixel("muro-centro-simbolo", PIX_MURO_SIMBOLO, PIX_PALETAS.muroCentro);
    if (ed.tipo === "gimnasio") return fondoPixel("muro-gimnasio", PIX_MURO_VENTANA, PIX_PALETAS.muroGimnasio);
    const liso = ed.tipo === "casa" && (x - ed.x) === 0 && y === ed.y + 1;
    return fondoPixel("muro-" + ed.tipo + (liso ? "-v" : ""), liso ? PIX_MURO_VENTANA : MURO_TILES[ed.tipo], PIX_PALETAS["muro" + ed.tipo.charAt(0).toUpperCase() + ed.tipo.slice(1)]);
  }
  if (x < (estado.area === 3 ? PUEBLO2.w : PUEBLO.w) && y < PUEBLO.h) return fondoPixel("piso" + variante, PIX_PISO, PIX_PALETAS.piso[variante]);
  if ((x * 5 + y * 3) % 7 === 3) return fondoPixel("hierbaflor" + variante, PIX_HIERBA_FLOR, PIX_PALETAS.hierba[variante]);
  return fondoPixel("hierba" + variante, variante === 0 ? PIX_HIERBA_A : PIX_HIERBA_B, PIX_PALETAS.hierba[variante]);
}
function mostrarPantalla(nombre) {
  document.querySelectorAll(".pantalla").forEach((p) => p.classList.remove("activa"));
  $("#pantalla-" + nombre).classList.add("activa");
}

function log(texto, clase = "") {
  const caja = $("#log");
  const p = document.createElement("p");
  if (clase) p.className = clase;
  p.textContent = texto;
  caja.appendChild(p);
  caja.scrollTop = caja.scrollHeight;
}

function limpiarLog() {
  $("#log").innerHTML = "";
}

function barraHp(el, hp, hpMax) {
  const pct = Math.max(0, (hp / hpMax) * 100);
  el.style.width = pct + "%";
  el.classList.toggle("medio", pct <= 50 && pct > 20);
  el.classList.toggle("bajo", pct <= 20);
}

function actualizarUI() {
  const j = estado.jugador, r = estado.rival;
  $("#jugador-nombre").textContent = j.nombre;
  $("#rival-nombre").textContent = r.nombre;
  $("#jugador-nivel").textContent = "Nv. " + j.nivel;
  $("#rival-nivel").textContent = "Nv. " + r.nivel;
  barraHp($("#jugador-hp"), j.hp, j.hpMax);
  barraHp($("#rival-hp"), r.hp, r.hpMax);
  $("#jugador-hp-num").textContent = `${Math.max(0, j.hp)} / ${j.hpMax} PS`;
  $("#jugador-estados").innerHTML = chipsEstado(j);
  $("#rival-estados").innerHTML = chipsEstado(r);
}

function chipsEstado(m) {
  let chips = "";
  if (m.venenoTurnos > 0) chips += '<span class="chip veneno">☠ Envenenado</span>';
  if (m.ataqueMod < 1) chips += '<span class="chip ataque">💀 Ataque ↓</span>';
  if (m.defensaMod > 1) chips += '<span class="chip defensa">🛡 Defensa ↑</span>';
  return chips;
}

function danoFlotante(ladoJugador, texto, curacion = false) {
  const arena = $(".arena");
  const el = document.createElement("span");
  el.className = "dano-flotante" + (curacion ? " curacion" : "");
  el.textContent = texto;
  el.style.left = (ladoJugador ? 55 : 22) + Math.random() * 12 + "%";
  el.style.top = (ladoJugador ? 48 : 26) + Math.random() * 8 + "%";
  arena.appendChild(el);
  setTimeout(() => el.remove(), 950);
}

function sacudir(m, ladoJugador) {
  const sprite = ladoJugador ? $("#jugador-sprite") : $("#rival-sprite");
  sprite.classList.add("golpeado");
  vibrar(45);
  setTimeout(() => sprite.classList.remove("golpeado"), 320);
}

function desmayar(m, ladoJugador) {
  const sprite = ladoJugador ? $("#jugador-sprite") : $("#rival-sprite");
  sprite.classList.add("desmayado");
  vibrar([120, 80, 200]);
}

function limpiarAnimaciones() {
  ["#jugador-sprite", "#rival-sprite"].forEach((s) => $(s).classList.remove("desmayado", "golpeado"));
}

function prepararRival(rivalInst) {
  estado.rival = rivalInst;
  insertarSprite($("#rival-sprite"), estado.rival.id);
  $("#rival-sprite").classList.remove("desmayado", "golpeado");
}

async function encadenarSiguiente() {
  const j = estado.jugador;
  j.venenoTurnos = 0;
  j.ataqueMod = 1;
  j.defensaMod = 1;
  j.cooldownEspecial = 0;
  const descanso = Math.round(j.hpMax * 0.25);
  j.hp = Math.min(j.hpMax, j.hp + descanso);

  prepararRival(estado.pendientes.shift());
  limpiarLog();
  actualizarUI();
  pintarMenu();
  log(`🏆 ¡VICTORIA #${estado.victorias}! Se van apilando los K.O.`, "destacado");
  log(`${j.nombre} recupera ${descanso} PS entre peleas (y se quita veneno y modos).`, "curacion");
  await sleep(600);
  log(`¡ENTRA ${estado.rival.nombre}! ¡Cómo escalera de memes!`);
}

async function coronarCampeon() {
  $("#titulo-final").textContent = "👑 ¡CAMPEÓN POKEMEME!";
  $("#titulo-final").style.color = "var(--verde-oscuro)";
  insertarSprite($("#sprite-final"), estado.jugador.id);
  $("#frase-final").textContent = `${estado.jugador.nombre} limpió la cadena completa: ${estado.victorias} victorias seguidas. "${estado.jugador.fraseVictoria}"`;
  vibrar([60, 50, 60, 50, 180, 80, 260]);
  mostrarPantalla("final");
}

function pintarMenu() {
  const menu = $("#menu-ataques");
  menu.innerHTML = "";
  estado.jugador.ataques.forEach((atk, i) => {
    const btn = document.createElement("button");
    btn.className = "btn-ataque " + (atk.clase && atk.clase.startsWith("atk-") && atk.clase !== "atk-secreto" ? atk.clase : atk.especial ? "atk-secreto" : atk.clase);
    const etiquetaTipo = atk.especial ? "⭐ ESPECIAL" : (atk.tipo.charAt(0).toUpperCase() + atk.tipo.slice(1));
    const lineaCda = atk.especial && estado.jugador.cooldownEspecial > 0 ? ` ⏳ ${estado.jugador.cooldownEspecial}` : "";
    btn.innerHTML = `${atk.nombre}<small>${etiquetaTipo}${atk.potencia ? " · Pto " + atk.potencia : " · Curación"}${lineaCda}</small>`;
    btn.disabled = estado.turnoBloqueado || (atk.especial && estado.jugador.cooldownEspecial > 0);
    btn.addEventListener("click", () => turnoJugador(i));
    menu.appendChild(btn);
  });
  if (estado.salvaje) {
    const cap = document.createElement("button");
    cap.className = "btn-ataque atk-agua";
    cap.innerHTML = "⚽ CAPTURAR<small>Zapato Poké · mejor con poca vida</small>";
    cap.disabled = estado.turnoBloqueado;
    cap.addEventListener("click", () => intentarCaptura());
    menu.appendChild(cap);
  }
}

function calcularDano(atk, lanzador, receptor) {
  if (!atk.potencia) return { dano: 0, danoText: "", critico: false, eficacia: 1 };
  const eficacia = multiplicadorTipo(atk.tipo, receptor.tipo);
  if (eficacia === 0) return { dano: 0, danoText: "", critico: false, eficacia: 0 };
  const critico = Math.random() < 0.12 ? 1.5 : 1;
  const azar = 0.85 + Math.random() * 0.25;
  const base = (atk.potencia * (lanzador.ataque * lanzador.ataqueMod)) / (receptor.defensa * receptor.defensaMod);
  const dano = Math.max(1, Math.round(base * eficacia * critico * azar * 0.75));
  return { dano, critico: critico > 1, eficacia };
}

async function aplicarAtaque(lanzador, receptor, atk, lanzadorEsJugador) {
  log(`${lanzador.nombre} usa ${atk.nombre.toUpperCase()} y ${atk.texto}.`);
  if (atk.especial) vibrar([60, 50, 140]);
  await sleep(650);

  if (atk.cura) {
    const cura = atk.cura;
    lanzador.hp = Math.min(lanzador.hpMax, lanzador.hp + cura);
    danoFlotante(lanzadorEsJugador, "+" + cura, true);
    actualizarUI();
    log(`${lanzador.nombre} recupera ${cura} PS. ¡Qué vida más sana!`, "curacion");
    sonar("curar");
    sacudir(lanzador, lanzadorEsJugador);
    await sleep(650);
  }

  if (atk.potencia) {
    const { dano, critico, eficacia } = calcularDano(atk, lanzador, receptor);
    if (Math.random() < 0.08) {
      log(`…pero falló. Puro nabo, cero estilo.`);
      sonar("fallo");
      await sleep(650);
    } else if (eficacia === 0) {
      log(`El ataque rebota sin efecto fantasmal: ${inmuneMensaje}`, "destacado");
      sonar("inmune");
      await sleep(650);
    } else {
      receptor.hp = Math.max(0, receptor.hp - dano);
      sonar(critico ? "critico" : "golpe");
      danoFlotante(!lanzadorEsJugador, "-" + dano);
      sacudir(receptor, !lanzadorEsJugador);
      actualizarUI();
      if (critico) log("¡GOLPE CRÍTICO! ¡Sonó como cataclismo de feria!");
      if (eficacia > 1) log(inicioEfectivoMensaje[atk.tipo] || "¡Es superficaz!", "destacado");
      if (eficacia < 1) log(pocoEfectivoMensaje);
      if (atk.veneno && receptor.venenoTurnos === 0 && Math.random() < 0.4) {
        receptor.venenoTurnos = 3;
        vibrar([80, 70, 80]);
        log(`¡${receptor.nombre} se infecta con la herrumbre! ¡Está VENENADO!`, "destacado");
        sonar("veneno");
      }
      if (eficacia === 1 && !critico) log(`Le bajó ${dano} PS a ${receptor.nombre}.`);
      await sleep(650);

      if (atk.drena && dano > 0) {
        const drenado = Math.min(dano, atk.drena);
        lanzador.hp = Math.min(lanzador.hpMax, lanzador.hp + drenado);
        danoFlotante(lanzadorEsJugador, "+" + drenado, true);
        actualizarUI();
        log(`${lanzador.nombre} absorbe ${drenado} PS con labial fresco. 💋 Qué presentado.`, "curacion");
        sonar("curar");
        await sleep(600);
      }
    }
  }
}

function elegirMovimientoCpu(cpu) {
  const disponibles = cpu.ataques.map((a, i) => ({ a, i })).filter((x) => !x.a.especial || cpu.cooldownEspecial === 0);
  if (cpu.hp < cpu.hpMax * 0.25) {
    const cura = disponibles.find((x) => x.a.cura);
    if (cura) return cura.i;
  }
  const especial = disponibles.find((x) => x.a.especial);
  if (especial) {
    const umbral = especial.a.cura ? 0.5 : 0.8;
    if (cpu.hp < cpu.hpMax * umbral && Math.random() < 0.8) return especial.i;
  }
  const normales = disponibles.filter((x) => !x.a.especial);
  return normales[Math.floor(Math.random() * normales.length)].i;
}

function pasarTurnoEstados(ladoJugador) {
  const m = ladoJugador ? estado.jugador : estado.rival;
  if (m.venenoTurnos > 0) {
    const dano = Math.max(3, Math.round(m.hpMax * 0.07));
    m.hp = Math.max(0, m.hp - dano);
    m.venenoTurnos--;
    danoFlotante(ladoJugador, "-" + dano);
    actualizarUI();
    log(`${m.nombre} sufre por el tétanos/hierro… pierde ${dano} PS.`, "destacado");
  }
  if (m.cooldownEspecial > 0) m.cooldownEspecial--;
}

function deshabilitar(x) {
  estado.turnoBloqueado = x;
  pintarMenu();
}

async function turnoJugador(indice) {
  if (estado.turnoBloqueado || !estado.jugador || !estado.rival) return;
  deshabilitar(true);
  await ejecutarRonda(indice);
  deshabilitar(false);
}

async function ejecutarRonda(indiceJugador) {
  const j = estado.jugador, r = estado.rival;
  const atkJ = j.ataques[indiceJugador];

  if (atkJ.especial) j.cooldownEspecial = 3;
  await aplicarAtaque(j, r, atkJ, true);

  if (r.hp <= 0) {
    desmayar(r, false);
    log(`¡${r.nombre} se queda K.O.!`);
    await sleep(900);
    return finalizar(true);
  }

  await sleep(350);
  const idxCpu = elegirMovimientoCpu(r);
  const atkC = r.ataques[idxCpu];
  if (atkC.especial) r.cooldownEspecial = 3;
  await aplicarAtaque(r, j, atkC, false);

  if (j.hp <= 0) {
    desmayar(j, true);
    log(`¡${j.nombre} se queda K.O.!`);
    await sleep(900);
    return finalizar(false);
  }

  await pasarTurnoEstados(true);
  if (j.hp <= 0) {
    desmayar(j, true);
    log(`¡${j.nombre} se rinde ante el veneno!`);
    await sleep(900);
    return finalizar(false);
  }
  await pasarTurnoEstados(false);
  if (r.hp <= 0) {
    desmayar(r, false);
    log(`¡${r.nombre} se rinde ante el veneno!`);
    await sleep(900);
    return finalizar(true);
  }

  pintarMenu();
}

async function finalizarSalvaje(ganoJugador) {
  if (ganoJugador) {
    const xp = 15 + estado.rival.nivel * 5;
    const monedas = 10 + estado.rival.nivel * 4;
    estado.monedas += monedas;
    sonar("monedas");
    log(`¡${estado.jugador.nombre} gana ${xp} PX y ${monedas} monedas 💰!`);
    ganarXP(estado.jugador, xp);
    await sleep(700);
    quitarZona();
    const mensaje = pokedexCompleta()
      ? `🏆 ¡${estado.rival.nombre} derrotado y POKÉDEX COMPLETA!`
      : `¡${estado.rival.nombre} derrotado! +${xp} PX. De vuelta al mapa…`;
    salirAlMapa(mensaje);
    return;
  }
  sonar("derrota");
  log(`¡${estado.jugador.nombre} se desmayó! El equipo corre al Centro Pokememe…`);
  await sleep(800);
  curarEquipo();
  salirAlMapa("Fuiste derrotado… el Centro Pokememe curó a tu equipo gratis.");
}

async function intentarCaptura() {
  if (estado.turnoBloqueado || !estado.salvaje) return;
  deshabilitar(true);
  log(`¡Le lanzas el ZAPATO POKÉ a ${estado.rival.nombre}! ⚽`);
  sonar("lanzamiento");
  await sleep(700);
  const ratio = estado.rival.hp / estado.rival.hpMax;
  let p = ratio < 0.25 ? 0.75 : ratio < 0.5 ? 0.45 : 0.15;
  if (estado.equipo[estado.rival.id]) p *= 1.4;
  p = Math.min(0.95, p + estado.bonusCaptura);
  estado.bonusCaptura = 0;
  if (Math.random() < p) {
    log(`¡1… 2… 3… CAPTURADO! ¡${estado.rival.nombre} es tuyo!`, "destacado");
    sonar("capturaOk");
    vibrar([60, 50, 60, 50, 180]);
    estado.rival.hp = estado.rival.hpMax;
    estado.equipo[estado.rival.id] = estado.rival;
    estado.monedas += 15;
    await sleep(800);
    quitarZona();
    salirAlMapa(pokedexCompleta()
      ? `¡${estado.rival.nombre} capturado! 🏆 ¡POKÉDEX COMPLETA!`
      : `¡${estado.rival.nombre} capturado! Ya son ${Object.keys(estado.equipo).length}/8 en el equipo.`);
    return;
  }
  log(`¡${estado.rival.nombre} patada el zapato y se escapó! ¡Qué rabia!`);
  sonar("captura");
  await sleep(600);
  const idxCpu = elegirMovimientoCpu(estado.rival);
  const atkC = estado.rival.ataques[idxCpu];
  if (atkC.especial) estado.rival.cooldownEspecial = 3;
  await aplicarAtaque(estado.rival, estado.jugador, atkC, false);
  if (estado.jugador.hp <= 0) {
    desmayar(estado.jugador, true);
    log(`¡${estado.jugador.nombre} se queda K.O.!`);
    await sleep(800);
    return finalizarSalvaje(false);
  }
  await pasarTurnoEstados(true);
  if (estado.jugador.hp <= 0) {
    desmayar(estado.jugador, true);
    log(`¡${estado.jugador.nombre} se rinde ante el veneno!`);
    await sleep(800);
    return finalizarSalvaje(false);
  }
  deshabilitar(false);
}

async function finalizar(ganoJugador) {
  if (estado.salvaje) return finalizarSalvaje(ganoJugador);
  if (estado.jefatura) return finalizarJefatura(ganoJugador);
  if (ganoJugador) {
    estado.victorias++;
    sonar("victoria");
    if (estado.pendientes.length === 0) return coronarCampeon();
    return encadenarSiguiente();
  }
  sonar("derrota");
  const perdedor = estado.jugador;
  $("#titulo-final").textContent = "💀 PERDISTE";
  $("#titulo-final").style.color = "var(--rojo)";
  insertarSprite($("#sprite-final"), estado.rival.id);
  const racha = estado.victorias > 0
    ? `${estado.victorias} victoria${estado.victorias === 1 ? "" : "s"} seguidas antes de caer.`
    : "cero victorias… pasa el MADUDACO.";
  $("#frase-final").textContent = `${estado.rival.nombre} te frenó: ${racha} ${perdedor.fraseDerrota}`;
  vibrar([200, 100, 300]);
  mostrarPantalla("final");
}

function iniciarBatalla(idJugador) {
  estado.victorias = 0;
  prepararPendientes(idJugador);
  estado.jugador = instancia(idJugador, 5);
  prepararRival(estado.pendientes.shift());
  insertarSprite($("#jugador-sprite"), estado.jugador.id);
  $("#jugador-sprite").classList.remove("desmayado", "golpeado");
  limpiarLog();
  actualizarUI();
  estado.turnoBloqueado = false;
  mostrarPantalla("batalla");
  sonar("batalla");
  log(`¡${estado.jugador.nombre} vs ${estado.rival.nombre}! ¡Que goleada empiece!`);
  log(`Modo cadena: si ganas, entra otro rival al toque (${estado.pendientes.length + 1} en total). ➡`);
  pintarMenu();
}

function pintarSelección(modo) {
  estado.modoSeleccion = modo || "cadena";
  const cont = $("#tarjetas");
  cont.innerHTML = "";
  Object.values(MONSTRUOS).forEach((m) => {
    const card = document.createElement("div");
    card.className = "tarjeta";
    card.innerHTML = `
      <div class="sprite-mini" data-sprite="${m.id}"></div>
      <div class="nombre-m">${m.nombre}</div>
      <span class="tipo-m ${m.claseCss}">${m.tipo.toUpperCase()}</span>
      <p class="descripcion-m">${m.descripcion}</p>
      <div class="stats-m">
        <p><strong>HP</strong> ${m.hpMax}</p>
        <p><strong>ATK</strong> ${m.ataque}</p>
        <p><strong>DEF</strong> ${m.defensa}</p>
        <p><strong>VEL</strong> ${m.velocidad}</p>
      </div>`;
    card.addEventListener("click", () => {
      sonar("menu");
      if (estado.modoSeleccion === "mapa") {
        if (!estado.equipo[m.id]) estado.equipo[m.id] = instancia(m.id, 5);
        estado.activo = m.id;
        entrarMapa();
      } else {
        iniciarBatalla(m.id);
      }
    });
    cont.appendChild(card);
  });
  cont.querySelectorAll("[data-sprite]").forEach((el) => insertarSprite(el, el.dataset.sprite));
}

function pintarSelecciónMini() {
  document.querySelectorAll("[data-sprite]").forEach((el) => insertarSprite(el, el.dataset.sprite));
}

function curarEquipo() {
  Object.values(estado.equipo).forEach((m) => {
    m.hp = m.hpMax;
    m.venenoTurnos = 0;
    m.cooldownEspecial = 0;
    m.ataqueMod = 1;
    m.defensaMod = 1;
  });
}

function pokedexCompleta() {
  return Object.keys(estado.equipo).length >= Object.keys(MONSTRUOS).length;
}

function generarZonas(xMin = PUEBLO.w, permitidas = null, maxIds = 99, bonusNivel = 0) {
  const libres = [];
  for (let y = 0; y < MAPA_FILAS; y++) {
    for (let x = xMin; x < MAPA_COLS; x++) {
      if (x === estado.posJugador.x && y === estado.posJugador.y) continue;
      if (permitidas && !permitidas.has(x + "," + y)) continue;
      libres.push({ x, y });
    }
  }
  const barajadas = mezclar(libres);
  const ocupadas = new Set();
  const ids = mezclar(Object.keys(MONSTRUOS).filter((id) => !(id in estado.equipo))).slice(0, maxIds);
  estado.zonas = ids.map((id) => {
    const tam = 2 + Math.floor(Math.random() * 3);
    let celdas = null;
    for (let i = 0; i < barajadas.length && !celdas; i++) {
      const ax = barajadas[i].x, ay = barajadas[i].y;
      if (ocupadas.has(ax + "," + ay)) continue;
      const grupo = [{ x: ax, y: ay }];
      let guardia = 0;
      while (grupo.length < tam && guardia < 50) {
        guardia++;
        const base = grupo[Math.floor(Math.random() * grupo.length)];
        const dir = Object.values(DIRECCIONES)[Math.floor(Math.random() * 4)];
        const nx = base.x + dir[0];
        const ny = base.y + dir[1];
        if (nx < xMin || ny < 0 || nx >= MAPA_COLS || ny >= MAPA_FILAS) continue;
        if (permitidas && !permitidas.has(nx + "," + ny)) continue;
        if (ocupadas.has(nx + "," + ny) || grupo.some((c) => c.x === nx && c.y === ny)) continue;
        grupo.push({ x: nx, y: ny });
      }
      if (grupo.length >= 2) celdas = grupo;
    }
    if (!celdas) return null;
    celdas.forEach((c) => ocupadas.add(c.x + "," + c.y));
    return { id, nivel: 2 + Math.floor(Math.random() * 4) + bonusNivel, celdas };
  }).filter(Boolean);
}

function generarObjetos(xMin = PUEBLO.w, permitidas = null, cantidad = 4) {
  const tipos = ["pocion", "pocion", "caramelo", "zapato", "caramelo", "pocion"].slice(0, cantidad);
  estado.objetos = tipos.map((tipo) => {
    for (let i = 0; i < 300; i++) {
      const x = xMin + Math.floor(Math.random() * (MAPA_COLS - xMin));
      const y = Math.floor(Math.random() * MAPA_FILAS);
      if (estado.posJugador.x === x && estado.posJugador.y === y) continue;
      if (permitidas && !permitidas.has(x + "," + y)) continue;
      if (estado.zonas.some((z) => z.celdas.some((c) => c.x === x && c.y === y))) continue;
      if (estado.objetos.some((o) => o.x === x && o.y === y)) continue;
      return { x, y, tipo };
    }
    return null;
  }).filter(Boolean);
}

function pintarMochila() {
  const cont = $("#mochila");
  if (!cont) return;
  cont.innerHTML = "";
  if (estado.medallaMigra) {
    const med = document.createElement("span");
    med.className = "monedas";
    med.textContent = "🏅 Medalla Bigata";
    cont.appendChild(med);
  }
  const mon = document.createElement("span");
  mon.className = "monedas";
  mon.textContent = `💰 ${estado.monedas}`;
  cont.appendChild(mon);
  [["pocion", "🧪 Poción (45 PS)"], ["zapato", "👟 Zapato Dorado (+20%)"], ["caramelo", "🍬 Caramelo (+40 PX)"]].forEach(([tipo, etiqueta]) => {
    const b = document.createElement("button");
    b.className = "btn-mochila";
    b.textContent = `${etiqueta} ×${estado.mochila[tipo]}`;
    b.addEventListener("click", () => usarObjeto(tipo));
    cont.appendChild(b);
  });
}

function usarObjeto(tipo) {
  if (!estado.mochila[tipo]) return;
  const m = estado.equipo[estado.activo];
  if (!m) return;
  if (tipo === "pocion") {
    if (m.hp >= m.hpMax) {
      sonar("error");
      $("#mapa-mensaje").textContent = `${m.nombre} ya está llenito de vida.`;
      return;
    }
    estado.mochila.pocion--;
    m.hp = Math.min(m.hpMax, m.hp + 45);
    $("#mapa-mensaje").textContent = `🧪 ${m.nombre} recuperó 45 PS.`;
    sonar("curar");
  } else if (tipo === "zapato") {
    estado.mochila.zapato--;
    estado.bonusCaptura = 0.2;
    $("#mapa-mensaje").textContent = "👟 Zapato Dorado activado: tu próxima captura tendrá +20% de probabilidad.";
    sonar("objeto");
  } else {
    estado.mochila.caramelo--;
    ganarXP(m, 40);
    $("#mapa-mensaje").textContent = `🍬 ${m.nombre} se comió el caramelo (+40 PX).`;
    sonar("objeto");
  }
  vibrar(20);
  pintarEquipo();
  pintarMochila();
}

function abrirTienda() {
  $("#tienda").classList.add("abierta");
  $("#mapa-mensaje").textContent = "🏪 ¡Bienvenido a la TIENDA! Compra con tus monedas 💰.";
  sonar("menu");
}

function cerrarTienda() {
  $("#tienda").classList.remove("abierta");
}

function cambiarArea(nueva, entrada) {
  estado.guardado[estado.area] = { zonas: estado.zonas, objetos: estado.objetos };
  estado.area = nueva;
  estado.posJugador = { ...entrada };
  const g = estado.guardado[nueva];
  if (g) {
    estado.zonas = g.zonas.filter((z) => !(z.id in estado.equipo));
    estado.objetos = g.objetos;
  } else if (nueva === 2) {
    generarZonas(0, CAMINO, 3, 2);
    generarObjetos(0, CAMINO, 2);
  } else {
    generarZonas();
    generarObjetos();
  }
  cerrarTienda();
  pintarMapa();
  $("#mapa-mensaje").textContent = `🚶 Llegaste a ${NOMBRES_AREA[nueva]}.` + (nueva === 2
    ? " Camina por el sendero… ¡algo se mueve en la oscuridad!"
    : nueva === 3 ? " El GIMNASIO 🏟️ está aquí. Su líder: MIGRA." : " ¡De vuelta a casa!");
  sonar("area");
}

function retarGimnasio() {
  estado.jefatura = true;
  estado.jugador = estado.equipo[estado.activo];
  estado.jugador.venenoTurnos = 0;
  estado.jugador.cooldownEspecial = 0;
  estado.jugador.ataqueMod = 1;
  estado.jugador.defensaMod = 1;
  prepararRival(instancia("incapie", 9));
  estado.pendientes = [instancia("machete", 10)];
  estado.turnoBloqueado = false;
  limpiarLog();
  actualizarUI();
  mostrarPantalla("batalla");
  sonar("jefe");
  log("🏟️ ¡El LÍDER MIGRA despliega su equipo!", "destacado");
  log("¡Es un Incapie de gimnasio (Nv. 9)!");
  pintarMenu();
}

async function finalizarJefatura(ganoJugador) {
  if (ganoJugador) {
    if (estado.pendientes.length) {
      const proximo = estado.pendientes.shift();
      log(`MIGRA: "¡Vamos, ${proximo.nombre}!"`);
    sonar("batalla");
      await sleep(800);
      prepararRival(proximo);
      estado.jugador.venenoTurnos = 0;
      estado.jugador.cooldownEspecial = 0;
      estado.jugador.ataqueMod = 1;
      estado.jugador.defensaMod = 1;
      actualizarUI();
      pintarMenu();
      return;
    }
    sonar("medalla");
    log("🏅 ¡VENCISTE AL LÍDER MIGRA!", "destacado");
    vibrar([100, 60, 100, 60, 300]);
    estado.medallaMigra = true;
    estado.monedas += 200;
    await sleep(1000);
    salirAlMapa("🏅 ¡MEDALLA BIGATA conseguida! Migra te paga 200 💰. ¡Ya eres alguien en PUEBLO MACHACA!");
    return;
  }
  sonar("derrota");
  log(`MIGRA: "Vuelve cuando entrenes más, chama."`);
  await sleep(900);
  curarEquipo();
  salirAlMapa("Migra te mandó a entrenar… ¡las zonas oscuras te esperan!");
}

function quitarZona() {
  estado.zonas = estado.zonas.filter((z) => z !== estado.zonaActiva);
  estado.zonaActiva = null;
}

function pintarEquipo() {
  const cont = $("#equipo");
  cont.innerHTML = "";
  Object.values(estado.equipo).forEach((m) => {
    const el = document.createElement("div");
    el.className = "miembro" + (m.id === estado.activo ? " activo" : "");
    const mini = document.createElement("div");
    mini.className = "sprite-mini";
    const info = document.createElement("div");
    info.innerHTML = `<strong>${m.nombre}</strong><br>Nv. ${m.nivel} · XP ${m.xp}/${xpNecesaria(m)}<div class="mini-hp"><i style="width:${(m.hp / m.hpMax) * 100}%"></i></div>`;
    el.appendChild(mini);
    el.appendChild(info);
    insertarSprite(mini, m.id);
    el.addEventListener("click", () => {
      estado.activo = m.id;
      pintarEquipo();
      if (estado.zonas.length) pintarMapa();
    });
    cont.appendChild(el);
  });
}

function pintarMapa() {
  pintarEquipo();
  pintarMochila();
  const cont = $("#mapa");
  cont.innerHTML = "";
  for (let y = 0; y < MAPA_FILAS; y++) {
    for (let x = 0; x < MAPA_COLS; x++) {
      const c = document.createElement("div");
      c.className = "casilla";
      if (estado.area === 2) {
        c.classList.add(CAMINO.has(x + "," + y) ? "camino" : "roca");
      } else {
        const ed = EDIFICIOS.find((e) => e.area === estado.area && x >= e.x && x < e.x + e.w && y >= e.y && y < e.y + e.h);
        if (ed) {
          c.classList.add("edificio", "edificio-" + ed.tipo);
          if (ed.puerta.x === x && ed.puerta.y === y) c.classList.add("puerta");
        } else if (x < (estado.area === 3 ? PUEBLO2.w : PUEBLO.w) && y < PUEBLO.h) {
          c.classList.add("pueblo");
        }
      }
      c.style.backgroundImage = fondoCasilla(x, y);
      const npc = NPCS.find((n) => n.area === estado.area && n.x === x && n.y === y);
      if (npc) {
        c.classList.add("npc" + (npc.jefe ? " jefe" : ""));
        c.innerHTML = `<img class="pixel-npc" alt="${npc.nombre}" src="${datosPixel("npc:" + npc.nombre, PIX_PERSONA, paletaPersona(npc))}">`;
      }
      const obj = estado.objetos.find((o) => o.x === x && o.y === y);
      if (obj) {
        c.classList.add("objeto");
        const def = PIX_OBJETOS[obj.tipo];
        c.innerHTML = `<img class="pixel-objeto" alt="${OBJETO_NOMBRE[obj.tipo]}" src="${datosPixel("objeto:" + obj.tipo, def.filas, def.paleta)}">`;
      }
      const enZona = estado.zonas.some((z) => z.celdas.some((celda) => celda.x === x && celda.y === y));
      if (enZona) {
        c.classList.add("oscura");
        const variante = (x * 7 + y * 13) % 2;
        c.style.backgroundImage = estado.area === 2
          ? fondoPixel("caminoOscuro" + variante, PIX_TIERRA, PIX_PALETAS.caminoOscuro[variante])
          : fondoPixel("hierbaOscura" + variante, PIX_HIERBA, PIX_PALETAS.hierbaOscura[variante]);
      }
      if (estado.posJugador.x === x && estado.posJugador.y === y) {
        c.classList.add("jugador");
        const s = document.createElement("div");
        s.className = "sprite-jugador";
        c.appendChild(s);
        insertarJugadorPixel(s, estado.activo, estado.dir, [0, 1, 0, 2][estado.paso]);
        const enEd = EDIFICIOS.some((e) => e.area === estado.area && x >= e.x && x < e.x + e.w && y >= e.y && y < e.y + e.h);
        const enPiso = x < (estado.area === 3 ? PUEBLO2.w : PUEBLO.w) && y < PUEBLO.h;
        const varianteCasilla = (x * 7 + y * 13) % 2;
        if (estado.area !== 2 && !enEd && !enPiso) {
          const frente = document.createElement("div");
          frente.className = "hierba-frente";
          frente.style.backgroundImage = fondoPixel("hierbaFrente" + varianteCasilla, varianteCasilla === 0 ? PIX_HIERBA_A : PIX_HIERBA_B, PIX_PALETAS.hierba[varianteCasilla]);
          c.appendChild(frente);
        }
      }
      cont.appendChild(c);
    }
  }
}

function mover(dx, dy) {
  if (!$("#pantalla-mapa").classList.contains("activa") || estado.salvaje || estado.jefatura) return;
  cerrarTienda();
  if (estado.posJugador.x === MAPA_COLS - 1 && dx === 1) {
    if (estado.area === 1) cambiarArea(2, { x: 0, y: 5 });
    else if (estado.area === 2) cambiarArea(3, { x: 0, y: 3 });
    return;
  }
  if (estado.posJugador.x === 0 && dx === -1) {
    if (estado.area === 2) cambiarArea(1, { x: MAPA_COLS - 1, y: Math.min(MAPA_FILAS - 1, Math.max(0, estado.posJugador.y)) });
    else if (estado.area === 3) cambiarArea(2, { x: MAPA_COLS - 1, y: 3 });
    return;
  }
  const nx = Math.min(MAPA_COLS - 1, Math.max(0, estado.posJugador.x + dx));
  const ny = Math.min(MAPA_FILAS - 1, Math.max(0, estado.posJugador.y + dy));
  if (nx === estado.posJugador.x && ny === estado.posJugador.y) return;
  if (estado.area === 2 && !CAMINO.has(nx + "," + ny)) {
    sonar("bloqueo");
    $("#mapa-mensaje").textContent = "🪨 Pared de roca. Sigue el sendero de la mazmorra.";
    return;
  }
  const npc = NPCS.find((n) => n.area === estado.area && n.x === nx && n.y === ny);
  if (npc) {
    if (npc.jefe) {
      if (estado.medallaMigra) {
        sonar("habla");
        $("#mapa-mensaje").textContent = `${npc.cara} MIGRA: "Ya tienes la medalla. ¡Sigue cazando, campeón!"`;
      } else {
        retarGimnasio();
      }
      return;
    }
    const i = (estado.npcLinea[npc.nombre] || 0) % npc.lineas.length;
    estado.npcLinea[npc.nombre] = (estado.npcLinea[npc.nombre] || 0) + 1;
    sonar("habla");
    $("#mapa-mensaje").textContent = `${npc.cara} ${npc.nombre}: "${npc.lineas[i]}"`;
    vibrar(15);
    return;
  }
  const ed = EDIFICIOS.find((e) => e.area === estado.area && nx >= e.x && nx < e.x + e.w && ny >= e.y && ny < e.y + e.h);
  if (ed && !(ed.puerta.x === nx && ed.puerta.y === ny)) {
    sonar("bloqueo");
    $("#mapa-mensaje").textContent = "🚪 Eso es una pared, tío. Usa la puerta.";
    return;
  }
  estado.posJugador = { x: nx, y: ny };
  estado.dir = dy > 0 ? "abajo" : dy < 0 ? "arriba" : dx > 0 ? "der" : "izq";
  estado.paso = (estado.paso + 1) % 4;
  sonar("paso");
  const obj = estado.objetos.find((o) => o.x === nx && o.y === ny);
  if (obj) {
    estado.objetos = estado.objetos.filter((o) => o !== obj);
    estado.mochila[obj.tipo]++;
    $("#mapa-mensaje").textContent = `✨ ¡Encontraste un ${OBJETO_NOMBRE[obj.tipo]} ${OBJETO_ICONO[obj.tipo]}! Va a la mochila.`;
    sonar("objeto");
    vibrar([30, 40, 30]);
    pintarMapa();
    return;
  }
  const zona = estado.zonas.find((z) => z.celdas.some((c) => c.x === nx && c.y === ny));
  if (zona) {
    encontrarSalvaje(zona);
    return;
  }
  const puerta = EDIFICIOS.find((e) => e.puerta.x === nx && e.puerta.y === ny);
  if (puerta) {
    pintarMapa();
    sonar("puerta");
    if (puerta.tipo === "tienda") abrirTienda();
    else if (puerta.tipo === "centro") {
      curarEquipo();
      pintarMochila();
      $("#mapa-mensaje").textContent = "🏥 ¡Centro Pokememe! Tu equipo está curadito gratis. ¡Vuelve cuando quieras!";
    } else {
      $("#mapa-mensaje").textContent = "🏠 Casa de Doña Yema: \"Sube de nivel antes de meterte a las zonas oscuras.\"";
    }
    return;
  }
  pintarMapa();
}

function encontrarSalvaje(zona) {
  estado.salvaje = true;
  estado.jefatura = false;
  estado.zonaActiva = zona;
  estado.jugador = estado.equipo[estado.activo];
  estado.jugador.venenoTurnos = 0;
  estado.jugador.cooldownEspecial = 0;
  estado.jugador.ataqueMod = 1;
  estado.jugador.defensaMod = 1;
  prepararRival(instancia(zona.id, zona.nivel));
  estado.turnoBloqueado = false;
  limpiarLog();
  actualizarUI();
  mostrarPantalla("batalla");
  sonar("batalla");
  log("🌿 ¡La maleza oscura se agita… y SALTA algo!");
  log(`¡Es un ${estado.rival.nombre} salvaje (Nv. ${estado.rival.nivel})!`);
  log("¡Derrótalo para ganar PX, o lánzale el Zapato Poké ⚽ para capturarlo!");
  pintarMenu();
}

function salirAlMapa(mensaje) {
  estado.salvaje = false;
  estado.jefatura = false;
  estado.zonaActiva = null;
  estado.turnoBloqueado = false;
  limpiarAnimaciones();
  mostrarPantalla("mapa");
  pintarMapa();
  $("#mapa-mensaje").textContent = mensaje;
}

function entrarMapa() {
  if (!estado.activo || !estado.equipo[estado.activo]) {
    estado.activo = Object.keys(estado.equipo)[0];
  }
  if (!estado.activo) return;
  estado.area = 1;
  estado.posJugador = { x: 1, y: 3 };
  estado.dir = "abajo";
  estado.paso = 0;
  estado.guardado = {};
  estado.jefatura = false;
  curarEquipo();
  generarZonas();
  generarObjetos();
  mostrarPantalla("mapa");
  cerrarTienda();
  pintarMapa();
  $("#mapa-mensaje").textContent = pokedexCompleta()
    ? "🏆 ¡POKÉDEX COMPLETA! Los 8 pokememes son tuyos (sigue peleando por PX si quieres)."
    : `🏛️ PUEBLO BIGATO (arriba-izquierda): tienda 🏪, centro 🏥 y NPCs. Al este hay ${estado.zonas.length} ZONAS OSCURAS 🌑 y objetos sueltos. ¡A explorar!`;
}

$("#btn-jugar").addEventListener("click", () => {
  sonar("menu");
  pintarSelección("cadena");
  mostrarPantalla("elegir");
});
$("#btn-mapa").addEventListener("click", () => {
  sonar("menu");
  if (Object.keys(estado.equipo).length === 0) {
    pintarSelección("mapa");
    mostrarPantalla("elegir");
  } else {
    entrarMapa();
  }
});
$("#btn-mapa-titulo").addEventListener("click", () => { sonar("menu"); mostrarPantalla("titulo"); });
$("#btn-revancha").addEventListener("click", () => { sonar("menu"); iniciarBatalla(estado.jugador.id); });
$("#btn-cambiar").addEventListener("click", () => {
  sonar("menu");
  pintarSelección("cadena");
  mostrarPantalla("elegir");
});

const DIRECCIONES = { arriba: [0, -1], abajo: [0, 1], izquierda: [-1, 0], derecha: [1, 0] };
document.querySelectorAll(".dpad-btn").forEach((b) => {
  b.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    const d = DIRECCIONES[b.dataset.dir];
    if (d) mover(d[0], d[1]);
  });
});
document.addEventListener("keydown", (e) => {
  if (!$("#pantalla-mapa").classList.contains("activa")) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
  const dir = { arrowup: "arriba", w: "arriba", arrowdown: "abajo", s: "abajo", arrowleft: "izquierda", a: "izquierda", arrowright: "derecha", d: "derecha" }[k];
  if (!dir) return;
  if (e.key.toLowerCase().startsWith("arrow")) e.preventDefault();
  const d = DIRECCIONES[dir];
  mover(d[0], d[1]);
});

document.querySelectorAll("[data-comprar]").forEach((b) => {
  b.addEventListener("click", () => {
    const tipo = b.dataset.comprar;
    if (estado.monedas < PRECIOS[tipo]) {
      sonar("error");
      $("#mapa-mensaje").textContent = "❌ No te alcanza. ¡Gana monedas peleando en las zonas oscuras!";
      return;
    }
    estado.monedas -= PRECIOS[tipo];
    estado.mochila[tipo]++;
    vibrar(25);
    pintarMochila();
    sonar("compra");
    `🛍️ ¡Compraste ${OBJETO_NOMBRE[tipo]}! Te quedan 💰 ${estado.monedas}`;
  });
});
$("#btn-cerrar-tienda").addEventListener("click", cerrarTienda);
document.addEventListener("DOMContentLoaded", pintarSelecciónMini);
pintarSelecciónMini();
activarTactil();

let AUDIO_CTX = null;
function audioCtx() {
  if (!estado.audio) return null;
  try {
    if (!AUDIO_CTX) AUDIO_CTX = new (window.AudioContext || window.webkitAudioContext)();
    if (AUDIO_CTX.state === "suspended") AUDIO_CTX.resume();
    return AUDIO_CTX;
  } catch (e) {
    return null;
  }
}
function tono(freq, dur, tipo = "square", vol = 0.07, cuando = 0, deslizar = null) {
  const actx = audioCtx();
  if (!actx) return;
  try {
    const t0 = actx.currentTime + cuando;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, t0);
    if (deslizar) osc.frequency.exponentialRampToValueAtTime(Math.max(30, deslizar), t0 + dur);
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(actx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  } catch (e) {}
}
function ruido(dur, vol = 0.1, cuando = 0) {
  const actx = audioCtx();
  if (!actx) return;
  try {
    const t0 = actx.currentTime + cuando;
    const tam = Math.max(1, Math.floor(actx.sampleRate * dur));
    const buffer = actx.createBuffer(1, tam, actx.sampleRate);
    const datos = buffer.getChannelData(0);
    for (let i = 0; i < tam; i++) datos[i] = (Math.random() * 2 - 1) * (1 - i / tam);
    const src = actx.createBufferSource();
    const g = actx.createGain();
    g.gain.value = vol;
    src.buffer = buffer;
    src.connect(g);
    g.connect(actx.destination);
    src.start(t0);
  } catch (e) {}
}
function sonar(efecto) {
  if (!estado.audio) return;
  switch (efecto) {
    case "paso": tono(170 + Math.random() * 50, 0.045, "square", 0.02); break;
    case "menu": tono(660, 0.06, "square", 0.05); tono(880, 0.06, "square", 0.04, 0.05); break;
    case "habla": for (let i = 0; i < 3; i++) tono(420 + Math.random() * 260, 0.05, "square", 0.04, i * 0.07); break;
    case "puerta": tono(320, 0.12, "triangle", 0.07, 0, 140); ruido(0.08, 0.04); break;
    case "objeto": tono(880, 0.07, "square", 0.05); tono(1320, 0.1, "square", 0.05, 0.07); break;
    case "compra": tono(988, 0.07, "square", 0.06); tono(1319, 0.12, "square", 0.06, 0.07); break;
    case "monedas": tono(1047, 0.06, "square", 0.05); tono(1568, 0.1, "square", 0.05, 0.06); break;
    case "golpe": ruido(0.12, 0.11); tono(160, 0.1, "sawtooth", 0.07, 0, 70); break;
    case "critico": ruido(0.18, 0.15); tono(220, 0.16, "sawtooth", 0.09, 0, 50); tono(110, 0.2, "square", 0.07, 0.05); break;
    case "fallo": tono(300, 0.12, "triangle", 0.05, 0, 180); break;
    case "inmune": tono(200, 0.09, "triangle", 0.05); tono(200, 0.09, "triangle", 0.04, 0.12); break;
    case "curar": [523, 659, 784, 1047].forEach((f, i) => tono(f, 0.09, "triangle", 0.06, i * 0.07)); break;
    case "veneno": tono(220, 0.25, "sawtooth", 0.06, 0, 90); break;
    case "lanzamiento": tono(400, 0.18, "sine", 0.07, 0, 900); break;
    case "captura": [784, 659, 784, 659].forEach((f, i) => tono(f, 0.1, "square", 0.05, i * 0.14)); break;
    case "capturaOk": [523, 659, 784, 1047, 1319].forEach((f, i) => tono(f, 0.12, "square", 0.06, i * 0.1)); break;
    case "victoria": [523, 523, 523, 659, 784, 1047].forEach((f, i) => tono(f, 0.11, "square", 0.06, i * 0.11)); break;
    case "derrota": [392, 330, 262, 196].forEach((f, i) => tono(f, 0.18, "triangle", 0.07, i * 0.16)); break;
    case "nivel": [659, 784, 988, 1319].forEach((f, i) => tono(f, 0.09, "square", 0.06, i * 0.08)); break;
    case "jefe": [196, 196, 262, 330, 392, 523].forEach((f, i) => tono(f, 0.12, "sawtooth", 0.07, i * 0.12)); break;
    case "medalla": [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tono(f, 0.12, "square", 0.06, i * 0.12)); break;
    case "area": tono(400, 0.2, "sine", 0.06, 0, 800); tono(800, 0.2, "sine", 0.04, 0.1, 400); break;
    case "bloqueo": tono(120, 0.1, "sawtooth", 0.07); ruido(0.06, 0.05); break;
    case "error": tono(180, 0.15, "square", 0.06); tono(140, 0.18, "square", 0.06, 0.15); break;
    case "batalla": [262, 330, 392, 523].forEach((f, i) => tono(f, 0.08, "square", 0.06, i * 0.08)); break;
  }
}
function alternarAudio() {
  estado.audio = !estado.audio;
  try { localStorage.setItem("pokememes-audio", estado.audio ? "on" : "off"); } catch (e) {}
  pintarBotonesAudio();
  if (estado.audio) sonar("menu");
}
function pintarBotonesAudio() {
  document.querySelectorAll(".btn-audio").forEach((b) => {
    b.textContent = estado.audio ? "🔊 SONIDO ON" : "🔇 SONIDO OFF";
  });
}
estado.audio = true;
try { if (localStorage.getItem("pokememes-audio") === "off") estado.audio = false; } catch (e) {}
document.querySelectorAll(".btn-audio").forEach((b) => b.addEventListener("click", alternarAudio));
pintarBotonesAudio();
