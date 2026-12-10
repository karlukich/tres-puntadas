// Historia de La Colcha del Pueblo: 10 mundos y un final sin fin. Una sola lista para que nada se desalinee.
// news = la regla nueva del mundo (debe existir en engine.js: MECH_AT), tip = cómo se juega esa regla.
const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const BUTTON = c => `<circle r="11" fill="${c}" stroke="#5a3a2a" stroke-width="1.5"/><circle r="7.5" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>${[[-3, -3], [3, -3], [-3, 3], [3, 3]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#5a3a2a"/>`).join('')}`;
const SPOOL = c => `<rect x="-9" y="-14" width="18" height="5" rx="2" fill="#C8925A"/><rect x="-9" y="9" width="18" height="5" rx="2" fill="#C8925A"/><rect x="-6" y="-9" width="12" height="18" fill="${c}"/><path d="M-6 -4h12M-6 1h12M-6 6h12" stroke="#fff" stroke-opacity=".5"/>`;
const YARN = c => `<circle r="12" fill="${c}"/><path d="M-10 -4 q10 4 19 -4 M-11 3 q11 3 20 -8 M-6 10 q9 -3 15 -14" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" fill="none"/><path d="M10 8 q6 4 4 10" stroke="${c}" stroke-width="2" fill="none"/>`;
const NEEDLE = `<path d="M-14 14 L12 -12" stroke="#ADB5BD" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="10" cy="-10" rx="2.5" ry="1.2" transform="rotate(-45 10 -10)" fill="#fff"/><path d="M10 -10 q8 6 2 16 q-6 10 4 14" stroke="var(--t2)" stroke-width="1.6" fill="none"/>`;
const PATCH = (c, d) => `<rect x="-12" y="-12" width="24" height="24" rx="3" fill="${c}"/><rect x="-9" y="-9" width="18" height="18" rx="2" fill="none" stroke="${d}" stroke-width="1.5" stroke-dasharray="3 2"/>`;
const hills = (a, b) => `<path d="M0 118 Q100 82 200 110 T400 100 V160 H0Z" fill="${a}"/><path d="M0 138 Q120 112 260 134 T400 128 V160 H0Z" fill="${b}"/>`;
const bunting = y => `<path d="M0 ${y} Q200 ${y + 24} 400 ${y}" stroke="#8B5A2B" fill="none"/>` + range(13, i => { const x = 15 + i * 30, yy = y + Math.sin(Math.PI * x / 400) * 12; return `<path d="M${x - 8} ${yy} h16 l-8 13z" fill="${['#FF6B6B', '#FFD43B', '#4C8DFF', '#51CF66'][i % 4]}"/>` });

const WORLD_DATA = [
  { name: 'La Mercería de Retalia', c: '#FF8A65', theme: ['#FFAB91', '#7E57C2', '#FFF3E0'], news: 'lo básico',
    intro: 'En Retalia, el pueblo de los retales, cada invierno se cose una colcha gigante para la Feria de la Nieve. Pero esta mañana un vendaval ha abierto el costurero de la mercería y lo ha desparramado todo. Dedalín, un ratoncito que lleva un dedal por sombrero, te pide ayuda. Toca las fichas que no tengan nada encima: bajan al costurero y, cuando juntas tres iguales, se cosen a la colcha del pueblo y desaparecen. Si el costurero se llena con siete, se pierde.',
    mid: 'La mercera aplaude desde el mostrador: «¡Mis botones vuelven a sus cajitas!». Dedalín cuenta en voz baja, uno, dos, tres… y se le escapa la risa.',
    tip: 'Busca tríos: si el costurero llega a siete fichas, se pierde.',
    outro: 'La mercería ya está en orden, pero el viento se ha llevado muchas cosas más. Por la ventana se ve un rastro de lazos que sube por la cuesta hasta una casa muy vieja.',
    scene: () => hills('var(--t1)', 'color-mix(in srgb, var(--t1) 65%, #6b3b2a)') + range(4, i => `<g transform="translate(${60 + i * 95} ${92 - (i % 2) * 6})"><rect x="-24" y="-20" width="48" height="40" fill="#FFF3E0"/><path d="M-28 -20 h56 l-6 12 h-44z" fill="${['#FF6B6B', '#7E57C2', '#4C8DFF', '#51CF66'][i]}"/><rect x="-14" y="-2" width="28" height="16" fill="#BDE0FE"/></g>`),
    decos: [BUTTON('#FF6B6B'), SPOOL('#7E57C2'), YARN('#FFA94D'), BUTTON('#4C8DFF')],
    landmark: ['La mercería', `<rect x="-20" y="-8" width="40" height="26" fill="#FFF3E0"/><path d="M-24 -8 h48 l-5 10 h-38z" fill="var(--t2)"/><rect x="-12" y="4" width="11" height="10" fill="#BDE0FE"/><rect x="3" y="4" width="8" height="14" fill="#8B5A2B"/><g transform="translate(0 -18) scale(.5)">${BUTTON('#FF6B6B')}</g>`] },
  { name: 'El Desván de la Abuela', c: '#A1887F', theme: ['#D7CCC8', '#8D6E63', '#FFE082'], news: 'más capas',
    intro: 'En el desván de la abuela Remiendo las cosas se amontonan en capas y más capas. Las fichas tapadas se ven más oscuras: primero hay que quitar las de encima.',
    mid: 'La abuela Remiendo, con las gafas en la punta de la nariz, dice: «Este vendaval no es normal. Algo lo ha soplado desde el norte».',
    outro: 'La abuela os regala un mapa bordado. Un camino de hilo rojo lleva hasta el mercadillo de los sábados.',
    tip: 'Quita primero las fichas de encima: las oscuras están tapadas.',
    scene: () => `<path d="M0 160 L0 60 L200 0 L400 60 V160z" fill="color-mix(in srgb, var(--t1) 70%, #5d4037)"/><circle cx="200" cy="55" r="18" fill="var(--t3)" opacity=".8"/>` + range(5, i => `<rect x="${30 + i * 75}" y="${108 - (i % 3) * 14}" width="${44 + (i % 2) * 10}" height="${52 + (i % 3) * 14}" rx="4" fill="var(--t2)" stroke="#4e342e" stroke-width="2"/>`),
    decos: [`<rect x="-14" y="-9" width="28" height="18" rx="3" fill="var(--t2)" stroke="#4e342e" stroke-width="2"/><path d="M-14 -2 h28" stroke="#4e342e" stroke-width="2"/>`, SPOOL('#FF8A65'), `<circle r="9" fill="none" stroke="#ADB5BD" stroke-width="2"/><circle cx="-4" r="3" fill="#ADB5BD"/><circle cx="4" r="3" fill="#ADB5BD"/>`, PATCH('#FFE082', '#8D6E63')],
    landmark: ['El baúl', `<rect x="-20" y="-6" width="40" height="22" rx="3" fill="var(--t2)" stroke="#4e342e" stroke-width="2"/><path d="M-20 -6 q20 -14 40 0" fill="var(--t2)" stroke="#4e342e" stroke-width="2"/><rect x="-3" y="-4" width="6" height="7" fill="#FFD43B"/>`] },
  { name: 'El Mercadillo de las Telas', c: '#26A69A', theme: ['#80CBC4', '#EF5350', '#FFFDE7'], news: 'más tipos de fichas',
    intro: 'En el mercadillo hay de todo: desde ahora cada nivel mezcla más dibujos distintos a la vez, así que cuesta más juntar tres iguales.',
    mid: 'Un vendedor de lanas os cuenta que vio pasar una urraca enorme cargada de cosas brillantes. «Se llevó hasta mis agujas de oro», suspira.',
    outro: 'Siguiendo las plumas negras de la urraca llegáis a la linde de un bosque mullido y silencioso.',
    tip: 'Hay más dibujos distintos a la vez: fíjate bien antes de tocar.',
    scene: () => hills('var(--t1)', 'color-mix(in srgb, var(--t1) 60%, #00695c)') + range(4, i => `<g transform="translate(${55 + i * 98} 96)"><path d="M-34 -22 h68 l-6 14 h-56z" fill="${i % 2 ? 'var(--t2)' : '#fff'}"/>${range(4, k => `<rect x="${-34 + k * 17}" y="-22" width="8.5" height="14" fill="${i % 2 ? '#fff' : 'var(--t2)'}" opacity=".9"/>`)}<rect x="-28" y="-8" width="56" height="20" fill="#C8925A"/></g>`),
    decos: [YARN('#EF5350'), BUTTON('#FFD43B'), SPOOL('#26A69A'), NEEDLE],
    landmark: ['El toldo de rayas', `<path d="M-24 -10 h48 l-5 10 h-38z" fill="var(--t2)"/>${range(4, k => `<rect x="${-24 + k * 12}" y="-10" width="6" height="10" fill="#fff"/>`)}<rect x="-20" y="0" width="40" height="16" fill="#C8925A"/><path d="M-22 -10 v28 M22 -10 v28" stroke="#6b4430" stroke-width="2"/>`] },
  { name: 'El Bosque de Lana', c: '#66BB6A', theme: ['#A5D6A7', '#F8BBD0', '#FFFFFF'], news: 'fichas boca abajo',
    intro: 'En el Bosque de Lana todo está cubierto de pelusa. Algunas fichas tapadas están boca abajo y no se sabe qué son: se dan la vuelta en cuanto ya no tienen nada encima.',
    mid: 'Una oveja muy lanuda bosteza: «La urraca pasó por aquí hace nada. Iba hacia el río, cantando bajito».',
    outro: 'Al otro lado del bosque se oye el agua. El río de Retalia baja lleno de carretes flotando.',
    tip: 'Las fichas boca abajo se dan la vuelta cuando nada las tapa.',
    scene: () => `<path d="M0 128 Q200 108 400 128 V160 H0Z" fill="color-mix(in srgb, var(--t1) 70%, #1b5e20)"/>` + range(7, i => { const x = 30 + i * 58, h = 50 + (i * 29 % 30); return `<rect x="${x - 3}" y="${120 - h / 2}" width="6" height="${h / 2}" fill="#6b4430"/><g fill="${i % 2 ? 'var(--t1)' : 'var(--t2)'}"><circle cx="${x}" cy="${120 - h}" r="18"/><circle cx="${x - 12}" cy="${128 - h}" r="12"/><circle cx="${x + 12}" cy="${128 - h}" r="12"/></g>` }),
    decos: [`<g fill="#fff"><circle cx="-6" r="8"/><circle cx="5" cy="-3" r="9"/><circle cx="10" cy="4" r="7"/></g><circle cx="-12" cy="2" r="4" fill="#333"/>`, YARN('var(--t2)'), `<path d="M0 -12 a6 6 0 0 1 0 12 a6 6 0 0 1 0 -12z" fill="var(--t1)"/><path d="M0 0 v12" stroke="#6b4430" stroke-width="2"/>`, `<rect x="-11" y="-11" width="22" height="22" rx="4" fill="var(--cell)" stroke="var(--t2)" stroke-width="2"/><text y="6" text-anchor="middle" font-size="16" font-weight="800" fill="var(--t2)">?</text>`],
    landmark: ['La oveja dormilona', `<g fill="#fff"><circle cx="-8" r="11"/><circle cx="6" cy="-4" r="12"/><circle cx="12" cy="6" r="9"/><circle cx="-2" cy="8" r="9"/></g><ellipse cx="-18" cy="2" rx="6" ry="5" fill="#333"/><path d="M-21 0 h3 M-16 0 h3" stroke="#fff" stroke-width="1"/><path d="M-8 14 v6 M8 14 v6" stroke="#333" stroke-width="3"/>`] },
  { name: 'El Río de los Carretes', c: '#42A5F5', theme: ['#90CAF9', '#FFB74D', '#E3F2FD'], news: 'montones',
    intro: 'En la orilla del río la corriente ha dejado fichas en montones, abajo del todo. De cada montón solo se puede coger la ficha de arriba.',
    mid: 'Dedalín pesca un carrete con la cola. «¡Mira! Lleva una pluma negra enganchada. Vamos por buen camino».',
    outro: 'El río muere a los pies de una muralla con una puerta llena de candados.',
    tip: 'En los montones de abajo solo se coge la ficha de arriba.',
    scene: () => hills('color-mix(in srgb, var(--t1) 40%, #66BB6A)', 'color-mix(in srgb, var(--t1) 30%, #388E3C)') + `<path d="M0 130 Q100 116 200 132 T400 126 V146 Q300 140 200 150 T0 146z" fill="var(--t1)"/><path d="M130 124 q70 -40 140 0" stroke="#8B5A2B" stroke-width="8" fill="none"/>` + range(3, i => `<g transform="translate(${70 + i * 130} 136) scale(.5)">${SPOOL(['#FF6B6B', '#FFD43B', '#7E57C2'][i])}</g>`),
    decos: [SPOOL('var(--t2)'), `<path d="M-14 0 q7 -8 14 0 t14 0" stroke="var(--t1)" stroke-width="3" fill="none"/>`, `<path d="M-12 4 q12 -14 24 0 q-12 8 -24 0z" fill="#FF8A65"/><circle cx="6" cy="2" r="1.5" fill="#333"/>`, `<path d="M-2 -14 q10 12 0 28 q-4 -14 0 -28z" fill="#333"/>`],
    landmark: ['El puente', `<path d="M-26 10 q26 -30 52 0" stroke="#8B5A2B" stroke-width="7" fill="none"/><path d="M-30 16 q30 -8 60 0" stroke="var(--t1)" stroke-width="5" fill="none"/>`] },
  { name: 'El Castillo de los Candados', c: '#78909C', theme: ['#B0BEC5', '#FFC107', '#ECEFF1'], news: 'candados y llaves',
    intro: 'En el castillo, algunas fichas llevan candado y no se pueden coger aunque estén libres. Junta las tres llaves doradas y se abrirán todos de golpe.',
    mid: 'Un guardia muy anciano se apoya en su lanza: «La urraca entra y sale por la torre del norte. Dicen que allí guarda un tesoro».',
    outro: 'Con el último candado abierto aparece una portezuela que da a un bosque de árboles altísimos.',
    tip: 'Junta tres llaves para abrir todos los candados.',
    scene: () => hills('color-mix(in srgb, var(--t1) 50%, #66BB6A)', 'color-mix(in srgb, var(--t1) 50%, #2E7D32)') + `<g fill="var(--t1)" stroke="#546E7A" stroke-width="2"><rect x="110" y="50" width="180" height="80"/><rect x="90" y="30" width="40" height="100"/><rect x="270" y="30" width="40" height="100"/></g>` + range(9, i => `<rect x="${90 + i * 26}" y="${i % 4 === 0 || i % 4 === 3 ? 20 : 40}" width="12" height="10" fill="var(--t1)"/>`) + `<path d="M180 130 v-34 a20 20 0 0 1 40 0 v34z" fill="#6b4430"/><circle cx="200" cy="112" r="5" fill="var(--t2)"/>`,
    decos: [`<circle cx="-6" r="6" fill="none" stroke="var(--t2)" stroke-width="3"/><path d="M0 0 h14 M10 0 v5 M14 0 v5" stroke="var(--t2)" stroke-width="3"/>`, `<rect x="-8" y="-2" width="16" height="13" rx="3" fill="var(--t2)"/><path d="M-5 -2 v-4 a5 5 0 0 1 10 0 v4" fill="none" stroke="#546E7A" stroke-width="3"/>`, `<path d="M0 -14 v28" stroke="#8B5A2B" stroke-width="2"/><path d="M0 -14 h14 l-4 5 l4 5 h-14z" fill="#EF5350"/>`, BUTTON('var(--t2)')],
    landmark: ['La puerta grande', `<rect x="-22" y="-14" width="44" height="32" fill="var(--t1)" stroke="#546E7A" stroke-width="2"/><path d="M-10 18 v-16 a10 10 0 0 1 20 0 v16z" fill="#6b4430"/><rect x="-5" y="4" width="10" height="8" rx="2" fill="var(--t2)"/>`] },
  { name: 'La Casita del Árbol', c: '#8BC34A', theme: ['#C5E1A5', '#FF7043', '#FFF8E1'], news: 'costurero pequeño',
    intro: 'La casita del árbol es tan pequeña que el costurero solo tiene seis huecos en vez de siete. Piénsalo dos veces antes de tocar. Más adelante, algunos niveles volverán a tener el costurero pequeño.',
    mid: 'Desde la ventana del árbol veis por fin el nido de la urraca: está en lo alto del taller de los sastres, y brilla como un tesoro.',
    outro: 'Bajáis por una escalera de cuerda hasta la puerta del taller de los sastres.',
    tip: 'Ahora el costurero solo tiene seis huecos.',
    scene: () => `<path d="M0 140 Q200 124 400 140 V160 H0Z" fill="color-mix(in srgb, var(--t1) 60%, #33691E)"/><rect x="184" y="60" width="32" height="82" fill="#6b4430"/><g fill="var(--t1)"><circle cx="200" cy="40" r="44"/><circle cx="150" cy="60" r="30"/><circle cx="250" cy="60" r="30"/></g><rect x="176" y="48" width="48" height="30" fill="#FFF8E1" stroke="#6b4430" stroke-width="2"/><path d="M170 50 l30 -18 l30 18z" fill="var(--t2)"/>` + range(4, i => `<path d="M${40 + i * 100} 140 v-20" stroke="#6b4430" stroke-width="3"/><circle cx="${40 + i * 100}" cy="114" r="14" fill="var(--t1)"/>`),
    decos: [`<path d="M-6 -16 v32 M6 -16 v32 M-6 -8 h12 M-6 0 h12 M-6 8 h12" stroke="#8B5A2B" stroke-width="2.2"/>`, `<path d="M0 -10 a10 10 0 0 1 10 10 a10 10 0 0 1 -20 0 a10 10 0 0 1 10 -10z" fill="#E53935"/><path d="M0 -10 q2 -6 6 -6" stroke="#33691E" stroke-width="2" fill="none"/>`, YARN('var(--t2)'), PATCH('var(--t1)', '#33691E')],
    landmark: ['La casita', `<rect x="-14" y="-6" width="28" height="20" fill="#FFF8E1" stroke="#6b4430" stroke-width="2"/><path d="M-18 -6 l18 -14 l18 14z" fill="var(--t2)"/><rect x="-4" y="2" width="8" height="12" fill="#6b4430"/><path d="M-2 14 v8 M2 14 v8" stroke="#6b4430" stroke-width="2"/>`] },
  { name: 'El Taller de los Sastres', c: '#AB47BC', theme: ['#CE93D8', '#FFD54F', '#F3E5F5'], news: 'fichas hilvanadas',
    intro: 'Los sastres lo dejan todo hilvanado. Las fichas con un hilván (puntadas alrededor) necesitan dos toques: el primero quita el hilván y el segundo la recoge.',
    mid: 'El sastre mayor os enseña un trozo de la colcha: «Falta el centro, el más bonito. Lo tiene la urraca en su nido».',
    outro: 'Por fin encontráis a la urraca. No huye: tirita de frío en un nido hecho de botones. Empieza a nevar…',
    tip: 'Las fichas hilvanadas necesitan dos toques.',
    scene: () => `<rect x="0" y="120" width="400" height="40" fill="color-mix(in srgb, var(--t1) 40%, #6b4430)"/>` + range(3, i => `<g transform="translate(${80 + i * 120} 76)"><path d="M-16 -30 q16 -10 32 0 l-4 40 h-24z" fill="${['var(--t1)', 'var(--t2)', '#fff'][i]}"/><path d="M0 10 v34 M-12 44 h24" stroke="#6b4430" stroke-width="3"/><path d="M-12 -24 v30" stroke="#333" stroke-dasharray="3 3"/></g>`),
    decos: [NEEDLE, SPOOL('var(--t2)'), `<path d="M-12 -12 L12 12 M12 -12 L-12 12" stroke="#ADB5BD" stroke-width="3"/><circle cx="-10" cy="10" r="4" fill="none" stroke="var(--t1)" stroke-width="2.5"/><circle cx="10" cy="10" r="4" fill="none" stroke="var(--t1)" stroke-width="2.5"/>`, PATCH('#fff', 'var(--t1)')],
    landmark: ['El maniquí', `<path d="M-12 -20 q12 -8 24 0 l-3 26 h-18z" fill="var(--t1)"/><path d="M-10 -14 h20" stroke="#fff" stroke-dasharray="2 2"/><path d="M0 6 v14 M-8 20 h16" stroke="#6b4430" stroke-width="3"/>`] },
  { name: 'La Estación de la Nieve', c: '#29B6F6', theme: ['#B3E5FC', '#E53935', '#FFFFFF'], news: 'reloj',
    intro: 'Nieva y el tren de la Feria sale muy pronto. Cada nivel tiene una cuenta atrás: termina antes de que llegue a cero.',
    mid: 'La urraca, que se llama Pizca, confiesa por fin: «Solo quería un nido calentito para el invierno. Lo siento mucho». Dedalín le guiña un ojo: «Te coseremos una mantita».',
    outro: 'El tren llega a la plaza justo a tiempo. Solo queda coser la gran colcha.',
    tip: 'Hay cuenta atrás: termina antes de que llegue a cero.',
    scene: () => `<path d="M0 120 Q200 100 400 120 V160 H0Z" fill="#fff"/><rect x="0" y="128" width="400" height="4" fill="#8B5A2B"/><g transform="translate(120 96)"><rect x="0" y="0" width="60" height="30" rx="4" fill="var(--t2)"/><rect x="60" y="-10" width="36" height="40" rx="4" fill="var(--t2)"/><rect x="66" y="-4" width="20" height="14" fill="#fff"/><rect x="10" y="-14" width="10" height="16" fill="#333"/><circle cx="16" cy="32" r="6" fill="#333"/><circle cx="76" cy="32" r="6" fill="#333"/></g>` + range(18, i => `<circle cx="${(i * 71) % 400}" cy="${(i * 37) % 90 + 6}" r="2.5" fill="#fff"/>`),
    decos: [`<path d="M0 -10 V10 M-9 -5 L9 5 M-9 5 L9 -5" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`, `<circle r="10" fill="#fff" stroke="#333" stroke-width="2"/><path d="M0 -6 V0 L4 3" stroke="#333" stroke-width="2" fill="none"/>`, `<circle cy="4" r="8" fill="#fff"/><circle cy="-8" r="6" fill="#fff"/><path d="M-3 -8 h6" stroke="#FF7043" stroke-width="2"/>`, PATCH('var(--t2)', '#fff')],
    landmark: ['El tren', `<rect x="-24" y="-4" width="30" height="16" rx="3" fill="var(--t2)"/><rect x="6" y="-12" width="18" height="24" rx="3" fill="var(--t2)"/><rect x="10" y="-8" width="10" height="7" fill="#fff"/><rect x="-18" y="-12" width="6" height="9" fill="#333"/><circle cx="-14" cy="14" r="4" fill="#333"/><circle cx="14" cy="14" r="4" fill="#333"/>`] },
  { name: 'La Plaza de la Feria', c: '#EC407A', theme: ['#F48FB1', '#FFD54F', '#4FC3F7'], news: 'todo junto',
    intro: 'En la plaza se juntan todas las reglas: capas, fichas boca abajo, montones, candados, hilvanes, costurero pequeño y reloj. ¡La colcha del pueblo os espera!',
    tip: 'Todo junto: mira cuántos huecos tiene el costurero y vigila el reloj.',
    mid: 'Todo el pueblo echa una mano: la abuela Remiendo enhebra agujas, los sastres cortan retales y Pizca devuelve uno a uno los botones que guardaba.',
    outro: 'La gran colcha cubre la plaza mientras la nieve cae suave encima. Pizca estrena su mantita de retales y Dedalín se queda dormido en tu bolsillo. ¡Fin de la historia!',
    scene: () => bunting(24) + `<path d="M0 125 H400 V160 H0z" fill="color-mix(in srgb, var(--t1) 40%, #8d6e63)"/>` + range(6, i => range(3, k => `<rect x="${110 + i * 30}" y="${62 + k * 22}" width="30" height="22" fill="${['var(--t1)', 'var(--t2)', 'var(--t3)', '#fff'][(i + k) % 4]}" stroke="#fff" stroke-dasharray="3 2"/>`)),
    decos: [PATCH('var(--t1)', '#fff'), PATCH('var(--t3)', '#fff'), BUTTON('var(--t2)'), `<circle r="9" fill="var(--t1)"/><path d="M0 9 v12" stroke="#333"/>`],
    landmark: ['La gran colcha', range(3, i => range(3, k => `<rect x="${-18 + i * 12}" y="${-14 + k * 10}" width="12" height="10" fill="${['var(--t1)', 'var(--t2)', 'var(--t3)'][(i + k) % 3]}" stroke="#fff" stroke-width="1" stroke-dasharray="2 1.5"/>`))] },
  { name: 'Retales sin Fin', c: '#7E57C2', theme: ['#B39DDB', '#FF8A65', '#FFF3E0'],
    intro: 'Ya hay colcha para todo el pueblo… pero una colcha siempre puede crecer un poco más. Niveles sin fin con todas las reglas mezcladas.',
    scene: () => range(24, i => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 110 + 6}" r="${1.5 + i % 3}" fill="#fff" opacity=".8"/>`) + `<path d="M0 130 Q200 100 400 130 V160 H0Z" fill="var(--t2)"/>`,
    decos: [BUTTON('#FF6B6B'), BUTTON('#4C8DFF'), SPOOL('#51CF66'), YARN('#FFD43B')], landmark: ['', ''] },
];
const sceneSVG = (w, extra = '') => `<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice">${WORLD_DATA[w].scene()}${extra}</svg>`;
// Dedalín: ratoncito gris con un dedal por sombrero (estructura que usan las animaciones del armazón)
const MASCOT = away => `<g class="gust${away ? ' away' : ''}"><g>` +
  `<circle cx="-13" cy="-4" r="8" fill="#B0A8B9" stroke="#fff" stroke-width="2.5"/><circle cx="-13" cy="-4" r="4.5" fill="#FFB3C6"/><circle cx="13" cy="-4" r="8" fill="#B0A8B9" stroke="#fff" stroke-width="2.5"/><circle cx="13" cy="-4" r="4.5" fill="#FFB3C6"/>` +
  `<ellipse cy="8" rx="15" ry="13" fill="#B0A8B9" stroke="#fff" stroke-width="2.5"/>` +
  `<path d="M-8 -6 v-10 a8 8 0 0 1 16 0 v10z" fill="#CFD8DC" stroke="#78909C" stroke-width="1.5"/><path d="M-9 -6 h18" stroke="#78909C" stroke-width="3" stroke-linecap="round"/>` +
  `<circle cx="-3" cy="-15" r=".9" fill="#78909C"/><circle cx="2" cy="-12" r=".9" fill="#78909C"/><circle cx="-2" cy="-10" r=".9" fill="#78909C"/>` +
  `<circle cx="-5.5" cy="6" r="2.4" fill="#1B1F3B"/><circle cx="5.5" cy="6" r="2.4" fill="#1B1F3B"/><circle cy="12" r="2.2" fill="#FF8FAB"/>` +
  `<path d="M-4 12 h-10 M-4 14 l-9 3 M4 12 h10 M4 14 l9 3" stroke="#6E5470" stroke-width="1"/><path d="M-3 16 q3 3 6 0" stroke="#1B1F3B" stroke-width="1.6" fill="none" stroke-linecap="round"/></g></g>`;
if (typeof module !== 'undefined') module.exports = { WORLD_DATA, sceneSVG, MASCOT };
