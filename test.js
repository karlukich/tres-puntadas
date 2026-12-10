// node test.js: cada nivel muestreado se gana jugando su solución con tap() (la función de la interfaz), cada mundo
// trae su regla de verdad, y la generación es rápida.
const E = require('./engine.js');
let fails = 0, worst = 0, worstAt = '', count = 0;
const chk = (c, m) => { if (!c) { fails++; console.log('FALLO', m) } };
const bosses = Array.from({ length: 10 }, (_, w) => (w + 1) * 30);
const sample = [...Array.from({ length: 10 }, (_, w) => [w * 30 + 1, w * 30 + 15]).flat(), ...bosses, 301, 330, 350, 450, 999, 2000];
function check(l, mode, seed, tag) {
  const t = Date.now(), st = E.makeLevel(l, mode, seed), ms = Date.now() - t; count++;
  if (ms > worst) { worst = ms; worstAt = tag }
  chk(st.tiles.length % 3 === 0, 'múltiplo de 3 ' + tag);
  chk(E.replay(st, st.solution), 'bot no gana ' + tag);
  chk(st.solution.length === st.tiles.length && new Set(st.solution).size === st.tiles.length, 'solución completa ' + tag);
  chk(st.spec.boss === ((l - 1) % 30 === 29), 'jefe ' + tag);
  return st;
}
for (const mode of ['facil', 'medio', 'dificil']) for (const l of sample) check(l, mode, l * 7919, `${mode} nivel ${l}`);
for (let k = 0; k < 30; k++) check(140, 'medio', 20260101 + k * 37, 'diario ' + k); // el diario usa la fecha como semilla
for (const m of ['facil', 'medio', 'dificil']) for (const l of [...bosses, 330, 2010]) chk(E.levelSpec(l, m).groups > E.levelSpec(l - 1, m).groups, `el jefe es más grande ${m} ${l}`);

// coberturas: una ficha tapada no se puede tocar; al quitar lo de encima, sí
{ const s = E.makeLevel(1, 'facil', 7919), i = s.tiles.findIndex((_, i) => E.covered(s, i));
  chk(i >= 0 && !E.canTap(s, i) && !E.tap(s, i), 'tapada no se toca');
  s.cov[i].forEach(j => s.tiles[j].gone = true); chk(E.canTap(s, i), 'destapada se toca') }
// perder: costurero lleno con fichas sin trío
{ const s = E.makeLevel(1, 'facil', 7919); s.cov = s.cov.map(() => []); const seen = {}; let res = null;
  for (let i = 0; i < s.tiles.length && !(res && res.full); i++) { const t = s.tiles[i].t; if ((seen[t] = (seen[t] || 0) + 1) > 2) continue; res = E.tap(s, i) }
  chk(res && res.full && s.tray.length === 7, 'costurero lleno') }
// tres iguales desaparecen
{ const s = E.makeLevel(1, 'facil', 7919); s.cov = s.cov.map(() => []); const t = s.tiles[0].t, same = s.tiles.map((x, i) => i).filter(i => s.tiles[i].t === t).slice(0, 3);
  const r = same.map(i => E.tap(s, i)); chk(r[2].cleared && !s.tray.length, 'trío desaparece') }

// una regla nueva por mundo
const lv = (l, m = 'facil') => E.makeLevel(l, m, l * 7919), W = w => w * 30 + 1;
chk(lv(1).spec.layers === 2 && lv(1).cap === 7, 'mundo 1: dos capas, costurero de 7');
chk(lv(W(1)).spec.layers > 2 && Math.max(...lv(W(1)).tiles.map(t => t.z)) >= 2, 'mundo 2: más capas');
chk(new Set(lv(W(2)).tiles.map(t => t.t)).size > new Set(lv(W(1)).tiles.map(t => t.t)).size, 'mundo 3: más tipos');
{ const s = lv(W(3)), i = s.tiles.findIndex(t => t.down); chk(i >= 0 && !E.faceUp(s, i), 'mundo 4: boca abajo');
  if (i >= 0) { s.cov[i].forEach(j => s.tiles[j].gone = true); chk(E.faceUp(s, i), 'mundo 4: se da la vuelta') } }
{ const s = lv(W(4)), pile = s.tiles.map((t, i) => i).filter(i => s.tiles[i].pile === 0);
  chk(pile.length >= 3 && pile.filter(i => E.canTap(s, i)).length === 1 && E.canTap(s, pile[pile.length - 1]), 'mundo 5: montón, solo la de arriba') }
{ const s = E.clone(lv(W(5))); let unlocks = 0, okLocks = true;
  chk(s.tiles.some((t, j) => t.lock && !E.covered(s, j)) && s.tiles.filter(t => t.t === E.KEY).length === 3, 'mundo 6: candado a la vista y tres llaves');
  for (const i of s.solution) { if (!s.unlocked && s.tiles.some((t, j) => t.lock && !E.covered(s, j) && E.canTap(s, j))) okLocks = false;
    let r; do { r = E.tap(s, i); if (r && r.unlock) unlocks++ } while (r && !s.tiles[i].gone) }
  chk(okLocks && unlocks === 1 && E.won(s), 'mundo 6: candado cerrado hasta el trío de llaves') }
chk(lv(W(6)).cap === 6 && lv(W(5)).cap === 7, 'mundo 7: costurero de 6');
{ const s = lv(W(7)), i = s.tiles.findIndex((t, i) => t.stitch && E.canTap(s, i));
  chk(i >= 0 && E.tap(s, i).unstitch && !s.tiles[i].gone && E.tap(s, i).slots, 'mundo 8: hilvanada, dos toques') }
chk(lv(W(8)).seconds > 0 && !lv(W(7)).seconds, 'mundo 9: reloj');
{ const s = lv(W(9) + 2); chk(s.cap === 6 && s.seconds && s.spec.piles && s.tiles.some(t => t.down) && s.tiles.some(t => t.lock) && s.tiles.some(t => t.stitch), 'mundo 10: todo junto') }
{ const s = lv(2000); chk(s.tiles.length <= 96, 'sin fin acotado') }
// los dibujos cambian de un nivel a otro: en el mundo 1 salen todos y dos niveles seguidos no traen el mismo juego
{ const set = l => [...new Set(lv(l).tiles.map(t => t.t))].sort().join(), sets = Array.from({ length: 30 }, (_, k) => set(k + 1));
  chk(new Set(Array.from({ length: 30 }, (_, k) => lv(k + 1).tiles.map(t => t.t)).flat()).size === E.SYMBOLS, 'todos los dibujos salen en el mundo 1');
  chk(sets.every((x, k) => !k || x !== sets[k - 1]), 'dibujos distintos en niveles seguidos') }

// bot ingenuo, como una jugadora que no conoce la solución: solo ve las fichas boca arriba y prefiere completar tríos.
// No tiene que ganar siempre (para eso está deshacer): mide cuánto cuesta cada mundo.
function naive(st) {
  const s = E.clone(st);
  for (let guard = 0; guard < 400; guard++) {
    const free = s.tiles.map((_, i) => i).filter(i => E.canTap(s, i)); if (!free.length) return false;
    const inTray = t => s.tray.filter(j => s.tiles[j].t === t).length, seen = i => E.faceUp(s, i) ? s.tiles[i].t : -1;
    const freeSame = t => free.filter(j => seen(j) === t).length, score = i => seen(i) < 0 ? -1 : inTray(seen(i)) * 10 + freeSame(seen(i));
    const i = free.reduce((a, b) => score(b) > score(a) ? b : a), r = E.tap(s, i);
    if (r.win) return true; if (r.full) return false;
  }
  return false;
}
const rates = {};
for (const m of ['facil', 'medio', 'dificil']) rates[m] = Array.from({ length: 10 }, (_, w) => { let ok = 0; for (let k = 0; k < 20; k++) { const l = w * 30 + 1 + k; ok += naive(E.makeLevel(l, m, l * 7919)) } return Math.round(ok * 5) });
console.log('bot ingenuo (% ganadas sin deshacer, mundos 1-10):'); for (const m in rates) console.log('  ' + m.padEnd(8) + rates[m].join(' '));
for (let w = 0; w < 10; w++) { const p = E.levelSpec(W(w)); console.log(`mundo ${w + 1}: ${p.groups * 3} fichas, ${p.layers} capas, ${p.types} tipos, costurero ${p.cap}`,
  p.down ? 'boca abajo' : '', p.piles ? 'montones' : '', p.locks ? 'candados' : '', p.stitch ? 'hilvanes' : '', p.timer ? 'reloj' : '') }
console.log(`${count} niveles ganados por el bot · fallos: ${fails} · generación más lenta: ${worst}ms (${worstAt})`);
process.exit(fails ? 1 : 0);
