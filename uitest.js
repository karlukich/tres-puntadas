// node uitest.js: el juego completo (armazón + juego) en el simulador de página: ganar por todos los mundos tocando
// fichas, perder con el costurero lleno y por tiempo, deshacer, reto diario, medallas y claves solo trio.*
const load = require('../_base/harness.js');
let fails = 0; const chk = (c, m) => { if (!c) { fails++; console.log('FALLO', m) } };
const H = load(__dirname, load.preset('trio'));
const tap = i => H.$('board').firstChild.dispatch('pointerup', { target: { closest: () => ({ dataset: { i } }) } });
const st = () => H.GAME.dbg();
// juega la solución guardada tocando como la jugadora (dos toques en las hilvanadas)
function playSolution() { for (const i of st().solution) for (let k = 0; k < 3 && !st().tiles[i].gone && !H.ended(); k++) tap(i) }
function win(level) { H.play(level); playSolution(); return H.ended() && H.endTitle() }
for (const l of [1, 31, 61, 91, 121, 151, 181, 211, 241, 271, 300, 301, 350]) { const t = win(l); chk(t && !/lleno|tiempo|Casi/.test(t), `ganar nivel ${l}: ${t}`) }
chk(JSON.parse(H.store['trio.p.Ana.max']) === 351, 'max avanza');
chk(Object.keys(JSON.parse(H.store['trio.p.Ana.stars'])).length === 13, 'estrellas guardadas');

// tocar una ficha tapada no hace nada
H.play(2); { const s = st(), i = s.tiles.findIndex((_, i) => H.eval(`covered(GAME.dbg(), ${i})`)); tap(i); chk(!s.tiles[i].gone && !s.tray.length, 'tapada no se coge') }
// deshacer: la ficha vuelve al tablero y se gasta uno
H.play(5); { const i = st().solution[0]; tap(i); chk(st().tray.length === 1, 'al costurero'); const before = +H.$('hints').textContent; H.click('bAction');
  chk(+H.$('hints').textContent === before - 1, 'deshacer gasta uno'); chk(!st().tiles[i].gone && !st().tray.length, 'deshacer devuelve la ficha') }
// perder con el costurero lleno: fichas libres de tipos que aún no tienen dos en el costurero
H.play(62); for (let k = 0; k < 40 && !H.ended(); k++) { const s = st(), n = t => s.tray.filter(j => s.tiles[j].t === t).length;
  const free = s.tiles.map((_, i) => i).filter(i => H.eval(`canTap(GAME.dbg(), ${i})`)), i = free.find(i => n(s.tiles[i].t) < 2 && !s.tiles[i].stitch) ?? free[0]; tap(i) }
chk(H.endTitle() === '¡Costurero lleno!', 'perder con el costurero lleno: ' + H.endTitle());
// perder por tiempo (mundo 9)
H.play(245); chk(st().seconds > 0, 'hay reloj'); H.tick(2000); chk(H.endTitle() === '¡Se acabó el tiempo!', 'perder por tiempo: ' + H.endTitle());
// candados: no se cogen hasta juntar las llaves
H.play(155); { let tried = 0;
  for (const i of st().solution) { const s = st(), L = s.tiles.findIndex((t, j) => t.lock && !t.gone && !s.unlocked && !H.eval(`covered(GAME.dbg(), ${j})`));
    if (L >= 0 && !tried) { tap(L); tried++; chk(!s.tiles[L].gone && !H.ended(), 'candado cerrado') }
    for (let k = 0; k < 3 && !st().tiles[i].gone && !H.ended(); k++) tap(i) }
  chk(tried && H.ended() && st().unlocked, 'candados abiertos y nivel ganado') }
// reto diario y medallas
H.play(10, true); playSolution(); chk(JSON.parse(H.store['trio.p.Ana.days']).length === 1, 'racha diaria');
chk(JSON.parse(H.store['trio.p.Ana.medals']).includes('first'), 'medallas');
chk(Object.keys(H.store).every(k => (k.startsWith('trio.') || k === 'juegos.current')), 'solo claves trio.*');
console.log(`fallos: ${fails}`); process.exit(fails ? 1 : 0);
