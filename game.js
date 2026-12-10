// La Colcha del Pueblo: tablero de fichas, costurero y animaciones. Las reglas están en engine.js; el armazón (shell.js) pone el resto.
const GAME = (() => {
const NS = 'http://www.w3.org/2000/svg';
// dibujos de las fichas (caja 24×24): forma distinta además del color, para no depender solo del color
const SYM = [
  '<circle cx="12" cy="12" r="9"/><circle class="k" cx="12" cy="12" r="6.2"/><g class="h"><circle cx="9.8" cy="9.8" r="1.3"/><circle cx="14.2" cy="9.8" r="1.3"/><circle cx="9.8" cy="14.2" r="1.3"/><circle cx="14.2" cy="14.2" r="1.3"/></g>', // botón
  '<rect x="7.5" y="6" width="9" height="12"/><path class="k" d="M7.5 9.5h9M7.5 12h9M7.5 14.5h9"/><rect class="wd" x="5" y="3" width="14" height="3.5" rx="1.2"/><rect class="wd" x="5" y="17.5" width="14" height="3.5" rx="1.2"/>', // carrete
  '<path d="M6 19 V11 a6 7 0 0 1 12 0 V19z"/><rect class="w" x="4.5" y="18" width="15" height="3.2" rx="1.4"/><g class="h"><circle cx="9.5" cy="10" r=".9"/><circle cx="12.5" cy="8.5" r=".9"/><circle cx="14.5" cy="11.5" r=".9"/><circle cx="10.5" cy="13.5" r=".9"/><circle cx="13.5" cy="15" r=".9"/></g>', // dedal
  '<path class="k b" d="M9.5 13.5 L18.5 2.5 M14.5 13.5 L5.5 2.5"/><circle cx="8" cy="17.5" r="3.6"/><circle cx="16" cy="17.5" r="3.6"/><circle class="w" cx="8" cy="17.5" r="1.4"/><circle class="w" cx="16" cy="17.5" r="1.4"/>', // tijeras
  '<circle cx="12" cy="12" r="8.5"/><path class="k" d="M5 9 q7 3 13 -3 M4.5 13 q8 2 14 -6 M7 18.5 q7 -2 11 -10"/><path class="k" d="M18.5 17.5 q3 2.5 1.5 5"/>', // ovillo
  '<path d="M12 12 L3.5 6 V18z M12 12 L20.5 6 V18z"/><path d="M10.5 13 L8 21 M13.5 13 L16 21" class="k b"/><circle cx="12" cy="12" r="2.6"/>', // lazo
  '<path class="k b" d="M10 12 L19.5 21.5"/><circle cx="8.5" cy="9.5" r="5.2"/><circle class="w n" cx="6.8" cy="7.8" r="1.5"/>', // alfiler
  '<path d="M12 20 C4 14 3 9 6 6.5 C8.5 4.5 11 5.5 12 7.5 C13 5.5 15.5 4.5 18 6.5 C21 9 20 14 12 20z"/><path class="dash" d="M12 17 C6.5 12.8 6 9.6 7.6 8.3 C9.2 7 11 7.8 12 9.6 C13 7.8 14.8 7 16.4 8.3 C18 9.6 17.5 12.8 12 17z"/>', // corazón
  '<path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.5 9.3l6.6-.8z"/>', // estrella
  '<g><circle cx="12" cy="6.5" r="3.6"/><circle cx="17.2" cy="10.3" r="3.6"/><circle cx="15.2" cy="16.5" r="3.6"/><circle cx="8.8" cy="16.5" r="3.6"/><circle cx="6.8" cy="10.3" r="3.6"/></g><circle class="y" cx="12" cy="12" r="3"/>', // flor
  '<path d="M4 20 C4 9 11 4 20 4 C20 13 15 20 4 20z"/><path class="k" d="M4 20 L15 9"/>', // hoja
  '<path d="M8 3 h7 v9.5 l3.2 3.2 a3.6 3.6 0 0 1 -5.1 5.1 l-5.1 -5.1z"/><rect class="w" x="8" y="3" width="7" height="3.2"/>', // calcetín
];
const KEY_SYM = '<circle cx="7.5" cy="12" r="4.8"/><circle class="w" cx="7.5" cy="12" r="1.9"/><path d="M12 10.4 h9 v3.2 h-2 v2.8 h-2.6 v-2.8 h-4.4z"/>';
const BACK = '<rect class="back" x=".32" y=".32" width="1.36" height="1.34" rx=".2"/><path class="backx" d="M.55 .55 L1.45 1.43 M1.45 .55 L.55 1.43"/>';
const LOCK = '<g class="lock" transform="translate(1.38 .32)"><rect x="-.3" y="-.08" width=".6" height=".46" rx=".08"/><path d="M-.18 -.08 v-.12 a.18 .18 0 0 1 .36 0 v.12"/></g>';
const DZ = .14, SLOT = 2.1; // cada capa se dibuja un poco más arriba, para que se note el montón
let st, svgEl, colors = [], hist = [], undos = 0, usedUndo = false, busy = false, run = 0, L = null;

function place() {
  const xs = st.tiles.map(t => t.x), ys = st.tiles.map(t => t.y), bw = Math.max(...xs) + 2, bh = Math.max(...ys) + 2, top = DZ * Math.max(...st.tiles.map(t => t.z));
  const tw = st.cap * SLOT + .4, th = 2.7, W = Math.max(bw, tw) + .4, H = bh + top + 1 + th;
  const box = svgEl.getBoundingClientRect(), A = box.height / box.width || 1.4, vw = Math.max(W, H / A), vh = vw * A;
  svgEl.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
  L = { bx: (vw - bw) / 2, by: top + (vh - th - 1 - bh - top) / 2, tx: (vw - tw) / 2, ty: vh - th };
}
const posOf = i => { const t = st.tiles[i]; return [L.bx + t.x, L.by + t.y - t.z * DZ] };
const slotPos = k => [L.tx + .2 + k * SLOT + .05, L.ty + .35];
const colorOf = t => t === KEY ? '#E8A317' : colors[t % colors.length];
const symbol = t => `<g class="sym" transform="translate(1 1) scale(.068) translate(-12 -12)" style="--c:${colorOf(t)}">${t === KEY ? KEY_SYM : SYM[t]}</g>`;
function tileSVG(i, x, y, cls = '', board = true) {
  const t = st.tiles[i], cov = board && covered(st, i), lock = board && lockedNow(st, i);
  return `<g class="${board ? 'tile' : 'tt'}${cov ? ' cov' : ''}${lock ? ' locked' : ''}${cls}"${board ? ` data-i="${i}"` : ''} transform="translate(${x} ${y})">` +
    `<rect class="side" x=".06" y=".22" width="1.88" height="1.84" rx=".34"/><rect class="face" x=".06" y=".06" width="1.88" height="1.84" rx=".34"/>` +
    (!board || faceUp(st, i) ? symbol(t.t) : BACK) + (board && t.stitch ? '<rect class="stitch" x=".2" y=".2" width="1.6" height="1.56" rx=".24"/>' : '') +
    (lock ? LOCK : '') + (cov ? '<rect class="shade" x=".06" y=".06" width="1.88" height="2" rx=".34"/>' : '') + '</g>';
}
// slots = costurero que se enseña (puede incluir el trío a punto de irse); hide = ficha que aún va volando
function draw(slots = st.tray, hide = -1, vanish = -1) {
  const order = st.tiles.map((_, i) => i).filter(i => !st.tiles[i].gone).sort((a, b) => st.tiles[a].z - st.tiles[b].z || st.tiles[a].y - st.tiles[b].y || st.tiles[a].x - st.tiles[b].x);
  svgEl.innerHTML = order.map(i => tileSVG(i, ...posOf(i))).join('') +
    `<rect class="tray" x="${L.tx}" y="${L.ty}" width="${st.cap * SLOT + .4}" height="2.7" rx=".5"/>` +
    Array.from({ length: st.cap }, (_, k) => `<rect class="slot" x="${slotPos(k)[0]}" y="${slotPos(k)[1]}" width="2" height="2" rx=".34"/>`).join('') +
    slots.map((i, k) => i === hide ? '' : tileSVG(i, ...slotPos(k), st.tiles[i].t === vanish ? ' vanish' : '', false)).join('');
}
function hud() {
  const n = st.tiles.length, left = st.tiles.filter(t => !t.gone).length;
  S.hud({ progress: 1 - left / n, count: String(left), badge: undos, actionOff: !undos || !hist.length || busy,
    meter: `<span aria-label="Fichas en el costurero"><svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="12" rx="3"/><path d="M3 12h18M9 8V5h6v3"/></svg>${st.tray.length}/${st.cap}</span>`,
    low: st.tray.length >= st.cap - 2 });
}
// la ficha vuela del tablero a su hueco del costurero; el estado lógico ya cambió
function fly(i, from, k, then) {
  if (S.reduce) return then();
  const [x1, y1] = slotPos(k), g = document.createElementNS(NS, 'g'), me = run;
  g.innerHTML = tileSVG(i, 0, 0, '', false); svgEl.appendChild(g);
  const t0 = performance.now(), dur = 240;
  const step = now => { if (me !== run) return; const e = Math.min(1, (now - t0) / dur), s = e * e * (3 - 2 * e);
    g.setAttribute('transform', `translate(${from[0] + (x1 - from[0]) * s} ${from[1] + (y1 - from[1]) * s - Math.sin(Math.PI * s) * 1.2})`);
    if (e < 1) return requestAnimationFrame(step); g.remove(); then() };
  requestAnimationFrame(step);
}
function finish(res, type) {
  draw(); hud();
  if (res.unlock) { S.sfx('crack'); S.tip('¡Clic! Las tres llaves han abierto todos los candados.') }
  if (res.win) { const c = st.cap, ok = Math.max(c - 3, st.peak), stars = (st.maxFill <= ok ? 3 : st.maxFill <= ok + 1 ? 2 : 1) - (usedUndo ? 1 : 0);
    return S.end(true, { stars, sub: `Llegaste a tener ${st.maxFill} de ${c} fichas en el costurero` + (usedUndo ? '. Usar deshacer quita una estrella.' : stars < 3 ? `; con ${ok} o menos, tres estrellas.` : '. ¡Muy ordenada!') }) }
  if (res.full) S.end(false, { why: 'full', title: '¡Costurero lleno!', sub: `Solo caben ${st.cap}. Antes de coger una ficha nueva, busca la que completa una pareja que ya está en el costurero.` });
}
function tapTile(i) {
  if (S.done || busy || !st.tiles[i] || st.tiles[i].gone) return;
  if (lockedNow(st, i) && !covered(st, i)) { S.sfx('bump'); S.buzz(30); S.shake(); return S.tip('Este candado se abre al juntar tres llaves doradas.') }
  if (!canTap(st, i)) return S.sfx('soft');
  const before = clone(st), from = posOf(i), res = tap(st, i);
  if (res.unstitch) { S.sfx('crack'); S.buzz(6); S.stat('stitches'); S.tip('Hilván quitado: tócala otra vez para cogerla.'); return draw() }
  hist.push(before); S.stat('tiles'); S.sfx('pick'); S.buzz(8);
  const type = st.tiles[i].t, me = run; busy = true;
  draw(res.slots, i); hud();
  fly(i, from, res.slots.indexOf(i), () => {
    if (me !== run) return;
    if (!res.cleared) { busy = false; return finish(res, type) }
    draw(res.slots, -1, type); S.sfx('clear'); S.stat('trios');
    setTimeout(() => { if (me !== run) return; busy = false; finish(res, type) }, S.reduce ? 0 : 260);
  });
}
function undo() {
  if (!undos || !hist.length || busy) return;
  st = hist.pop(); undos--; usedUndo = true;
  S.sfx('spin'); draw(); hud(); S.tip('La última ficha vuelve a su sitio.');
}

return {
  key: 'trio', title: 'La Colcha del Pueblo', logo: 'La Colcha<br>del Pueblo', tagline: 'Junta tres iguales y cose la colcha del pueblo',
  worldLen: WORLD_LEN, dailyLevel: 140, firstTip: 'Toca una ficha que no tenga nada encima: baja al costurero. Tres iguales se cosen y desaparecen.',
  modeInfo: { facil: '5 deshacer', medio: '3 deshacer', dificil: '1 deshacer' },
  actionLabel: 'Deshacer', actionIcon: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  stats: [{ key: 'tiles', label: 'fichas recogidas' }, { key: 'trios', label: 'tríos cosidos' }, { key: 'stitches', label: 'hilvanes quitados' }],
  medals: [
    { id: 'f1k', name: 'Mil retales', desc: 'Recoge 1.000 fichas', ok: s => s.tiles >= 1000 },
    { id: 'f10k', name: 'Cesto rebosante', desc: 'Recoge 10.000 fichas', ok: s => s.tiles >= 10000 },
    { id: 'c300', name: 'Buena costurera', desc: 'Cose 300 tríos', ok: s => s.trios >= 300 },
    { id: 'c3k', name: 'Maestra del dedal', desc: 'Cose 3.000 tríos', ok: s => s.trios >= 3000 },
  ],
  skins: [
    { id: 'retales', name: 'Retales', colors: ['#E8505B', '#F08A24', '#D4A017', '#3FA34D', '#1C9FB8', '#3F6FD8', '#7E57C2', '#D63384', '#8D5A3B', '#5C7A29', '#C2185B', '#455A64'], need: null },
    { id: 'pastel', name: 'Pastel', colors: ['#EF8A8A', '#F4A86A', '#E0C060', '#7FC58E', '#6FC1CF', '#82A6EA', '#A98BD6', '#E58BBA', '#B98B6E', '#9CB86A', '#D98FA0', '#8FA3B0'], need: { stars: 30 } },
    { id: 'vaquero', name: 'Vaquero', colors: ['#C0392B', '#E67E22', '#C9A227', '#27AE60', '#16A085', '#2C5DA8', '#5B3F9E', '#B03A78', '#7B4B2A', '#4B6B2A', '#1F3A5F', '#5D6D7E'], need: { stars: 100 } },
    { id: 'lana', name: 'Lana', colors: ['#B5543C', '#C7792C', '#B8962E', '#5E8A3A', '#3D8783', '#4D6A99', '#7A5C99', '#A44D6E', '#7A4E2D', '#8A8A3C', '#9E3D3D', '#6B6460'], need: { medal: 'd7' } },
    { id: 'lunares', name: 'Lunares', colors: ['#FF3D6E', '#FF8C1A', '#F2C200', '#22C55E', '#06B6D4', '#3B82F6', '#A855F7', '#EC4899', '#B45309', '#65A30D', '#E11D48', '#64748B'], need: { medal: 'w5' } },
    { id: 'terciopelo', name: 'Terciopelo', colors: ['#B71C1C', '#E65100', '#F9A825', '#1B5E20', '#006064', '#0D47A1', '#4A148C', '#880E4F', '#5D4037', '#33691E', '#AD1457', '#37474F'], need: { medal: 'w10' } },
  ],
  introSprite: c => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="${c}" stroke="#fff" stroke-width="2"/><circle cx="20" cy="20" r="10" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>${[[16, 16], [24, 16], [16, 24], [24, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/>`).join('')}</svg>`,
  build(ctx) {
    run++; st = makeLevel(ctx.level, ctx.mode, ctx.seed); hist = []; usedUndo = false; busy = false;
    undos = ctx.daily ? 3 : st.spec.undos;
    ctx.el.innerHTML = '<svg id="pile" role="img" aria-label="Fichas del costurero"></svg>'; svgEl = ctx.el.firstChild;
    svgEl.addEventListener('pointerup', e => { const g = e.target.closest('.tile'); if (g) tapTile(+g.dataset.i) });
    colors = S.skin().colors; place(); draw(); hud();
    // el costurero pequeño vuelve de vez en cuando después de su mundo: avisar para que no pille por sorpresa
    return { seconds: st.seconds, tip: st.cap < 7 && st.spec.world > MECH_AT.small && (ctx.level - 1) % WORLD_LEN >= 3 && !ctx.daily ? 'Ojo: en este nivel el costurero solo tiene seis huecos.' : '' };
  },
  action: undo, dbg: () => st,
  skin(k) { colors = k.colors; if (st && svgEl && !busy) draw() },
  leave() { run++; busy = false },
};
})();
