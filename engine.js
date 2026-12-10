// Motor de La Colcha del Pueblo: reglas, generador y curva de dificultad, sin DOM (se prueba con node test.js).
// Ficha: { x, y, z (capa), t (tipo), down (boca abajo), lock (candado), stitch (hilvanada), pile (montón o -1), gone }
// Coordenadas en medias fichas: cada ficha mide 2×2. A tapa a B si está en una capa más alta y sus rectángulos se solapan.
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a;
  t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296 } }

const KEY = 99; // tipo especial: la llave que abre los candados
const SYMBOLS = 12; // dibujos que hay en game.js (SYM): cada nivel usa unos cuantos, distintos de un nivel a otro
const coverLists = tiles => tiles.map(b => tiles.reduce((a, t, j) => (t.z > b.z && Math.abs(t.x - b.x) < 2 && Math.abs(t.y - b.y) < 2 && a.push(j), a), []));
const covered = (st, i) => st.cov[i].some(j => !st.tiles[j].gone);
const lockedNow = (st, i) => st.tiles[i].lock && !st.unlocked;
const canTap = (st, i) => !!st.tiles[i] && !st.tiles[i].gone && !covered(st, i) && !lockedNow(st, i);
// las fichas boca abajo enseñan su dibujo en cuanto nada las tapa
const faceUp = (st, i) => !st.tiles[i].down || !covered(st, i);
const won = st => st.tiles.every(t => t.gone) && !st.tray.length;
const clone = st => ({ ...st, tiles: st.tiles.map(t => ({ ...t })), tray: st.tray.slice() });

// Tocar una ficha. Hilvanada: el primer toque solo quita el hilván. Si no, va al costurero junto a las de su tipo,
// tres iguales desaparecen y, si eran llaves, se abren los candados. full = costurero lleno (se pierde).
function tap(st, i) {
  if (!canTap(st, i)) return null;
  const t = st.tiles[i];
  if (t.stitch) { t.stitch = false; return { unstitch: true } }
  t.gone = true; st.taps++;
  let at = st.tray.length; for (let k = st.tray.length - 1; k >= 0; k--) if (st.tiles[st.tray[k]].t === t.t) { at = k + 1; break }
  st.tray.splice(at, 0, i);
  const slots = st.tray.slice(), cleared = st.tray.filter(j => st.tiles[j].t === t.t).length === 3;
  let unlock = false;
  if (cleared) { st.tray = st.tray.filter(j => st.tiles[j].t !== t.t); if (t.t === KEY && !st.unlocked) st.unlocked = unlock = true }
  st.maxFill = Math.max(st.maxFill, st.tray.length);
  return { at, slots, cleared, unlock, full: st.tray.length >= st.cap, win: won(st) };
}

// Posiciones: capas cada vez más pequeñas, simétricas y apiñadas hacia el centro; las impares, desplazadas media ficha.
function layout(main, layers, pileN, pileSize, r) {
  const a = main / layers * 1.8, C = Math.max(3, Math.min(7, Math.round(Math.sqrt(a * .85)))), R = Math.max(3, Math.min(9, Math.ceil(a / C)));
  const W = Array.from({ length: layers }, (_, z) => 1 + (layers - 1 - z) * .3), sw = W.reduce((s, x) => s + x), tiles = [], spare = [];
  let carry = 0;
  for (let z = 0; z < layers; z++) {
    const o = z % 2, cols = C - o, rows = R - o, want = Math.round(main * W[z] / sw) + carry, cells = [];
    for (let c = 0; c < Math.ceil(cols / 2); c++) for (let k = 0; k < rows; k++) cells.push({ c, k, d: Math.hypot(c - (cols - 1) / 2, (k - (rows - 1) / 2) * .8) + r() * 1.6 });
    cells.sort((p, q) => p.d - q.d);
    let got = 0;
    for (const { c, k } of cells) { const add = cols - 1 - c === c ? [c] : [c, cols - 1 - c], fits = got + add.length <= want;
      for (const cc of add) (fits ? tiles : spare).push({ x: 2 * cc + o, y: 2 * k + o, z, pile: -1 });
      if (fits) got += add.length }
    carry = want - got;
  }
  while (tiles.length < main && spare.length) tiles.push(spare.shift());
  tiles.length = Math.min(tiles.length, main); // el redondeo por capas puede pasarse en una ficha
  // montones: columnas apiladas debajo del tablero; solo se puede coger la de arriba
  for (let p = 0; p < pileN; p++) for (let z = 0; z < pileSize; z++) tiles.push({ x: p ? 2 * C - 2 : 0, y: 2 * R + 1, z, pile: p });
  return tiles.map(t => ({ ...t, t: 0, down: false, lock: false, stitch: false, gone: false }));
}

// Partida simulada que reparte los tipos: en cada paso se coge una ficha libre al azar; su tipo continúa uno que ya
// espera en el costurero o abre uno nuevo, sin pasar nunca de `peak` fichas esperando. Ese orden es la solución.
function assign(st, p, r) {
  const n = st.tiles.length, sol = [], groups = [], closed = [], order = [...Array(p.types).keys()].sort(() => r() - .5);
  let fill = 0, next = 0, peak = 0;
  for (let k = 0; k < n; k++) {
    const free = st.tiles.map((_, i) => i).filter(i => !st.tiles[i].gone && !covered(st, i)), i = free[Math.floor(r() * free.length)];
    const need = groups.reduce((s, g) => s + 3 - g.ids.length, 0), has2 = groups.some(g => g.ids.length === 2);
    const canOpen = groups.length < p.types && n - k - 1 >= need + 2 && fill + 1 <= p.peak && (fill + 1 < p.peak || has2);
    let g;
    if (!groups.length || (canOpen && r() < p.mix)) {
      while (groups.some(x => x.t === order[next % p.types])) next++;
      g = { t: order[next++ % p.types], ids: [] }; groups.push(g);
    } else { const ok = fill + 1 <= p.peak ? groups : groups.filter(x => x.ids.length === 2); g = ok[Math.floor(r() * ok.length)] }
    g.ids.push(i); st.tiles[i].t = g.t; st.tiles[i].gone = true; sol.push(i);
    if (g.ids.length === 3) { groups.splice(groups.indexOf(g), 1); closed.push({ ...g, at: k }); fill -= 2 } else fill++;
    peak = Math.max(peak, fill);
  }
  st.tiles.forEach(t => t.gone = false);
  return { sol, closed, peak };
}

// reproduce la solución con tap() (la misma función que usa la interfaz): la prueba de que el nivel se puede ganar
function replay(st0, sol) {
  const s = clone(st0);
  for (const i of sol) { let res; do { res = tap(s, i); if (!res || (res.full && !res.win)) return false } while (!s.tiles[i].gone) }
  return won(s);
}

function generate(p, seed) {
  for (let tries = 0; tries < 30; tries++) {
    const r = rng(seed * 31 + tries * 7919), n = p.groups * 3, pileSize = p.piles ? p.pileSize : 0;
    const tiles = layout(n - p.piles * pileSize, p.layers, p.piles, pileSize, r);
    const st = { tiles, cov: coverLists(tiles), tray: [], cap: p.cap, unlocked: true, taps: 0, maxFill: 0 };
    const { sol, closed, peak } = assign(st, p, r);
    // qué dibujos salen: con su propio azar, para no mover el tablero ni la solución
    const rs = rng(seed * 13 + tries), pick = [...Array(SYMBOLS).keys()].sort(() => rs() - .5); st.tiles.forEach(t => t.t = pick[t.t]);
    if (p.locks) { // la llave es un trío que la solución cierra pronto; los candados, fichas que coge después
      const key = closed[0]; key.ids.forEach(i => st.tiles[i].t = KEY);
      // primero fichas libres desde el principio, para que el candado se vea y estorbe antes de tener las llaves
      sol.slice(key.at + 1).filter(i => st.tiles[i].t !== KEY).map(i => [i, (covered(st, i) ? 1 : 0) + r()]).sort((a, b) => a[1] - b[1])
        .slice(0, p.locks).forEach(([i]) => st.tiles[i].lock = true);
      st.unlocked = false;
    }
    st.tiles.forEach((t, i) => { t.down = r() < p.down && covered(st, i); t.stitch = r() < p.stitch });
    if (replay(st, sol)) { st.solution = sol; st.peak = peak; return st }
  }
  throw new Error('sin nivel ganable');
}

// Curva de dificultad: el mundo decide qué reglas hay; el modo desplaza la dificultad y fija ayudas y márgenes.
const WORLD_LEN = 30;
const MECH_AT = { layers: 1, types: 2, down: 3, piles: 4, locks: 5, small: 6, stitch: 7, timer: 8, all: 9 };
const MODE_TUNE = { facil: { off: 0, undos: 5, peak: 3, mix: .2, sec: 2.6 }, medio: { off: 20, undos: 3, peak: 4, mix: .4, sec: 2 }, dificil: { off: 45, undos: 1, peak: 6, mix: .65, sec: 1.6 } };
function levelSpec(l, mode = 'facil') {
  const M = MODE_TUNE[mode] || MODE_TUNE.facil, w = Math.floor((l - 1) / WORLD_LEN), boss = (l - 1) % WORLD_LEN === WORLD_LEN - 1, d = l + M.off;
  const has = m => w >= MECH_AT[m];
  // cada regla sale siempre en su mundo y desde «todo junto»; en los mundos de en medio, uno de cada tres niveles
  const on = m => has(m) && (w === MECH_AT[m] || w >= MECH_AT.all || boss || (l * 7 + MECH_AT[m]) % 3 === 0);
  const groups = Math.min(boss ? 30 : 26, 6 + Math.floor(d / 16) + (boss ? 3 : 0)), cap = on('small') && (w === MECH_AT.small || boss || l % 3 === 0) ? 6 : 7; // el costurero pequeño, uno de cada tres niveles después de su mundo
  return { groups, cap, layers: Math.min(5, (has('layers') ? 3 + Math.floor(d / 150) : 2) + (boss && has('layers') ? 1 : 0)),
    types: Math.min(11, groups, (has('types') ? 7 : 5) + Math.floor(d / 100)), peak: Math.min(cap - 1, M.peak) - (cap < 7 && M.off ? 1 : 0), mix: M.mix,
    down: on('down') ? .3 + .3 * Math.min(1, d / 300) : 0, piles: on('piles') ? 2 : 0, pileSize: 3 + Math.min(3, Math.floor(d / 90)),
    locks: on('locks') ? 3 + Math.min(4, Math.floor(d / 90)) : 0, stitch: on('stitch') ? .15 + .1 * Math.min(1, d / 300) : 0,
    timer: on('timer'), undos: Math.max(0, M.undos - Math.floor(w / 4)), sec: M.sec, world: w, boss };
}
function makeLevel(l, mode, seed) {
  const p = levelSpec(l, mode), st = generate(p, seed), taps = st.tiles.length + st.tiles.filter(t => t.stitch).length;
  st.spec = p; st.seconds = p.timer ? Math.ceil(taps * p.sec) + 15 : 0;
  return st;
}
if (typeof module !== 'undefined') module.exports = { rng, KEY, SYMBOLS, covered, canTap, faceUp, tap, won, clone, replay, layout, generate, levelSpec, makeLevel, WORLD_LEN, MECH_AT, MODE_TUNE };
