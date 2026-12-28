// Motor del juego: estado, calendario, partidos, mercado y economía. No toca la página.
let G = null, PI = new Map(), RO = [], SV = {}, TI = {};
const LI = Object.fromEntries([...LEAGUES, LCPL].map(l => [l.id, l]));
const tierOf = t => t.lcp ? 1 : LI[t.l].tier, lvOf = t => t.lcp ? 77 : LI[t.l].lv;
const rnd = Math.random, ri = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = a => a[Math.floor(rnd() * a.length)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), sum = a => a.reduce((x, y) => x + y, 0), avg = a => a.length ? sum(a) / a.length : 0;
const nrm = () => { let u = 0; for (let i = 0; i < 6; i++) u += rnd(); return (u - 3) * 1.414 };
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i);[a[i], a[j]] = [a[j], a[i]] } return a };
const r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100;

// Afición y cartel crecen cada vez más despacio al acercarse a su techo
const fanUp = (T, k) => { const cap = tierOf(T) === 1 ? 14000 : 800; T.f = r2(Math.max(2, k > 1 ? T.f * (1 + (k - 1) * Math.max(.02, 1 - T.f / cap)) : T.f * k)) };
const addRep = x => { G.mgr.rep = r2(clamp(G.mgr.rep + (x > 0 ? x * clamp((presT(G.my) + 13 - G.mgr.rep) / 9, .05, 1.4) : x), 35, 99)) };
// ---------- Jugadores ----------
const SY = { K: [['Ha', 'Se', 'Ji', 'Ye', 'Do', 'Mir', 'Gu', 'Ra', 'Bo', 'Tae'], ['on', 'ver', 'rim', 'ko', 'len', 'sol', 'win', 'jun', 'ne', 'ro']], C: [['Xi', 'Yu', 'Li', 'Zen', 'Fei', 'Qi', 'Mo', 'Bai', 'Lan', 'Shu'], ['yue', 'ran', 'chen', 'feng', 'xing', 'tao', 'ze', 'wu', 'yan', 'he']], E: [['Kri', 'Ner', 'Vel', 'Zar', 'Lu', 'Tro', 'Mak', 'Osk', 'Fen', 'Dra', 'Pel', 'Rys'], ['xo', 'vik', 'dan', 'zor', 'mir', 'tis', 'ley', 'gar', 'nox', 'bert', 'ko', 'iel']], N: [['Ry', 'Jax', 'Col', 'Bre', 'Sky', 'Tan', 'Wes', 'Dak', 'Fro', 'Ace'], ['ton', 'by', 'der', 'zy', 'man', 'field', 'lo', 'mer', 'ster', 'way']], B: [['Ca', 'Lu', 'Fe', 'Ti', 'Ra', 'Gu', 'Mar', 'Pi', 'Zé', 'Nan'], ['zinho', 'cho', 'tito', 'ruk', 'quito', 'lax', 'nho', 'vez', 'lito', 'do']], P: [['Ki', 'Ta', 'Hi', 'Na', 'Sho', 'Lo', 'Vin', 'Mi', 'Ko', 'An'], ['ro', 'zu', 'ki', 'nh', 'maru', 'ta', 'shi', 'ng', 'ya', 'lo']] };
const WD = 'Ember Quasar Nimbus Vortex Sable Onyx Kestrel Mirage Rune Cinder Glitch Tundra Falcon Husky Pixel Static Drift Maple Cobalt Lynx Echo Raven Zenit Bruma Trueno Puma Niebla Faro Lobo Cuervo Atlas Orca Titán Jade Coral Viento Tango Mango Delta Sierra Kiwi Mocha Ramen Tofu Panda Yeti Bandit Wizard Ninja Rocket Comet Lunar Solar Astral Frost Blaze Shade Spark Storm Quill Moss Pine Reef Dune Flint Haze Ivory'.split(' ');
let used = new Set();
function nick(g) {
  for (let i = 0; i < 40; i++) {
    let s = rnd() < .33 ? pick(WD) : pick(SY[g][0]) + pick(SY[g][1]);
    if (rnd() < .12) s = s.toLowerCase(); if (rnd() < .1) s += ri(1, 99); if (i > 15) s += pick(['x', 'z', 'y', 'o', 'er', 'i']) + (i > 25 ? ri(1, 99) : '');
    if (!used.has(s.toLowerCase())) { used.add(s.toLowerCase()); return s }
  }
  return 'Player' + ri(1000, 99999);
}
const AT = ['Línea', 'Mecánicas', 'Macro', 'Teamfight', 'Constancia', 'Mentalidad'];
const AW = [[.3, .25, .2, .25], [.12, .25, .4, .23], [.28, .3, .2, .22], [.25, .33, .12, .3], [.2, .17, .38, .25]];
const ov = p => { const w = AW[p.r]; return p.o[0] * w[0] + p.o[1] * w[1] + p.o[2] * w[2] + p.o[3] * w[3] };
const salOf = o => 18 * Math.exp((o - 60) / 8.9); // miles de € al año
const lgMul = t => { const l = t && LI[t.l]; return l ? ({ LPL: 1.25, LCS: 1.3, LEC: 1.1 }[l.id] || 1) : 1 };
function mkP(r, o, g, a, t, name) {
  const base = Array.from({ length: 6 }, () => o + nrm() * 3.2);
  const p = { i: G.nid++, n: name || nick(g), r, a, g, t, o: base.map(x => clamp(x, 35, 99)), pt: 0, m: 70, f: 20, fm: 0, s: 0, c: G.year + ri(0, 2), ch: [], st: [0, 0, 0, 0, 0, 0], ls: 0, tr: ri(0, 5), wa: ri(0, 3) };
  p.ct = name ? (CTY[name] || (t >= 0 && !'E'.includes(g) && LCT[TI[t].l] && g === LI[TI[t].l].reg && ['KR', 'CN'].includes(LCT[TI[t].l]) ? LCT[TI[t].l] : '')) : pick((t >= 0 && g === LI[TI[t].l].reg ? LCT[TI[t].l] : RCT[g]).split(' ')); if (name && PAL[name]) p.pal = PAL[name].map(e => [...e]);
  const d = o - ov(p); for (let i = 0; i < 4; i++) p.o[i] = clamp(p.o[i] + d, 30, 99);
  p.o = p.o.map(r1);
  p.pt = Math.round(clamp(ov(p) + Math.max(0, (24 - a)) * (.5 + rnd() * 1.7) + rnd() * 1.5, o, 98));
  p.s = r1(salOf(o) * (.85 + rnd() * .3) * lgMul(TI[t]));
  const sg = name && SIG[name] ? CH.filter(c => c.rs.includes(r) && SIG[name].includes(c.rn)) : [], pool = [...shuf(sg), ...shuf(CH.filter(c => c.rs.includes(r) && !sg.includes(c)))].slice(0, 10); p.ch = pool.map((c, i) => [c.i, clamp(ri(94 - i * 4, 99 - i * 4), 50, 99)]);
  G.P.push(p); PI.set(p.i, p); return p;
}
function idx() { PI = new Map(); RO = G.T.map(() => []); for (const p of G.P) { PI.set(p.i, p); if (p.t >= 0) RO[p.t].push(p) } SV = {} }
const free = () => G.P.filter(p => p.t < 0);
const natReg = t => LI[t.l].reg;
function eff(p, role = p.r) { return ov(p) + p.fm * .6 + (p.m - 65) / 18 - Math.max(0, p.f - 45) / 10 - (role !== p.r ? 14 : 0) + (p.o[4] - 75) / 40 - (p.inj ? 7 : 0) }
function lineup(tid) {
  if (tid === G.my) return G.lu.map((id, r) => { const p = PI.get(id); return p && p.t === tid ? p : null });
  const L = [null, null, null, null, null];
  for (const p of RO[tid]) if (!L[p.r] || ov(p) > ov(L[p.r])) L[p.r] = p;
  return L;
}
function str(tid) {
  if (tid !== G.my && SV[tid]) return SV[tid];
  const L = lineup(tid); let v = avg(L.map((p, r) => p ? eff(p, r) : 45));
  if (tid === G.my) v += vesV() + (G.syn - 50) / 25 + (G.T[G.my].co?.lv || 0) * .4; else SV[tid] = v += .7 + (G.T[tid].co?.lv || 1) * .45;
  return v;
}
const imports = L => L.filter(p => p && p.g !== natReg(TI[G.my])).length;
function lineupOK() { const L = lineup(G.my); if (L.some(p => !p)) return 'Te falta un jugador en alguna posición.'; if (imports(L) > 2) return 'Solo puedes alinear a 2 jugadores de fuera de tu región.'; return '' }
function autoLineup() {
  const R = RO[G.my], n = natReg(TI[G.my]);
  const by = ROLES.map((_, r) => R.slice().sort((a, b) => eff(b, r) - eff(a, r)).slice(0, 4));
  let best = null, bv = -1e9; const rec = (r, L) => {
    if (r === 5) { const k = L.filter(p => p && p.g !== n).length, v = sum(L.map((p, i) => p ? eff(p, i) : 20)) - Math.max(0, k - 2) * 60; if (v > bv) { bv = v; best = L.slice() } return }
    let any = 0; for (const p of by[r]) if (!L.includes(p)) { any = 1; rec(r + 1, [...L, p]) } if (!any) rec(r + 1, [...L, null])
  }; rec(0, []);
  G.lu = best.map(p => p ? p.i : 0);
}
const value = p => { const o = ov(p), y = clamp(p.c - G.year + 1, 0, 4), a = p.a <= 19 ? 1.8 : p.a <= 22 ? 1.5 : p.a <= 25 ? 1.15 : p.a <= 27 ? .8 : .45; return Math.round(salOf(o + Math.max(0, p.pt - o) * .25) * a * (.45 + .55 * y) * (1 + (p.hv || 0))) };

// ---------- Crear mundo ----------
function newWorld(o) {
  G = { v: 1, year: 2027, step: 0, slot: 0, nid: 1, T: [], P: [], L: {}, my: 0, own: 0, mgr: { name: o.name, lg: { [o.la0 || 'es']: 100, ...((o.la1 ?? 'en') && (o.la1 ?? 'en') !== (o.la0 || 'es') ? { [o.la1 ?? 'en']: 45 } : {}) }, rep: 50, tit: [], hist: [], w: 0, l: 0 }, lu: [], syn: 50, plan: 'T', inbox: [], sp: [], of: [], staff: { anal: 0, psy: 0, fis: 0, scout: 0 }, fac: { house: 1, cont: 0, shop: 0, acad: 0, arena: 0 }, cash: 0, loan: 0, fin: [], bal: [], conf: 60, obj: null, tr: { fo: 'eq', it: 1 }, tier: [], job: [], youth: [], INT: [], log: [], news: [], tick: 0, sm: 1, patch: 1, wk: 0, pastW: [], C: {}, champs: [], orig: o.orig ? 1 : 0, soc: { p: [], mood: 60 }, pr: {}, ow: {}, mem: [], eq: 1, dif: o.dif ?? 1, freeCo: FREECO.map(c => ({ n: c.slice(0, -1), lv: +c.slice(-1), rl: 1 })) }; setMode(G.orig);
  used = new Set(); TI = G.T;
  for (const l of LEAGUES) {
    const ids = [];
    l.teams.forEach((s, k) => {
      const [n, t, c1, c2, f, ro, fl = ''] = s.split('|'), ac = fl === 'A'; const id = G.T.length;
      const T = { i: id, n, t, c1, c2, l: l.id, f: +f, ac: ac ? 1 : 0, sty: pick('ESTLP'), pt: PARENT[t] || '', lcp: fl === 'L' ? 1 : 0, gst: fl === 'G' ? 1 : 0, ow: ownerName() }; { const c = (tierOf(T) === 1 || ['SLY', 'GAL', 'KCB'].includes(t) ? COACH[t] || '' : '').match(/^(.*)(\d)$/); T.co = c && !o.orig ? { n: c[1], lv: +c[2], rl: 1 } : { n: nick('E'), lv: clamp(Math.round((lvOf(T) - 58) / 7 + rnd() * 1.4), 1, 4) } } G.T.push(T); ids.push(id);
      const base = lvOf(T) - (T.lcp ? 0 : k * .45) + nrm() * 1.2, rs = ro ? ro.split(',') : [], X = o.orig ? [] : (ROS[n] || '').split(','); if (X[5]) T.co = { n: X[5], lv: T.co.lv, rl: 1 };
      for (let r = 0; r < 5; r++) {
        const m = rs[r] && rs[r].match(/^(.*?)\s?(\d\d)([a-z]?)$/); let nm = m && m[1] !== '?' && !o.orig ? m[1] : null; let xk = 0; if (!nm && X[r] && X[r] !== '?') { nm = X[r].replace(/~k$/, () => (xk = 1, '')); if (used.has(nm.toLowerCase())) nm = null } if (nm) used.add(nm.toLowerCase());
        const ovr = m ? +m[2] : Math.round(base + nrm() * 2), g = xk ? 'K' : nm && !m?.[3] ? l.reg : m && m[3] ? m[3].toUpperCase() : (!m && rnd() < .12 ? pick('KCENBP') : l.reg);
        mkP(r, ovr, g, nm && (AGES[nm] || ageGuess(nm, l)) || (ovr > 84 ? ri(20, 25) : l.tier === 1 ? ri(19, 24) : ri(17, 24)), id, nm).rl = nm ? 1 : 0;
      }
      if (rnd() < .45) mkP(ri(0, 4), Math.round((l.lv - 6) + nrm() * 2), l.reg, ri(17, 21), id);
    });
    G.L[l.id] = { ids, pts: {} };
  }
  G.L.LCP = { ids: G.T.filter(t => t.lcp).map(t => t.i), pts: {} }; if (o.orig) origTeams(); else FREE_REAL.forEach(s => { const [n, r, g, v, a] = s.split('|'); used.add(n.toLowerCase()); mkP(+r, +v, g, +a, -1, n).rl = 1 });
  for (let i = 0; i < 160; i++) mkP(i % 5, Math.round(55 + rnd() * 17), pick('KCEEENBP'), ri(17, 28), -1);
  G.dat = 1; idx(); newPatch(1);
  if (o.mode === 'own') {
    const id = o.over, T = G.T[id]; Object.assign(T, { n: o.team, t: o.tag, c1: o.c1, c2: o.c2, cr: o.cr, im: o.im || null, ac: 0, pt: '', f: { 0: 4, 1: 12, 2: 40 }[o.money], own: 1 });
    G.P = G.P.filter(p => p.t !== id); idx(); const lv = LI[o.league].lv, w = [-5, -4, -3][o.money];
    for (let r = 0; r < 5; r++) { const p = mkP(r, Math.round(lv + w + nrm() * 1.3), LI[o.league].reg, ri(17, 21), id); p.c = G.year + (r % 2) }
    idx(); takeTeam(id, { own: 1, cash: [60, 160, 450][o.money] });
  } else if (o.mode === 'fus') { const T = G.T[o.team]; Object.assign(T, { n: o.name2, t: o.tag, c1: o.c1, c2: o.c2, cr: o.cr, im: o.im || null, own: 1 }); takeTeam(o.team, { own: 1, cash: 900 }); G.eq = .4; mail(`Nace ${T.n}`, 'La fusión está firmada. Tienes el 40 % del club: te llevas esa parte de los beneficios y los socios esperan resultados.') }
  else takeTeam(o.team, {});
  G.cal = 2; initRiv(); initCla(); G.mgr.rep = Math.round(presT(G.my)); startSeason(); if (o.tut) G.tut = 1; G.ini = 1; camRem(); if (o.mode === 'sit') sitGo(o.sit || 'rojos', o); return G;
}
const presT = t => clamp(Math.round(avg(lineup(t).map(p => p ? ov(p) : 50))), 40, 97);
function takeTeam(id, o) {
  if (G.mgr.clubs?.length) RO[G.my]?.forEach(p => hofPut(p)); G.my = id; G.own = o.own || 0; const T = G.T[id], t1 = tierOf(T) === 1; G.lu = []; idx(); autoLineup(); G.syn = 50; G.conf = 60; G.sp = []; G.of = []; G.eq = 1; G.road = null; G.press = null; G.neg = null; G.acad = { b: 0, fo: 'dev' }; G.youth = []; G.loan = 0; G.bal = [];
  G.cash = o.cash ?? Math.round(12 * Math.pow(T.f, .6)); G.T[id].lv7 = null; { G.my = -1; const L = lvlOf(T); G.my = id; T.lv7 = null; const m = G.cash >= 400 ? 1 : 0; G.staff = o.own ? { anal: m, psy: 0, fis: 0, scout: m } : L.staff; G.fac = o.own ? { house: G.cash >= 400 ? 2 : G.cash >= 150 ? 1 : 0, cont: m, shop: m, acad: 0, arena: 0 } : L.fac }
  G.cam = null; G.gp = G.pm = G.cps = G.gps = G.prac = null; G.ves = null; G.neg = G.iv = G.deb = G.ape = G.bt = G.clq = G.salQ = null; G.cw = {}; G.pastW = []; G.lastM = null; G.cald = []; if (G.rec) G.rec.c = {}; initVes(); clubLog(o.how); G.mgr.ct = o.own ? null : o.ct || ctDef(id); genOffers(3, 1); setObj(); budIni();
  mail(o.own ? `Nace ${T.n}` : `Bienvenido a ${T.n}`, o.own ? `Tienes ${eur(G.cash)}, cinco chavales con ganas y una plaza en ${LI[T.l].n}. Lo primero: firma un patrocinador principal y repasa la plantilla.` : `La directiva te da el mando en ${LI[T.l].n}. Objetivo: ${objTxt()}. Tienes ${eur(G.cash)} en caja. Empieza por los patrocinadores.`);
}
const NF1 = [0, 1, 2].map(d => new Intl.NumberFormat('es-ES', { maximumFractionDigits: d }));
const eur = k => { const a = Math.abs(k), s = k < 0 ? '−' : ''; return s + (a >= 1000 ? NF1[a >= 10000 ? 1 : 2].format(a / 1000) + ' M€' : NF1[a < 10 ? 1 : 0].format(a) + ' mil €') };
function mail(t, b, act, tag, ex) { G.inbox.unshift({ i: G.nid++, y: G.year, s: G.step, t, b, act: act || null, rd: 0, tag: tag || '', w: G.wk, ex: ex ? G.wk + ex : 0 }); if (G.inbox.length > 60) G.inbox = G.inbox.filter((m, i) => i < 45 || (m.act && i < 60)) }
function news(t) { G.news.unshift({ y: G.year, s: G.step, t }); G.news.length = Math.min(G.news.length, 40) }
function pay(k, cat) { G.cash = r1(G.cash + k); const w = G.fin[0]; if (w) w.d[cat] = r1((w.d[cat] || 0) + k) }

// ---------- Objetivos ----------
function setObj() { const T = G.T[G.my], ids = G.L[T.l].ids, rk = ids.slice().sort((a, b) => str(b) - str(a)).indexOf(G.my) + 1; G.obj = { pos: clamp(rk + 1, 1, Math.max(6, ids.length - 2)) } }
const objTxt = () => G.obj.pos <= 1 ? 'ganar la liga' : G.obj.pos >= G.L[G.T[G.my].l].ids.length - 1 ? 'no acabar último' : `acabar entre los ${G.obj.pos} primeros del split`;

// ---------- Temporada ----------
function startSeason() { for (const l of [...LEAGUES, LCPL]) G.L[l.id].pts = {}; startSplit(1); academyTurn() }
const pWin = d => 1 / (1 + Math.exp(-d / 5.5));
const difK = () => [2, 0, -1.8][G.dif ?? 1];
// Repertorio: en fearless, quien domina pocos campeones sufre según avanza la serie
const DPC = { w: -1 }; function depth(t) { if (DPC.w !== G.wk) { for (const k in DPC) delete DPC[k]; DPC.w = G.wk } return DPC[t] ??= avg(lineup(t).map(p => p ? clamp(p.ch.filter(c => c[1] >= 74).length, 1, 9) : 4)) }
const dpD = (a, b, n) => n < 2 ? 0 : clamp((depth(a) - depth(b)) * .16 * (n - 1), -1.2, 1.2);
function quick(m) { const D = str(m.a) - str(m.b) + .4 + derbyD(m.a, m.b) + (m.a === G.my ? difK() : m.b === G.my ? -difK() : 0), need = (m.bo + 1) / 2; let a = 0, b = 0; while (a < need && b < need) rnd() < pWin(D + dpD(m.a, m.b, a + b)) ? a++ : b++; return [a, b] }
function record(m, s) {
  for (const t of [m.a, m.b]) if (t !== G.my && (tierOf(G.T[t]) === 1 || G.T[t].l === G.T[G.my].l)) lrnSim(t, 1, .5); if (m.a === G.my || m.b === G.my) caAdd(m, s); compRec(m, s); awRec(m, s); const dv = rivMatch(m, s); if (m.a !== G.my && m.b !== G.my) return; const [x, y] = s, w = x > y ? m.a : m.b, l = x > y ? m.b : m.a, ko = isKO(m) ? 1 : 0;
  const win = w === G.my, op = win ? l : w, T = G.T[G.my], d = str(op) - str(G.my); G.mgr[win ? 'w' : 'l']++; G.pastW.unshift([op, m.a === G.my ? x : y, m.a === G.my ? y : x, win ? 1 : 0]); G.lastM = { w: G.wk, op, win: win ? 1 : 0, ko, v: Math.round(riv(G.my, op)), fin: isFin(m) ? 1 : 0, sc: m.a === G.my ? `${x}-${y}` : `${y}-${x}`, c: m.c }; G.pastW.length = Math.min(8, G.pastW.length);
  addRep((win ? .2 + Math.max(0, d) * .06 : -.15 + Math.min(0, d) * .04) * (ko ? 1.6 : 1)); const rt = roadIs(m) ? 1 : 0; fanUp(T, 1 + (win ? .006 : -.002) * (ko ? 2.2 : 1) * (1 + dv * 1.6)); G.conf = clamp(G.conf + (win ? 1.5 : -1.7) * (G.own && G.eq >= .5 ? .5 : 1) * (1 + dv), 0, 100);
  tkEnd(op, win); if (rt) roadEnd(win, dv, op, ko); else if (G.fac.arena) pay(r1(Math.pow(G.fac.arena, .55) * .46 * Math.pow(T.f, .5) * (1 + dv)), 'Taquilla'); if (dv) pay(r1(dv * .16 * Math.pow(T.f, .6)), 'Derbis');
  for (const p of RO[G.my]) { const on = G.lu.includes(p.i); p.m = clamp(p.m + (on ? (win ? 3 : -3 * (1 - capAm())) * (1 + dv) : -.8), 5, 100); p.mi = r2((p.mi || 0) * .9 + (on ? .1 * m.bo : 0)); if (on) { p.f = clamp(p.f + 2 + m.bo * .8, 0, 100); p.st[3]++; if (win) p.st[4]++; p.lvR = r1((p.lvR || str(op)) * .8 + str(op) * .2) } p.fm = r1(clamp(p.fm * .8 + (on ? (win ? .5 : -.4) : 0) + nrm() * .5, -4, 4)) }
  vesPlay(); recSerie(win, m, ko); if (!G._ser) lrnSim(G.my, x + y, .8); apeEnd(op, win); exEnd(op, win);
  G.syn = r1(clamp(G.syn + 1.4, 0, 100)); for (const c of G.sp) { c.pl++; if (win) c.wi++ } post(dv ? win ? 'dw' : 'dl' : win ? 'w' : 'l', op, d); if (rnd() < (dv ? .85 : ko ? .7 : .22)) G.press = win ? 'win' : 'loss';
}
function resolveSlot(mine) { const L = liveComps(), M = L.flatMap(roundMatches); patchTick(L); roadTick(M); for (const m of M) record(m, (m.a === G.my || m.b === G.my) && mine ? mine : quick(m)); L.forEach(compNext); sitChk(); if (cur().k === 'sp' && !G.C.LCP && G.L.VCS && ['VCS', 'PCS', 'LJL', 'LCO'].every(l => G.C[l]?.done)) { if (cur().w * 3 + G.slot >= (cur().s === 1 ? 12 : 16)) startLCP(); else G.waitL = 1 } G.slot++; if (G.slot >= 3) endWeek() }

// ---------- Pretemporada ----------
function rollover() {
  G.year++; const gone = new Set();
  for (const p of G.P) {
    p.a++; const o = ov(p), my = p.t === G.my; p.st = [0, 0, 0, 0, 0, 0]; if (p.hv) p.hv = r2(p.hv * .45);
    if (!my) { agePl(p, 1, (p.t >= 0 && o > lvOf(G.T[p.t]) + 2 ? .4 : 1) * (p.t >= 0 ? .9 + lvlOf(G.T[p.t]).fac.house * .035 : 1)); p.fm = r1(nrm()); p.m = 70; p.f = 20 } p.inj = 0;
    if (p.a >= 31 && rnd() < (p.a - 30) * .14 || (p.t < 0 && p.a >= 26 && rnd() < .35)) { gone.add(p.i); if (my) leaveP(p); if (my || p.rl) news(`${p.n} se retira`); if (my) mail(`${p.n} se retira`, `A sus ${p.a} años deja la competición.`); continue }
    if (p.c < G.year && p.t >= 0) { if (my) { leaveP(p); mail(`${p.n} se marcha libre`, 'Se le acabó el contrato y no renovó.'); p.t = -1 } else if (rnd() < .62) { p.c = G.year + ri(0, 2); p.s = r1(salOf(ov(p)) * (.9 + rnd() * .3) * lgMul(G.T[p.t])) } else p.t = -1 }
  }
  G.mem = G.mem.filter(m => PI.get(m.p)?.t === G.my);
  G.P = G.P.filter(p => !gone.has(p.i)); for (let i = 0; i < 90; i++) mkP(i % 5, Math.round(50 + rnd() * 12), pick('KCEEENBP'), ri(16, 19), -1);
  const F = free().sort((a, b) => ov(b) - ov(a)); const cut = new Set(F.slice(260).map(p => p.i)); G.P = G.P.filter(p => !cut.has(p.i)); idx();
}
const leaveP = p => { vesOut(p); hofPut(p) };
function sign(p, t, y) { if (p.t === G.my && t !== G.my) leaveP(p); if (p.t === -2 && t === G.my) p.cn = 1; mvLog(p, p.t, t, ...(mvF || [])); mvF = null; p.cl = t === G.my ? 0 : claOf(p); p.t = t; p.c = G.year + y - 1; p.ls = 0; p.fm = 0; p.m = 72 }
function aiMarket(force) {
  const order = G.T.filter(t => t.i !== G.my).map(t => [t, str(t.i)]).sort((a, b) => b[1] - a[1]); const F = free().sort((a, b) => ov(b) - ov(a));
  for (const [t, s] of order) {
    const L = lineup(t.i), lv = lvOf(t), reg = LI[t.l].reg; let im = L.filter(p => p && p.g !== reg).length;
    for (let r = 0; r < 5; r++) {
      const c = L[r]; if (c && ov(c) > lv - 3 && rnd() < .92) continue; if (!force && rnd() < .45) continue;
      const k = F.findIndex(p => p.r === r && p.t < 0 && ov(p) <= lv + 4 && (!c || ov(p) > ov(c) + 1.5) && (p.g === reg || im < 2)); if (k < 0) continue; const p = F.splice(k, 1)[0]; sign(p, t.i, ri(1, 3)); p.s = r1(salOf(ov(p)) * lgMul(t)); if (p.g !== reg) im++; if (ov(p) > 78) news(`${t.n} ficha a ${p.n}`);
      if (c && (c.g !== reg || rnd() < .5)) { if (c.g !== reg) im--; c.t = -1; F.push(c) }
    }
    if (tierOf(t) === 1 && rnd() < (force ? .1 : .22)) { // compra a un club de categoría inferior
      const r = L.findIndex(p => p && ov(p) < s - 2.5); if (r >= 0) { const c = G.P.find(p => p.r === r && p.t >= 0 && p.t !== G.my && tierOf(G.T[p.t]) === 2 && ov(p) > ov(L[r]) + 2 && (p.g === reg || im < 2)); if (c) { news(`${t.n} ficha a ${c.n}, de ${G.T[c.t].n}`); sign(c, t.i, 3); c.s = r1(salOf(ov(c)) * lgMul(t)); const o = L[r]; o.t = -1; F.push(o) } }
    }
  }
  idx(); if (force) { for (const t of G.T) if (t.i !== G.my) { const L = lineup(t.i); for (let r = 0; r < 5; r++) if (!L[r]) mkP(r, Math.round(lvOf(t) - 4 + nrm() * 2), LI[t.l].reg, ri(17, 20), t.i) } idx() }
}
// ---------- Semana ----------
const shopK = l => .95 * Math.pow(l, .75), facCost = l => [25, 60, 150, 400, 1000][l], staffWage = l => [0, .5, 1.1, 2.4, 5, 10][l], facUp = l => .3 * Math.pow(l, 1.6);
function forecast() {
  const T = G.T[G.my], t1 = tierOf(T) === 1; const o = {}; o['Reparto de la liga'] = t1 ? 18 : 1.7; o.Patrocinios = r1(sum(G.sp.map(c => c.w))); o.Merchandising = r1(T.f * .003 * (1 + shopK(G.fac.shop)) * (T.f > 1500 ? .7 : 1) + .05); if (G.fac.cont) o['Streaming y contenido'] = r1(.06 * Math.pow(G.fac.cont, .75) * Math.pow(T.f, .62));
  o.Sueldos = -r1(sum(RO[G.my].map(p => p.s)) / YW); o['Cuerpo técnico'] = -r1(sum(Object.values(G.staff).map(stW)) + stW(T.co?.lv || 0)); o.Instalaciones = -r1(sum(Object.values(G.fac).map(facW))); o.Funcionamiento = -r1((t1 ? 4 : .5) + T.f * .012); if (G.loan) o['Cuota del préstamo'] = -r1(G.loan * .03); { const c = lgCost(); if (c > 0) o.Idiomas = -c } if (G.acad?.b) o['Filial'] = -G.acad.b; if (G.debt?.length) o['Plazos de fichajes'] = r1(sum(G.debt.map(d => d.k))); if (G.eq < 1) { const n = sum(Object.values(o)); if (n > 0) o['Parte de los socios'] = -r1(n * (1 - G.eq)) } return o;
}
function endWeek() {
  const c = cur(); G.slot = 0; G.wk++; G.fin.unshift({ y: G.year, s: G.step, d: {}, c: 0 }); G.fin.length = Math.min(60, G.fin.length);
  for (const [k, v] of Object.entries(forecast())) payW(k, v); if (G.loan) { G.loan = r1(Math.max(0, G.loan * .98)); if (G.loan < 2) G.loan = 0 }
  G.fin[0].c = G.cash; G.bal.push(G.cash); if (G.bal.length > 60) G.bal.shift();
  train(); fanUp(G.T[G.my], 1 + G.fac.cont * .0016);
  for (const s of G.sp) { s.y--; if (s.y === 3) { mail(`A ${s.n} le quedan 3 semanas`, `Su contrato de ${eur(s.w)} por semana se acaba. Ve buscando relevo para el puesto ${SLOT[s.k][0].toLowerCase()}.`, null, 'spon'); G.inbox[0].nv = ['Ver patrocinios', 'spon'] } if (s.g[0] === 'win' && s.y === 0 && s.pl && s.wi / s.pl >= s.g[1]) { pay(s.bo, 'Patrocinios'); mail(`${s.n} paga su bonus`, `Has ganado el ${Math.round(s.wi / s.pl * 100)} % de los partidos: ${eur(s.bo)}.`) } if (s.y === 0) mail(`Termina el contrato con ${s.n}`, 'El hueco queda libre. Revisa las ofertas en Patrocinios.'); if (s.bad) G.T[G.my].f = r2(G.T[G.my].f * .9985) } G.sp = G.sp.filter(s => s.y > 0);
  G.of.forEach(o => { o.d--; if (o.d === 1 && !o.av && o.w > spBase() * spMul() * SLOT[o.k][1] * 1.02) { o.av = 1; offerMail(o, 1) } }); G.of = G.of.filter(o => o.d > 0); if (rnd() < .4 || !G.of.length) genOffers(1);
  if (rnd() < .17) suceso();
  G.job.forEach(j => j.d--); G.job = G.job.filter(j => j.d > 0);
  // transiciones de fase
  const last = c.w === c.W - 1; if (last) { let g = 0; while (Object.values(G.C).some(C => !C.done && inPhase(C)) && g++ < 60) for (const C of Object.values(G.C)) if (!C.done && inPhase(C)) { roundMatches(C).forEach(m => record(m, quick(m))); compNext(C) } if (c.k === 'sp' && !G.C.LCP) { startLCP(); const C = G.C.LCP; while (!C.done) { roundMatches(C).forEach(m => record(m, quick(m))); compNext(C) } } }
  if (c.k === 'off') { aiMarket(last); mkWeek(last) } if (c.k === 'mk') mkWeek(1); if (c.k === 'pro') { ofiPon(); rollover(); budYear(); jobOffers(2); slotOffers(); }
  G.step++; if (G.step >= CAL.length) { G.step = 0; startSeason(); mail(`Empieza ${G.year}`, `Objetivo del split: ${objTxt()}.`); camRem(); if (typeof bkPut === 'function') setTimeout(bkPut, 0) }
  const n = cur(); if (n.w === 0 && G.step) { if (n.k === 'in') startInt(); if (n.k === 'mk') { openWin(); mkRound(.3); rumors() } if (n.k === 'sp') { startSplit(n.s); youth(); academyTurn(); mail(`Empieza el split de ${SPN[n.s]}`, `Objetivo: ${objTxt()}.`) } if (n.k === 'pro') { startPro(); renCt(); openWin(1); const e = RO[G.my].filter(p => p.c <= G.year); if (e.length) mail('Contratos que se acaban esta semana', `${e.map(p => p.n).join(', ')} se irán libres si no renuevas ya.`) } if (n.k === 'off') { mail('Empieza la pretemporada', 'Cuatro semanas para fichar, vender, negociar plazas y preparar el año.'); rumors() } }
  weekLife(); bidWeek();
  SV = {}; idx(); fixLineup();
  if (G.cash < 0) { G.red = (G.red || 0) + 1; if (G.red === 1) mail('Estás en números rojos', 'Si sigues así 8 semanas, el club cierra. Vende, recorta sueldos o pide un préstamo.'); if (G.red >= 8) G.over = 'money' } else G.red = 0;
  if ((!G.own || G.eq < .5) && G.conf <= 0) G.over = 'fired';
}
function fixLineup() { const L = lineup(G.my); if (L.some(p => !p)) { const keep = G.lu.slice(); autoLineup(); G.syn = clamp(G.syn - 3 * G.lu.filter((x, i) => x !== keep[i]).length, 0, 100) } }
function newPatch() { G.tier = CH.map(() => { const x = rnd(); return x < .14 ? 3 : x < .42 ? 2 : x < .8 ? 1 : 0 }); G.up = {}; G.pj = 0 }
function youth() { const n = G.fac.acad ? 1 + (rnd() < G.fac.acad * .2 ? 1 : 0) : (rnd() < .25 ? 1 : 0); const reg = natReg(G.T[G.my]); for (let i = 0; i < n; i++) { const o = 50 + G.fac.acad * 2.2 + rnd() * 7, p = mkP(ri(0, 4), Math.round(o), reg, ri(16, 18), -2); p.pt = Math.round(clamp(ov(p) + 6 + rnd() * (10 + G.fac.acad * 3.2), 60, 97)); p.s = 12; G.youth.push(p.i) } G.youth = G.youth.filter(i => PI.has(i) && PI.get(i).t === -2).slice(-6); const k = new Set(G.youth); G.P = G.P.filter(p => p.t !== -2 || k.has(p.i)); if (n) mail('Nuevos juveniles', `La cantera propone ${n === 1 ? 'un jugador' : n + ' jugadores'}. Decide si los fichas o los mandas al filial.`), G.inbox[0].lk = 'juv' }

// ---------- Patrocinios ----------
const SLOT = { main: ['Principal', 1], tech: ['Técnico', .55], sec: ['Secundario', .35], sec2: ['Secundario 2', .35] };
const spBase = () => (tierOf(G.T[G.my]) === 1 ? .22 : .3) * Math.pow(G.T[G.my].f, .6) * (tierOf(G.T[G.my]) === 1 ? 1.1 : 1);
function genOffers(n, quiet) {
  for (let i = 0; i < n; i++) {
    const op = Object.keys(SLOT).filter(s => !G.sp.some(c => c.k === s)), k = op.length ? (op.includes('main') && !G.of.some(o => o.k === 'main') ? 'main' : pick(op)) : pick(Object.keys(SLOT)); const b = pick(BRANDS.filter(b => ![...G.sp, ...G.of].some(c => c.n === b[0])));
    if (!b) return; const w = spBase() * spMul() * SLOT[k][1] * (.8 + rnd() * .5) * (b[2] ? 1.45 : 1), y = pick([16, 26, 40, 53]), gt = pick(['pos', 'win', 'int']), g = gt === 'pos' ? ['pos', clamp(G.obj ? G.obj.pos - 1 : 3, 1, 4)] : gt === 'win' ? ['win', .55] : ['int', 1];
    G.of.push({ i: G.nid++, k, n: b[0], ct: b[1], bad: b[2] || 0, w: r2(w), y, g, bo: Math.max(1, Math.round(w * 7)), up: Math.max(1, Math.round(w * 3)), ti: rnd() < .4 ? Math.max(1, Math.round(w * 6)) : 0, d: ri(3, 6), tr: 0 }); if (!quiet) offerMail(G.of.at(-1)); if (G.of.length > 7) G.of.shift()
  }
}
const goalTxt = g => g[0] === 'pos' ? (g[1] === 1 ? 'ganar un split' : `top ${g[1]} en un split`) : g[0] === 'win' ? `ganar el ${Math.round(g[1] * 100)} % de los partidos` : 'jugar un torneo internacional o el EMEA Masters';
function spSign(id) { const o = G.of.find(x => x.i === id); if (!o) return 'Esa oferta ya no está.'; G.sp = G.sp.filter(c => c.k !== o.k); G.of = G.of.filter(x => x !== o); Object.assign(o, { pl: 0, wi: 0 }); G.sp.push(o); pay(o.up, 'Patrocinios'); return `Firmado: ${o.n} paga ${eur(o.w)} a la semana.` }

// ---------- Fichajes ----------
const wantSal = p => { const t = G.T[G.my], d = ov(p) - lvOf(t); return r1(Math.max(12, salOf(ov(p) + Math.max(0, p.pt - ov(p)) * .15) * lgMul(t) * (1 + clamp(d * .035, -.05, .6)) * (1 + (p.hv || 0) * .4))) };
const interest = p => { const t = G.T[G.my]; return clamp(62 + (str(G.my) - ov(p)) * 4.5 + (tierOf(t) === 1 ? 14 : 0) + (G.mgr.rep - 60) * .4 + (p.t < 0 ? 12 : 0) - (p.g !== natReg(t) ? 8 : 0), 2, 98) };
function release(p) { leaveP(p); const cost = r1(p.s * .35 * Math.max(.5, p.c - G.year + 1)); pay(-cost, 'Fichajes'); p.t = -1; idx(); fixLineup(); return `${p.n} queda libre. Finiquito: ${eur(cost)}.` }
const ACT = {
  sell([i, t, f]) { const p = PI.get(i); if (!p || p.t !== G.my) return 'Ya no está en tu plantilla.'; if (!winOpen()) return 'El mercado ya ha cerrado.'; pay(f, 'Traspasos'); mvF = [f, 'compra']; if (riv(G.my, t) >= RIVD) { fanUp(G.T[G.my], .975); G.soc.mood = clamp(G.soc.mood - 14, 0, 100); rivUp(G.my, t, 8); mail(`La afición no perdona la venta de ${p.n}`, `Vender a ${G.T[t].n}, vuestro rival, ha sentado fatal. Pierdes aficionados y el ánimo cae.`) } sign(p, t, 3); idx(); fixLineup(); G.T[G.my].f = r2(G.T[G.my].f * (ov(p) > str(G.my) ? .97 : 1)); news(`${G.T[t].n} ficha a ${p.n}`); return `${p.n} vendido por ${eur(f)}.` },
  counter([i, t, f]) { return rnd() < .45 ? ACT.sell([i, t, Math.round(f * 1.2)]) : `${G.T[t].n} no sube y se retira.` },
  no([i]) { const p = PI.get(i); if (p && rnd() < .25) { p.m = clamp(p.m - 8, 5, 100); return `${p.n} esperaba salir y se lo toma mal.` } return 'Oferta rechazada.' },
  ev([e, o]) { const E = EVS[e].o[o]; return E[1]() },
  job() { return '' }
};
function jobOffers(n) { if (rnd() > .75 && n < 2) return; const me = presT(G.my), C = G.T.filter(t => t.i !== G.my && presT(t.i) <= G.mgr.rep + 4 && presT(t.i) > me + 1 && !(tierOf(t) === 2 && tierOf(G.T[G.my]) === 1)).sort((a, b) => presT(b.i) - presT(a.i)).slice(0, 14); for (const t of shuf(C).filter(t => rnd() < lgMg(t)).slice(0, n)) { if (G.job.some(j => j.t === t.i)) continue; G.job.push({ t: t.i, d: 6 }); mail(`${t.n} te quiere de entrenador`, `Compite en ${LI[t.l].n}, con ${Math.round(t.f).toLocaleString('es-ES')} mil aficionados y un nivel medio de ${presT(t.i)}. ${lgMt(t)} Si aceptas, dejas ${G.T[G.my].n}.`, [['Hablar con ellos', 'job', [t.i]], ['Me quedo', 'no', [-1]]], 'job') } }
function fallback() { return G.T.filter(t => t.i !== G.my && tierOf(t) === 2 && presT(t.i) < G.mgr.rep).sort(() => rnd() - .5).slice(0, 4) }
// ---------- Sucesos ----------
const RP = () => pick(RO[G.my]); let EP = null;
const mor = (p, d) => p.m = clamp(p.m + d, 5, 100), fans = k => fanUp(G.T[G.my], k);
const EVS = {
  burn: { t: p => `${p.n} está quemado`, b: p => `Lleva semanas durmiendo mal y no quiere ni ver la grieta. ¿Qué haces?`, o: [['Darle descanso', () => { EP.f = 0; mor(EP, 14); G.syn = clamp(G.syn - 5, 0, 100); return `${EP.n} vuelve descansado. El equipo pierde algo de sinergia.` }], ['Que apriete los dientes', () => { if (rnd() < .5) { mor(EP, -22); return `Mala idea: la moral de ${EP.n} se hunde.` } return `${EP.n} aguanta, de momento.` }]] },
  toxic: { t: p => `Clip viral de ${p.n}`, b: p => `Un clip suyo perdiendo los papeles en SoloQ corre por redes.`, o: [['Multa y disculpa pública', () => { mor(EP, -10); fans(1.01); pay(r1(EP.s * .02), 'Otros'); return 'La afición agradece el gesto.' }], ['Convertirlo en meme', () => { if (rnd() < .55) { fans(1.05); return 'La broma funciona: ganas aficionados.' } fans(.96); return 'No hace gracia. Pierdes aficionados.' }]] },
  fight: { t: p => `Bronca en el vestuario`, b: p => `${p.n} y un compañero se culpan por la última derrota.`, o: [['Reunión con el psicólogo', () => { if (G.staff.psy || rnd() < .4) { G.syn = clamp(G.syn + 6, 0, 100); return 'Lo hablan y el equipo sale reforzado.' } G.syn = clamp(G.syn - 6, 0, 100); return 'Sin un profesional la charla no sirve de mucho.' }], ['Ponerte de parte de ' + 'uno', () => { mor(EP, 10); G.syn = clamp(G.syn - 9, 0, 100); return `${EP.n} contento; el resto, no tanto.` }]] },
  boot: { t: () => 'Bootcamp en Corea', b: () => `Te ofrecen diez días de scrims en Seúl por ${eur(bc())}.`, o: [['Pagar el viaje', () => { pay(-bc(), 'Otros'); G.syn = clamp(G.syn + 10, 0, 100); RO[G.my].forEach(p => { p.fm = clamp(p.fm + 1.5, -4, 4); p.f = clamp(p.f + 8, 0, 100) }); return 'Vuelven más cansados, pero en mejor forma.' }], ['Quedarse en casa', () => 'Ahorras el dinero.']] },
  doc: { t: () => 'Quieren grabar un documental', b: () => 'Una productora ofrece dinero por meter cámaras en el centro de entrenamiento durante un mes.', o: [['Aceptar', () => { pay(Math.round(spBase() * 6), 'Otros'); fans(1.05); RO[G.my].forEach(p => mor(p, -5)); return 'Entra dinero y ruido.' }], ['Rechazar', () => { RO[G.my].forEach(p => mor(p, 3)); return 'Los jugadores agradecen la tranquilidad.' }]] },
  star: { t: p => `${p.n} pide un aumento`, b: p => `Cree que cobra poco para lo que rinde (${eur(p.s)} al año).`, o: [['Subirle un 20 %', () => { EP.s = r1(EP.s * 1.2); mor(EP, 18); return `${EP.n}, encantado.` }], ['Decirle que se lo gane', () => { mor(EP, -14); return `${EP.n} sale serio del despacho.` }]] },
  hack: { t: () => 'Se filtran vuestras scrims', b: () => 'Alguien ha publicado vuestros drafts de entrenamiento.', o: [['Preparar picks nuevos', () => { RO[G.my].forEach(p => p.f = clamp(p.f + 8, 0, 100)); return 'Trabajo extra, pero nadie os espera.' }], ['Seguir igual', () => { G.syn = clamp(G.syn - 8, 0, 100); return 'Los rivales llegan preparados.' }]] },
  fan: { t: () => 'La peña organiza un encuentro', b: () => `Cuesta ${eur(r1(bc() / 4))} y vendrían familias enteras.`, o: [['Montarlo', () => { pay(-r1(bc() / 4), 'Otros'); fans(1.04); RO[G.my].forEach(p => mor(p, 4)); return 'Tarde redonda: más afición y más moral.' }], ['Dejarlo para otro año', () => { fans(.99); return 'Cierta decepción en redes.' }]] },
  net: { t: () => 'Avería en el centro', b: () => `El aire acondicionado y dos equipos han muerto. Repararlo bien cuesta ${eur(r1(bc() / 3))}.`, o: [['Repararlo bien', () => { pay(-r1(bc() / 3), 'Otros'); return 'Todo como nuevo.' }], ['Un apaño', () => { RO[G.my].forEach(p => { p.f = clamp(p.f + 10, 0, 100); mor(p, -4) }); return 'Entrenan sudando. No están contentos.' }]] },
  solo: { t: p => `${p.n}, número uno de SoloQ`, b: p => `Está en racha y todos hablan de él.`, o: [['Que lo celebre en stream', () => { fans(1.03); EP.f = clamp(EP.f + 8, 0, 100); mor(EP, 8); return 'Récord de espectadores en su canal.' }], ['Que siga centrado', () => { EP.fm = clamp(EP.fm + 2, -4, 4); return `${EP.n} llega al partido muy afilado.` }]] }
};
const bc = () => tierOf(G.T[G.my]) === 1 ? 60 : 8;
function doAct(mid, k) { const m = G.inbox.find(x => x.i === mid); if (!m || !m.act) return; const [, f, a] = m.act[k]; if (f === 'ev') { EP = PI.get(a[2]); if (!EP || EP.t !== G.my) EP = RP(); if (!EP) return } const r = ACT[f](a); m.act = null; m.b += ' → ' + r; m.rd = 1; return r }

// ---------- Guardado ----------
const dump = () => JSON.stringify(G);
function restore(s) { G = typeof s === 'string' ? JSON.parse(s) : s; TI = G.T; used = new Set(G.P.map(p => p.n.toLowerCase())); idx(); setMode(G.orig); if (!G.riv) initRiv(); clubLog(); if (!G.own && !G.mgr.ct) G.mgr.ct = ctDef(G.my); initVes(); if (!G.ach) logChk(1); if (!G.clv) initCla(); G.up = G.up || {}; if (!G.cal) { const o = CAL0[G.step]; G.step = Math.max(0, CAL.findIndex(c => c.k === o.k && c.s === o.s && c.w === o.w)); G.cal = 2; for (const C of Object.values(G.C)) { C.y = G.year; C.s0 = cur().s } } G.mv = G.mv || []; fixVit(); if (G.wb == null) budIni(); datFix(); return G }
if (typeof module !== 'undefined') module.exports = {};
