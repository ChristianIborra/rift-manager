// Competiciones: calendario, fases (liguilla, suiza, cuadros) y formato de cada liga
const WEEKS = [['sp', 1, 9], ['in', 1, 3], ['mk', 2, 1], ['sp', 2, 10], ['in', 2, 4], ['mk', 3, 1], ['sp', 3, 10], ['in', 3, 5], ['pro', 0, 1], ['off', 0, 4]];
const CAL = WEEKS.flatMap(([k, s, W]) => Array.from({ length: W }, (_, w) => ({ k, s, w, W })));
const CAL0 = CAL.filter(c => c.k !== 'mk'); // calendario anterior a las ventanas entre splits
const YW = CAL.length, SPN = ['', 'invierno', 'primavera', 'verano'];
const cur = () => CAL[G.step];
const INN = () => ['', `${TN.FS} y ${TN.EM}`, `${TN.MSI} y ${TN.EM}`, `${TN.WO} y ${TN.EM}`];
const TN = { FS: 'First Stand', MSI: 'MSI', WO: 'Worlds', EM: 'EMEA Masters' };
function stepName(st = cur()) { return st.k === 'sp' ? `Split de ${SPN[st.s]}, sem. ${st.w + 1}` : st.k === 'in' ? INN()[st.s] : st.k === 'mk' ? `Mercado de ${SPN[st.s]}` : st.k === 'pro' ? 'Promoción de equipos invitados' : 'Pretemporada' }
// Durante los splits y los torneos no se compra ni se vende
const winOpen = () => !!G.ini || ['mk', 'pro', 'off'].includes(cur().k);
// Cuadros. S = cabeza de serie, W/L = ganador/perdedor del partido n; o = orden final
const BR = {
  de8: { r: [['S1 S8', 'S4 S5', 'S2 S7', 'S3 S6'], ['W1 W2', 'W3 W4', 'L1 L2', 'L3 L4'], ['W7 L6', 'W8 L5'], ['W5 W6', 'W9 W10'], ['W12 L11'], ['W11 W13']], o: 'W14 L14 L13 L12 L9 L10 L7 L8', l: ['Cuartos (ganadores)', 'Semifinales y ronda 1 de perdedores', 'Ronda 2 de perdedores', 'Final de ganadores', 'Final de perdedores', 'Gran final'] },
  de6a: { r: [['S1 S4', 'S2 S3'], ['L1 S6', 'L2 S5'], ['W1 W2', 'W3 W4'], ['W6 L5'], ['W5 W7']], o: 'W8 L8 L7 L6 L3 L4', l: ['Semifinales de ganadores', 'Ronda 1 de perdedores', 'Final de ganadores', 'Final de perdedores', 'Gran final'] },
  de6c: { r: [['S3 S6', 'S4 S5'], ['S1 W2', 'S2 W1'], ['W3 W4', 'L3 L4'], ['L5 W6'], ['W5 W7']], o: 'W8 L8 L7 L6 L1 L2', l: ['Ronda 1', 'Ronda 2', 'Final de ganadores', 'Final de perdedores', 'Gran final'] },
  de6g: { r: [['S3 S6', 'S4 S5'], ['S1 W2', 'S2 W1', 'L1 L2'], ['W5 L4', 'W3 W4'], ['W6 L3'], ['W8 L7'], ['W7 W9']], o: 'W10 L10 L9 L8 L6 L5', l: ['Ronda 1', 'Ronda 2', 'Final de ganadores', 'Escalera de perdedores', 'Final de perdedores', 'Gran final'] },
  de4: { r: [['S1 S4', 'S2 S3'], ['W1 W2', 'L1 L2'], ['W4 L3'], ['W3 W5']], o: 'W6 L6 L5 L4', l: ['Semifinales', 'Final de ganadores', 'Final de perdedores', 'Gran final'] },
  gsl: { r: [['S1 S4', 'S2 S3'], ['W1 W2', 'L1 L2'], ['L3 W4']], o: 'W3 W5 L5 L4', l: ['Apertura', 'Ganadores y eliminación', 'Decisivo'] },
  lckpi: { r: [['S1 S2', 'S3 S4'], ['L1 W2']], o: 'W1 W3 L3 L2', l: ['Ronda 1', 'Última plaza'] },
  koth: { r: [['S5 S6', 'S1 S2'], ['S4 W1'], ['S3 W3'], ['L2 W4']], o: 'W2 W5 L5 L4 L3 L1', l: ['Ronda 1 y primera plaza', 'Ronda 2', 'Ronda 3', 'Segunda plaza'] },
  cbpi: { r: [['S1 S2', 'S3 S4'], ['W2 L1']], o: 'W1 W3 L3 L2', l: ['Ronda 1', 'Última plaza'] },
  se6: { r: [['S3 S6', 'S4 S5'], ['S1 W2', 'S2 W1'], ['W3 W4']], o: 'W5 L5 L3 L4 L1 L2', l: ['Cuartos', 'Semifinales', 'Final'] },
  se8: { r: [['S1 S8', 'S4 S5', 'S2 S7', 'S3 S6'], ['W1 W2', 'W3 W4'], ['W5 W6']], o: 'W7 L7 L5 L6 L1 L2 L3 L4', l: ['Cuartos', 'Semifinales', 'Final'] },
  se16: { r: [['S1 S16', 'S8 S9', 'S4 S13', 'S5 S12', 'S2 S15', 'S7 S10', 'S3 S14', 'S6 S11'], ['W1 W2', 'W3 W4', 'W5 W6', 'W7 W8'], ['W9 W10', 'W11 W12'], ['W13 W14']], o: 'W15 L15 L13 L14 L9 L10 L11 L12 L1 L2 L3 L4 L5 L6 L7 L8', l: ['Octavos', 'Cuartos', 'Semifinales', 'Final'] },
  px8: { r: [['S1 S8', 'S2 S7', 'S3 S6', 'S4 S5']], o: 'W1 W2 W3 W4 L4 L3 L2 L1', l: ['Eliminatoria'] },
  px6: { r: [['S1 S6', 'S2 S5', 'S3 S4']], o: 'W1 W2 W3 L3 L2 L1', l: ['Eliminatoria'] },
  px16: { r: [Array.from({ length: 8 }, (_, i) => `S${i + 1} S${16 - i}`)], o: [1, 2, 3, 4, 5, 6, 7, 8].map(i => 'W' + i).join(' ') + ' ' + [8, 7, 6, 5, 4, 3, 2, 1].map(i => 'L' + i).join(' '), l: ['Eliminatoria'] },
  pr: { r: [['S1 S2'], ['W1 S3']], o: 'W2 L2 L1', l: ['Final de aspirantes', 'Por la plaza'] }
};
BR.se4 = { r: [['S1 S4', 'S2 S3'], ['W1 W2']], o: 'W3 L3 L1 L2', l: ['Semifinales', 'Final'] };
// Nombre de cada cruce, ronda a ronda. La ronda anterior a la final de perdedores es siempre la semifinal
const _g = 'Final de ganadores', _p = 'Final de perdedores', _s = 'Semifinal de perdedores', _r = n => `Ronda ${n} de perdedores`, _w = 'Semifinales de ganadores', _f = 'Gran final';
const BN = { de8: ['Cuartos de ganadores', [_w, _w, _r(1), _r(1)], _r(2), [_g, _s], _p, _f], de6a: [_w, _r(1), [_g, _s], _p, _f], de6c: ['Ronda 1', _w, [_g, _s], _p, _f], de6g: ['Ronda 1', [_w, _w, _r(1)], [_r(2), _g], _s, _p, _f], de4: [_w, [_g, _s], _p, _f], gsl: ['Apertura', ['Partido de ganadores', 'Partido de eliminación'], 'Partido decisivo'], koth: [['Ronda 1', 'Primera plaza'], 'Ronda 2', 'Ronda 3', 'Segunda plaza'] };
const brN = (t, r, i = 0) => { const x = (BN[t] || BR[t].l)[r]; return Array.isArray(x) ? x[i] ?? x[0] : x };
const stN = (S, m) => brN(S.t, S.r, m?.x);
const GR = 'ABCDEFGH';
const snake = (S, g) => { const o = Array.from({ length: g }, () => []); S.forEach((t, i) => { const r = Math.floor(i / g), c = i % g; o[r % 2 ? g - 1 - c : c].push(t) }); return o };
// Constructores de fase: R = rondas que ocupa
const rr = (n, R, gr, o = {}) => ({ k: 'rr', n, R, gr, legs: 1, bo: 3, ...o });
const br = (n, t, sd, o = {}) => ({ k: 'br', n, t, sd, R: BR[t].r.length, bo: 5, ...o });
const all = x => [x.ids];
const FM = {
  LCK: { nm: ['', 'LCK Cup', 'LCK, rondas 1 y 2', 'LCK, rondas 3 y 4'],
    1: [rr('Grupos', 5, x => snake(x.ids, 2), { cross: 1, gn: ['Barón', 'Anciano'] }), br('Play-in', 'px6', x => { const [w, l] = x.wl; return [w[2], w[3], w[4], l[1], l[2], l[3]] }), br('Playoffs', 'de6c', x => { const [w, l] = x.wl; return [w[0], w[1], l[0], ...x.o[1].slice(0, 3)] })],
    2: [rr('Liguilla', 18, all, { legs: 2 }), br('Camino al MSI', 'koth', x => x.o[0].slice(0, 6))],
    3: [rr('Leyenda y Ascenso', 10, x => { const p = x.prev || x.ids; return [p.slice(0, 5), p.slice(5)] }, { legs: 2, carry: 1, gn: ['Leyenda', 'Ascenso'] }), br('Play-in', 'lckpi', x => [x.g[0][4], ...x.g[1].slice(0, 3)]), br('Playoffs', 'de6c', x => [...x.g[0].slice(0, 4), ...x.o[1].slice(0, 2)])] },
  LPL: { nm: ['', 'LPL, split 1', 'LPL, split 2', 'LPL, split 3'],
    1: [rr('Grupos', 10, x => [x.ids.slice(0, 6), x.ids.slice(6, 11), x.ids.slice(11)], { legs: 2, gn: ['Ascenso', 'Perseverancia', 'Nirvana'] }), br('Knights Rivals', 'px8', x => [...x.g[0].slice(4), ...x.g[1], x.g[2][0]]), br('Playoffs', 'de8', x => [...x.g[0].slice(0, 4), ...x.o[1].slice(0, 4)])],
    2: [rr('Grupos', 14, x => [x.ids.slice(0, 8), x.ids.slice(8)], { legs: 2, gn: ['Ascenso', 'Nirvana'] }), br('Knights Rivals', 'px8', x => [...x.g[0].slice(4), ...x.g[1].slice(0, 4)]), br('Playoffs', 'de8', x => [...x.g[0].slice(0, 4), ...x.o[1].slice(0, 4)])] },
  LEC: { nm: ['', 'LEC, invierno', 'LEC, primavera', 'LEC, verano'], 1: [rr('Liguilla', 9, all), br('Playoffs', 'de6a', x => x.o[0].slice(0, 6))] },
  LCS: { nm: ['', 'LCS Lock-In', 'LCS, primavera', 'LCS, verano'], 1: [{ k: 'sw', n: 'Fase suiza', R: 3, bo: 3, sd: x => x.ids }, br('Playoffs', 'de6a', x => x.o[0].slice(0, 6))], 2: [rr('Liguilla', 7, all), br('Playoffs', 'de6a', x => x.o[0].slice(0, 6))], 3: [rr('Liguilla', 7, all), br('Playoffs', 'de6g', x => x.o[0].slice(0, 6))] },
  CBLOL: { nm: ['', 'Copa CBLOL', 'CBLOL, split 1', 'CBLOL, split 2'], 1: [rr('Liguilla', 7, all, { bo: 1 }), br('Play-in', 'cbpi', x => x.o[0].slice(4), { bo: 3 }), br('Playoffs', 'de6g', x => [...x.o[0].slice(0, 4), ...x.o[1].slice(0, 2)])], 2: [rr('Liguilla', 7, all), br('Playoffs', 'de6g', x => x.o[0].slice(0, 6))] },
  DOM: { nm: null, 1: [rr('Grupos', 5, x => snake(x.ids, 2), { bo: 1 }), br('Playoffs', 'se6', x => [x.g[0][0], x.g[1][0], x.g[0][1], x.g[1][1], x.g[0][2], x.g[1][2]], { bo: (r, R) => r === R - 1 ? 5 : 3 })] },
  LCP: { nm: ['', 'LCP, split 1', 'LCP, split 2', 'LCP, split 3'], 1: [rr('Play-in', 3, x => snake(x.pi, 2), { bo: 1 }), rr('Liguilla', 7, x => [[...x.dir, x.g[0][0], x.g[1][0]]], { bo: 1 }), br('Playoffs', 'de4', x => x.o[1].slice(0, 4), { bo: (r) => r === 0 ? 3 : 5 })], 2: [br('Playoffs', 'de8', x => [...x.dir, ...x.pi].slice(0, 8), { bo: r => r < 2 ? 3 : 5 })] },
  T2: { nm: null, 1: [rr('Liguilla', 0, all, { legs: 2, bo: 1 }), br('Playoffs', 'se6', x => x.o[0].slice(0, 6), { bo: (r, R) => r === R - 1 ? 5 : 3 })] },
  FS: { 1: [br('Grupos', 'gsl', x => x.ids, { g: 2 }), br('Eliminatorias', 'se4', x => [x.g[0][0], x.g[1][0], x.g[0][1], x.g[1][1]])] },
  MSI: { 1: [br('Play-in', 'de4', x => x.pi), br('Cuadro final', 'de8', x => [...x.dir, x.o[0][0]])] },
  WO: { 1: [br('Play-in', 'de4', x => x.pi), { k: 'sw', n: 'Fase suiza', R: 5, bo: 1, wl: 3, sd: x => [...x.dir, x.o[0][0]] }, br('Eliminatorias', 'se8', x => x.o[1].slice(0, 8))] },
  EM1: { 1: [br('Grupos', 'gsl', x => x.ids, { g: 4, bo: 3 }), br('Eliminatorias', 'se8', x => x.o[0].slice(0, 8), { bo: r => r ? 5 : 3 })] },
  EM2: { 1: [br('Grupos', 'gsl', x => x.ids, { g: 8, bo: 3 }), br('Eliminatorias', 'se16', x => x.o[0].slice(0, 16), { bo: r => r > 1 ? 5 : 3 })] },
  EM3: { 1: [br('Última oportunidad', 'px16', x => x.pi, { bo: 3 }), br('Grupos', 'gsl', x => [...x.dir, ...x.o[0].slice(0, 8)], { g: 8, bo: 3 }), br('Eliminatorias', 'se16', x => x.o[1].slice(0, 16), { bo: r => r > 1 ? 5 : 3 })] },
  PRO: { 1: [br('Promoción', 'pr', x => x.ids)] }
};
const defOf = C => { const f = FM[C.f]; return f[C.s] || f[2] && C.s === 3 && f[2] || f[1] };
const compName = C => C.nm;
// Orden de una tabla: series, diferencia de mapas y nivel
const byTb = tb => (a, b) => tb[b][0] - tb[a][0] || (tb[b][2] - tb[b][3]) - (tb[a][2] - tb[a][3]) || tb[b][2] - tb[a][2] || a - b;
function mkComp(id, f, s, ids, from, to, x = {}) {
  const C = { id, f, s, ids, y: G.year, s0: cur().s, from, to, st: [], r: 0, res: [], done: 0, big: 0, nm: id, ...x }, D = defOf(C); C.R = D.map(d => d.R || (d.gr ? rrLen(ids.length, d.legs) : 0)); C.T = sum(C.R); beginStage(C); G.C[id] = C; return C;
}
const rrLen = (n, legs) => (n % 2 ? n : n - 1) * (n > 9 ? 1 : legs);
function ctx(C) { const o = C.st.map(s => s.out), last = C.st.at(-1); const x = { ids: C.ids, prev: C.prev, pi: C.pi, dir: C.dir, o, g: C.st.filter(s => s.go).at(-1)?.go }; if (C.f === 'LCK' && C.s === 1 && C.st[0]?.go) { const [a, b] = C.st[0].go, w = q => sum(q.map(t => C.st[0].tb[t][0])); x.wl = w(a) >= w(b) ? [a, b] : [b, a] } return x }
function sched(ids, legs) { let a = shuf(ids); if (a.length % 2) a.push(-1); const n = a.length, R = []; for (let r = 0; r < n - 1; r++) { const m = []; for (let i = 0; i < n / 2; i++) { const x = a[i], y = a[n - 1 - i]; if (x >= 0 && y >= 0) m.push(r % 2 ? [y, x] : [x, y]) } R.push(m); a = [a[0], a[n - 1], ...a.slice(1, n - 1)] } return legs > 1 ? R.concat(R.map(m => m.map(([x, y]) => [y, x]))) : R }
function beginStage(C) {
  const d = defOf(C)[C.st.length], x = ctx(C), S = { k: d.k, n: d.n, r: 0, tb: {} }; const nt = t => S.tb[t] = [0, 0, 0, 0];
  if (d.k === 'rr') {
    S.gr = d.gr(x); S.gn = d.gn; S.gr.flat().forEach(nt); if (d.carry && C.ptb) S.gr.flat().forEach(t => { if (C.ptb[t]) S.tb[t] = C.ptb[t].slice() });
    if (d.cross) { const [a, b] = S.gr, n = a.length; S.sc = Array.from({ length: n }, (_, r) => a.map((t, i) => [t, b[(i + r) % n]])) } else { const q = S.gr.map(g => sched(g, g.length > 9 && d.R === 0 ? 1 : d.legs)); S.sc = Array.from({ length: Math.max(...q.map(z => z.length)) }, (_, r) => q.flatMap(z => z[r] || [])) }
  } else if (d.k === 'sw') { S.sd = d.sd(x); S.sd.forEach(nt); S.met = {} }
  else { const sd = d.sd(x); S.t = d.t; const g = d.g || 1; S.b = (g > 1 ? snake(sd, g) : [sd]).map(q => ({ sd: q, w: [], l: [], res: [] })) }
  C.st.push(S);
}
const tok = (b, t) => { const n = +t.slice(1) - 1; return t[0] === 'S' ? b.sd[n] : t[0] === 'W' ? b.w[n] : b.l[n] };
function roundMatches(C) {
  if (C.done) return []; const S = C.st.at(-1), d = defOf(C)[C.st.length - 1], R = C.R[C.st.length - 1], bo = typeof d.bo === 'function' ? d.bo(S.r, R) : d.bo, mk = (a, b, g, bb, x) => ({ a, b, bo: bb || bo, c: C.id, g, x });
  if (d.k === 'rr') return (S.sc[S.r] || []).map(([a, b]) => mk(a, b));
  if (d.k === 'sw') return (S.pr || (S.pr = swPair(S, d))).map(([a, b]) => mk(a, b, 0, d.wl && (S.tb[a][0] === 2 || S.tb[a][1] === 2) ? 3 : 0));
  return S.b.flatMap((b, g) => BR[S.t].r[S.r].map((m, x) => { const [p, q] = m.split(' '); return mk(tok(b, p), tok(b, q), g, 0, x) }));
}
function swPair(S, d) { let A = S.sd.filter(t => !d.wl || (S.tb[t][0] < 3 && S.tb[t][1] < 3)); A = shuf(A).sort((a, b) => S.tb[b][0] - S.tb[a][0]); const P = []; while (A.length > 1) { const a = A.shift(), m = S.met[a] || [], same = b => S.tb[a][0] === S.tb[b][0]; let j = A.findIndex(b => same(b) && !m.includes(b) && lgOf(a) !== lgOf(b)); if (j < 0) j = A.findIndex(b => same(b) && !m.includes(b)); if (j < 0) j = A.findIndex(b => !m.includes(b)); const b = A.splice(Math.max(0, j), 1)[0]; (S.met[a] = m).push(b); (S.met[b] = S.met[b] || []).push(a); P.push([a, b]) } return P }
const lgOf = t => G.T[t].lcp ? 'LCP' : G.T[t].l;
function compRec(m, s) {
  const C = G.C[m.c], S = C.st.at(-1), [x, y] = s, w = x > y ? m.a : m.b, l = x > y ? m.b : m.a; const lab = S.k === 'br' ? stN(S, m) : S.k === 'sw' ? `Suiza, ronda ${S.r + 1}` : `Jornada ${S.r + 1}`;
  C.res.push([m.a, m.b, x, y, C.st.length - 1, lab, m.g || 0]); if (S.k !== 'br') { const T = S.tb; T[m.a][2] += x; T[m.a][3] += y; T[m.b][2] += y; T[m.b][3] += x; T[w][0]++; T[l][1]++ } else { const b = S.b[m.g || 0]; b.w.push(w); b.l.push(l); b.res.push([m.a, m.b, x, y]) }
}
function compNext(C) {
  const S = C.st.at(-1); S.r++; C.r++; S.pr = null; if (S.r < C.R[C.st.length - 1]) return;
  if (S.k === 'rr') { S.go = S.gr.map(g => g.slice().sort(byTb(S.tb))); S.out = S.go.length === 1 ? S.go[0] : S.gr.flat().sort(byTb(S.tb)); if (S.go.length > 1 && (C.f === 'LPL' || C.f === 'LCK' && C.s === 3)) S.out = S.go.flat() }
  else if (S.k === 'sw') S.out = S.sd.slice().sort((a, b) => S.tb[b][0] - S.tb[a][0] || S.tb[a][1] - S.tb[b][1] || byTb(S.tb)(a, b));
  else { S.go = S.b.map(b => BR[S.t].o.split(' ').map(t => tok(b, t))); S.out = S.go.length === 1 ? S.go[0] : S.go[0].flatMap((_, i) => S.go.map(g => g[i])); if (S.go.length === 1) delete S.go }
  if (C.st.length === 1 && S.k !== 'br' && C.lg && C.lg === G.T[G.my].l) bestFive(C);
  if (C.st.length < defOf(C).length) beginStage(C); else { C.done = 1; const f = []; for (let i = C.st.length - 1; i >= 0; i--) for (const t of C.st[i].out) if (!f.includes(t)) f.push(t); for (const t of C.ids || []) if (!f.includes(t)) f.push(t); C.rk = f; compDone(C) }
}
const inPhase = C => C.ph === cur().k + cur().s, now = () => cur().w * 3 + G.slot;
const dueRound = C => !C.done && inPhase(C) && now() >= C.from + Math.floor(C.r * (C.to - C.from) / C.T);
const liveComps = () => Object.values(G.C).filter(dueRound);
const matches = () => liveComps().flatMap(roundMatches);
const myMatch = () => matches().find(m => m.a === G.my || m.b === G.my) || null;
const matchTag = m => { const C = G.C[m.c], S = C.st.at(-1); return `${C.nm}, ${S.n.toLowerCase()}${S.k === 'br' ? ': ' + stN(S, m).toLowerCase() : S.k === 'sw' ? `, ronda ${S.r + 1}` : `, jornada ${S.r + 1}`}` };
const isKO = m => G.C[m.c].st.at(-1).k === 'br';
// ---------- Fases del año ----------
const rkLast = l => { const L = G.L[l]; return (L.rk || L.ids).filter(t => L.ids.includes(t)).concat(L.ids.filter(t => !(L.rk || L.ids).includes(t))) };
const conFin = C => { const d = defOf(C).at(-1); return d.k === 'br' && /final/i.test(BR[d.t].l.at(-1)) };
function startSplit(s) {
  if (G.sad) { G.sad = 0; G.syn = clamp(G.syn + 8, 0, 100); mail('El vestuario ha hecho piña', 'Perder aquella final os ha unido. Empezáis el split con más sinergia.', null, 'jug') }
  G.C = {}; const W = s === 1 ? 27 : 30, ph = 'sp' + s;
  for (const l of LEAGUES) { const L = G.L[l.id], ids = rkLast(l.id), f = FM[l.id] ? l.id : l.dom ? 'DOM' : 'T2', nm = FM[f].nm?.[s] && !G.orig ? FM[f].nm[s] : `${l.n}, ${SPN[s]}`; const C = mkComp(l.id, f, s, ids, 0, l.dom ? 13 : W, { ph, nm, lg: l.id, prev: L.rkReg, ptb: L.ptb }); if (l.tier === 1 && ids.includes(G.my) && conFin(C)) sedeMail(nm) }
  setObj(); if (G.wk) patchNow();
}
function startLCP() { // las tres ligas nacionales alimentan la LCP
  const s = cur().s, r = l => G.L[l].rk, [v, p, j, o] = ['VCS', 'PCS', 'LJL', 'LCO'].map(r), ph = 'sp' + s, nm = !G.orig ? FM.LCP.nm[s] : `${LI.LCP.n}, ${SPN[s]}`; let dir, pi; const lcp = G.T.filter(t => t.lcp).map(t => t.i);
  if (s === 1) { dir = [v[0], v[1], p[0], p[1], j[0], j[1]]; const rest = lcp.filter(t => !dir.includes(t)); const pool = [...rest, v[2], p[2], j[2], o[0], v[3], v[4], p[3], o[1]]; pi = [...new Set(pool)].filter(t => !dir.includes(t)).slice(0, 8) } else { dir = [v[0], p[0], j[0], v[1]]; pi = [p[1], v[2], j[1], o[0]] }
  const C = mkComp('LCP', 'LCP', s, [...dir, ...pi], s === 1 ? 13 : 17, s === 1 ? 27 : 29, { ph, nm, lg: 'LCP', dir, pi, big: 1 }); if (C.ids.includes(G.my)) mail(`Clasificados para la ${LI.LCP.n}`, 'Vuestro puesto en la liga nacional os mete en la competición grande del Pacífico, con plazas para los torneos internacionales.'), sedeMail(nm);
}
function startInt() {
  const s = cur().s, q = (l, i) => G.L[l].rk[i], ph = 'in' + s, W = cur().W * 3, R6 = ['LCK', 'LPL', 'LEC', 'LCS', 'CBLOL', 'LCP']; G.C = {}; const o = (id, f, ids, x) => mkComp(id, f, 1, ids, 0, W - 1, { ph, nm: TN[id], ...x });
  if (s === 1) o('FS', 'FS', [q('LCK', 0), q('LPL', 0), q('LEC', 0), q('LCS', 0), q('CBLOL', 0), q('LCP', 0), q('LCK', 1), q('LPL', 1)], { big: 1, pz: 250 }), sedeMail(TN.FS);
  if (s === 2) { let w = G.fsw || 'LPL'; if (w === 'CBLOL') w = 'LPL'; const pi = ['LCK', 'LPL', 'LEC', 'LCS', 'LCP'].filter(l => l !== w).map(l => q(l, 1)), dir = [...R6.map(l => q(l, 0)), q(w, 1)]; o('MSI', 'MSI', [...dir, ...pi], { dir, pi, big: 1, pz: 500 }); sedeMail(TN.MSI) }
  if (s === 3) {
    G.L.LPL.rk = lplSeeds(); const n = { LCK: 3, LPL: 3, LEC: 3, LCS: 3, LCP: 3, CBLOL: 2 }, [a, b] = G.msiR || ['LCK', 'LPL']; n[a]++; n[b === a ? (a === 'LCK' ? 'LPL' : 'LCK') : b]++; const pi = R6.filter(l => l !== a && n[l] >= 3).slice(0, 4).map(l => q(l, n[l] - 1)); if (pi.length < 4) pi.push(q(a, n[a] - 1)); const A = []; for (let i = 0; i < 4; i++) for (const l of R6) if (i < n[l] && !pi.includes(q(l, i))) A.push(q(l, i));
    const dir = A.slice(0, 15); o('WO', 'WO', [...dir, ...pi], { dir, pi, big: 1, pz: 1500 }); sedeMail(TN.WO);
  }
  const E = LEAGUES.filter(l => l.em), nm = `${TN.EM} de ${SPN[s]}`, r = i => E.map(l => q(l.id, i)); const x = { nm, pz: 60 };
  if (s === 1) o('EM', 'EM1', [...r(0), ...['LFL', 'LES', 'PRM'].map(l => q(l, 1))], x); if (s === 2) o('EM', 'EM2', [...r(0), ...r(1), ...E.slice(0, 6).map(l => q(l.id, 2))], x);
  if (s === 3) { const dir = [...r(0), ...r(1).slice(0, 11)], pi = [...r(1).slice(11), ...r(2), q('LFL', 3)].slice(0, 16); o('EM', 'EM3', [...dir, ...pi], { ...x, dir, pi }) }
  if (G.C.EM?.ids.includes(G.my)) sedeMail(nm); for (const C of Object.values(G.C)) if (C.ids.includes(G.my)) mail(`Clasificados para ${C.nm}`, C.pi?.includes(G.my) ? 'Empezáis en la fase previa: hay que ganarse el sitio en el cuadro principal.' : 'Entráis directos en la fase principal. A preparar rivales de otras ligas.');
}
function lplSeeds() { const L = G.L.LPL; return [L.rk[0], ...L.rk.slice(1).sort((a, b) => (L.pts[b] || 0) - (L.pts[a] || 0))] }
function startPro() { // solo se juegan la plaza los equipos invitados de LCS y CBLOL
  G.C = {}; for (const [l, fs] of [['LCS', ['NACL', 'LRN']], ['CBLOL', ['CD', 'LRS']]]) { const g = G.L[l].ids.find(t => G.T[t].gst); if (g === undefined) continue; const c = fs.flatMap(f => { const A = G.L[f]; return A.ids.filter(t => !G.T[t].ac).sort((a, b) => (A.pts[b] || 0) - (A.pts[a] || 0)).slice(0, 1) }); mkComp('PR' + l, 'PRO', 1, [c[0], c[1], g], 0, 2, { ph: 'pro0', nm: `Promoción a ${LI[l].n}`, up: l }); if ([...c, g].includes(G.my)) mail(`Promoción a ${LI[l].n}`, g === G.my ? 'Sois equipo invitado, así que os jugáis la plaza contra el mejor aspirante regional.' : 'Os jugáis la plaza de equipo invitado: primero contra el otro aspirante y después contra el que la defiende.') }
}
// Al terminar cualquier competición
function compDone(C) {
  finMvp(C); const F0 = G.T[G.my].f; arcPut(C); if (C.lg && C.lg === G.T[G.my].l && C.s === 3) seasonMvp(C);
  const w = C.rk[0], me = C.rk.indexOf(G.my), T1 = C.big || C.lg && LI[C.lg].tier === 1; if (T1 || C.id === 'EM') { news(`${G.T[w].n} gana ${C.nm}`); G.champs.unshift([G.year, C.nm, w]); G.champs.length = Math.min(60, G.champs.length) }
  if (T1 || C.id === 'EM' || w === G.my) for (const p of lineup(w)) if (p) (p.pal = p.pal || []).push([G.year, C.nm, G.T[w].n]);
  if (C.lg) { const L = G.L[C.lg]; L.rk = C.rk; L.rkReg = C.st[0].out; L.ptb = C.st[0].tb; if (C.lg !== 'LCP') C.rk.forEach((t, i) => L.pts[t] = r1((L.pts[t] || 0) + ([10, 7, 5, 4, 3, 2, 1][i] || 0) * [0, 1, 1.5, 2][C.s])) }
  if (C.id === 'FS') G.fsw = lgOf(w); if (C.id === 'MSI') { const a = lgOf(w), b = C.rk.map(lgOf).find(l => l !== a); G.msiR = [a, b] }
  if (C.pz) C.rk.slice(0, 4).forEach((x, i) => fanUp(G.T[x], [1.12, 1.07, 1.04, 1.04][i])); if (C.up) return proDone(C); if (me < 0) return;
  const main = C.lg === G.T[G.my].l, t1 = tierOf(G.T[G.my]) === 1; let pz = purseOf(C, me), ex = 0; if (pz) pay(pz, 'Premios');
  G.mgr.hist.unshift([G.year, C.nm, me === 0 ? 'Campeón' : `${me + 1}.º`, G.T[G.my].t]); if (me === 0) { const p0 = r1(estP() - TPT(C.nm)); G.rch = (G.rch || 0) + 1; G.mgr.tit.push([G.year, C.nm]); fanUp(G.T[G.my], 1.12); addRep(C.id === 'WO' ? 6 : C.pz ? 4 : 1.8); post('win', C.nm); for (const c of G.sp) if (c.ti) { pay(c.ti, 'Patrocinios'); ex += c.ti } titleRec(C, pz, ex, F0); campEco(C, p0) } else { if (G.rch > 1) news(`Se acaba la racha: ${G.T[G.my].n} se queda en ${G.rch} títulos seguidos`); G.rch = 0; if (G.bon?.c === C.id) G.bon = null }
  const ok = !main || me + 1 <= G.obj.pos; if (main) G.conf = clamp(G.conf + (ok ? 14 + (me === 0 ? 10 : 0) : -14 - (me + 1 - G.obj.pos) * 3), 0, 100); else if (me < 4) G.conf = clamp(G.conf + 12, 0, 100);
  for (const c of G.sp) if ((c.g[0] === 'pos' && main && me + 1 <= c.g[1]) || (c.g[0] === 'int' && C.pz)) { pay(c.bo, 'Patrocinios'); mail(`${c.n} paga su bonus`, `Objetivo cumplido (${goalTxt(c.g)}): ${eur(c.bo)}.`) }
  mail(me === 0 ? `Campeones: ${C.nm}` : `${me + 1}.º en ${C.nm}`, `${main ? (ok ? 'Objetivo cumplido' : 'Objetivo no cumplido') + ': ' + objTxt() + '. ' : ''}${pz ? `Premio: ${eur(pz)}. ` : ''}La clasificación final cuenta los playoffs.`); jobOffers(ok ? 2 : 1); G.press = me === 0 ? 'title' : me > G.obj.pos ? 'fail' : G.press;
}
function proDone(C) { const w = C.rk[0], g = C.ids[2]; if (w === g) return; const a = G.T[w], b = G.T[g]; swapSlots(a, b); a.gst = 1; b.gst = 0; a.f = r2(Math.max(a.f * 1.6, 80)); news(`${a.n} gana la plaza de invitado en ${LI[a.l].n}`); if (w === G.my) { G.mgr.tit.push([G.year, `Plaza en ${LI[a.l].n}`]); addRep(5); pay(300, 'Premios'); mail(`¡Estáis en ${LI[a.l].n}!`, 'Entráis como equipo invitado. Cada año la defenderéis en la promoción.') } if (g === G.my) mail(`Perdéis la plaza en ${LI[C.up].n}`, `Volvéis a ${LI[b.l].n}.`) }
function swapSlots(a, b) { const la = a.l, lb = b.l, A = G.L[la], B = G.L[lb], ia = A.ids.indexOf(a.i), ib = B.ids.indexOf(b.i); A.ids[ia] = b.i; B.ids[ib] = a.i; a.l = lb; b.l = la;[A.rk, A.rkReg].forEach(r => r && r.forEach((t, i) => t === a.i && (r[i] = b.i)));[B.rk, B.rkReg].forEach(r => r && r.forEach((t, i) => t === b.i && (r[i] = a.i))) }
