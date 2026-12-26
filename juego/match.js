// Draft y partida: asignación de campeones, simulación minuto a minuto y movimiento en el mapa
const masOf = (p, c, r = p.r) => { const m = p.ch.find(x => x[0] === c); return (m ? m[1] : 50 + afin(p, c)) - (CH[c].rs.includes(r) ? 0 : 26) - (p.r === r ? 0 : 10) };
const cScore = (p, c, r = p.r) => (masOf(p, c, r) - 75) / 9 + [-1.6, 0, 1.2, 2.6][G.tier[c]] + difM(c, masOf(p, c, r));
const PERM = (() => { const o = [], f = (a, r) => r.length ? r.forEach((x, i) => f([...a, x], r.filter((_, j) => j !== i))) : o.push(a); f([], [0, 1, 2, 3, 4]); return o })();
// mejor reparto de picks (1 a 5) entre las cinco posiciones
function assign(L, picks) { let b = null, bs = -1e9; const n = picks.length, seen = new Set(); for (const P of PERM) { const q = P.slice(0, n), k = q.join(); if (seen.has(k)) continue; seen.add(k); let s = 0; for (let i = 0; i < n; i++) s += cScore(L[q[i]], picks[i], q[i]) + (CH[picks[i]].rs.includes(q[i]) ? 0 : -9); if (s > bs) { bs = s; b = q } } const D = Array(5).fill(null); picks.forEach((c, i) => D[b[i]] = c); return { D, s: bs, ok: picks.every((c, i) => CH[c].rs.includes(b[i])) } }
const CP = D => { const c = D.filter(x => x != null).map(x => CH[x]); return { tank: sum(c.map(x => x.t)), cc: sum(c.map(x => x.c)), ap: c.filter(x => x.d !== 'A').length, ad: c.filter(x => x.d !== 'M').length } };
function compVal(D) { const q = CP(D), c = D.filter(x => x != null).map(x => CH[x]); let v = 0; const w = []; if (!q.tank) { v -= 1; w.push('Falta alguien que aguante delante') } else if (q.tank >= 2 && q.tank <= 5) v += .5; if (q.cc < 3) { v -= .8; w.push('Poco control para iniciar') } else v += .3; if (!q.ap) { v -= 1; w.push('Sin daño mágico: se comprarán armadura') } if (!q.ad) { v -= .7; w.push('Sin daño físico') } const S = synL(D); v += synV(S); for (const s of S.slice(0, 2)) if (s.v >= .5) w.push(`Buena pareja: ${CH[s.a].n} y ${CH[s.b].n}`); if (c.length > 3 && !c.some(x => x.f.eng)) { v -= .4; w.push('Nadie para iniciar las peleas') } return { v, w } }
function draftVal(L, D, E, sty) { let v = compVal(D).v; for (let r = 0; r < 5; r++) { v += cScore(L[r], D[r], r) * .42; const a = CH[D[r]].y, b = CH[E[r]].y; v += BEATS[a] === b ? .45 : BEATS[b] === a ? -.45 : 0 } for (const [a, b] of HARD) { if (D.includes(a) && E.includes(b)) v += .4; if (E.includes(a) && D.includes(b)) v -= .4 } v += cruV(cruL(D, E)) - cruV(cruL(E, D)); const n = sum(D.map(c => CH[c].y === sty ? 1 : CH[c].y2 === sty ? .5 : 0)); return v + (n >= 3 ? 1.5 : n >= 2 ? .5 : n < 1 ? -.8 : 0) }
const PH = { E: [3.5, 0, -4], S: [-3.5, 0, 4.5], T: [-1, 2, 0], L: [0, 1.5, 0], P: [1.5, 1, -1.5] };
const DRK = ['infernal', 'de montaña', 'de océano', 'de nubes', 'hextech', 'quimtech'], NM = () => G.orig ? { b: 'Coloso', h: 'Ariete', l: 'Enjambre', a: 'Guardián Mayor' } : { b: 'Barón Nashor', h: 'Heraldo', l: 'Larvas del Vacío', a: 'Dragón Anciano' };
// El draft ayuda, pero tiene tope: nunca pasa de un 65 % entre equipos igualados
const draftEff = (d, rp = 0) => 2.7 * Math.tanh((d * .8 + rp) / 2.7);
function mkGame(A, B, da, db, sa, sb, sA, sB, side) {
  const va = draftVal(A, da, db, sa), vb = draftVal(B, db, da, sb), rp = BEATS[sa] === sb ? 1.4 : BEATS[sb] === sa ? -1.4 : 0, pl = () => [0, 1, 2, 3, 4].map(() => ({ k: 0, d: 0, a: 0, cs: 0, g: 500, lv: 1, dead: 0, dmg: 0 }));
  return { m: 0, g: 0, side, D: sA - sB + draftEff(va - vb, rp) + difK(), va: r1(va), vb: r1(vb), rp, sa, sb, A, B, da, db, k: [0, 0], tw: [0, 0], dr: [0, 0], dk: [[], []], ba: [0, 0], el: [0, 0], hr: [0, 0], vg: [0, 0], pl: [pl(), pl()], ph: [phOf(da), phOf(db)], rh: [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], lt: [[0, 0, 0], [0, 0, 0]], pq: [[0, 0, 0], [0, 0, 0]], h: [0], ev: [], end: 0, w: 0, bo: 0, nd: 6, nb: 22 };
}
// Cada minuto decide qué pasa y quién participa. El oro sale solo de lo que se ve: súbditos, bajas, placas, torres y objetivos
const CSR = [[9.8, 9], [8.5, 7], [10.4, 9.4], [10.2, 10.8], [1.5, .8]], LNR = { top: 0, mid: 2, bot: 3 }, LNS = ['top', 'mid', 'bot'], DTH = lv => .16 + lv * .042;
const FO = { top: [0, 1], mid: [2, 1, 4], bot: [3, 4, 1], jg: [1, 2] }, sig = x => 1 / (1 + Math.exp(-x));
const vivos = (g, s, f = .5) => [0, 1, 2, 3, 4].filter(r => !(g.pl[s][r].dead > g.m - 1 + f)), oro = (g, e, s, r, x) => { g.pl[s][r].g += x; (e.gd = e.gd || []).push([s, r, x]) }, oroT = (g, e, s, x) => { for (let r = 0; r < 5; r++) oro(g, e, s, r, x / 5) };
const pesa = (L, w) => { let q = rnd() * sum(L.map(w)); for (const r of L) if ((q -= w(r)) < 0) return r; return L.at(-1) };
const KW = { A: 1.25, D: 1.1, S: .75, T: .75 };
// Definitivas: a partir del nivel 6, y con un par de minutos de espera que bajan con el nivel
const rOk = (g, s, r) => g.pl[s][r].lv > 5 && (g.rh?.[s][r] || 0) <= g.m, rN = (g, s, L) => L.filter(r => rOk(g, s, r)).length, rUsa = (g, s, L, n) => L.filter(r => rOk(g, s, r)).slice(0, n).forEach(r => g.rh[s][r] = g.m + (g.pl[s][r].lv > 15 ? 2 : 3));
const VRB = { K: 'levanta', S: 'aturde', T: 'inmoviliza', A: 'arrastra', X: 'atrapa', D: 'duerme', M: 'asusta', E: 'empuja', L: 'frena' }, vrb = c => { const k = [...CH[c].kt[4]].find(x => VRB[x]); return k ? VRB[k] : '' };
// Cuenta una pelea ganada con las habilidades de quienes estaban allí
function relato(g, s, e, k) {
  const D = s ? g.db : g.da, X = s ? g.da : g.db, L = s ? g.B : g.A, V = s ? g.A : g.B, P = e.pt[s].filter(r => rOk(g, s, r)), [r, v] = e.kl[0], n = CH[D[r]].n; let S = null; for (const a of P) for (const b of e.pt[s]) if (a !== b) { const y = synAB(D[a], D[b]); if (y && y[0] >= .5 && (!S || y[0] > S[0])) S = [y[0], a, b] }
  const I = P.filter(q => CH[D[q]].f.eng && vrb(D[q])).sort((a, b) => CH[D[b]].f.hc - CH[D[a]].f.hc)[0];
  if (S && k > 1 && rnd() < .7) return `${L[S[1]].n} y ${L[S[2]].n} combinan ${CH[D[S[1]]].n} y ${CH[D[S[2]]].n}: ${k} bajas`;
  if (I != null && k > 1 && rnd() < .75) return I === r ? `${L[I].n} entra con la R de ${CH[D[I]].n}, ${vrb(D[I])} a ${k} y remata` : `${L[I].n} ${vrb(D[I])} a ${k} con la R de ${CH[D[I]].n} y ${L[r].n} remata`;
  if (k === 1 && I != null && I !== r && rnd() < .5) return `${L[I].n} ${vrb(D[I])} a ${V[v].n} con ${CH[D[I]].n} y ${L[r].n} lo remata`;
  if (k === 1 && CH[D[r]].ro[0] === 'A' && rnd() < .4) return `${L[r].n} aparece con ${n} y elimina a ${V[v].n}`; return ''
}
// Reparte las bajas de una jugada entre los que están allí. pt: participantes de cada equipo
function baja(g, s, n, at, f, pt, all) {
  const P = g.pl[s], Q = g.pl[1 - s], cs = s ? g.db : g.da, cv = s ? g.da : g.db, L = s ? g.B : g.A, vs = [], kl = [], e = { m: g.m, s, ty: 'kill', kl, as: [], at, f, pt, all }; let V = pt[1 - s].filter(r => !(Q[r].dead > g.m - 1 + f)); const K = pt[s].filter(r => !(P[r].dead > g.m - 1 + f)); if (!K.length) return null;
  while (vs.length < n && V.length) { const as = pt[s].some(r => CH[cs[r]].ro[0] === 'A'), v = pesa(V, r => [1.35, .72, 1, 1.15, 1.35][r] * (CH[cv[r]].t > 1 ? .85 : !CH[cv[r]].t && as && !CH[cv[r]].f.das ? 1.25 : 1) * (s && g.foc === r ? 1.3 : 1)); vs.push(v); V = V.filter(r => r !== v) }
  for (const v of vs) {
    const r = pesa(K, r => [2.3, 1.5, 2.45, 3.5, .45][r] * (KW[CH[cs[r]].ro[0]] || 1) * (!s && g.foc === r ? 1.35 : 1) * (1 + (ov(L[r]) - 70) / 60)), fb = !(g.k[0] + g.k[1]), rich = clamp((Q[v].g - P[r].g) * .16, 0, 400); P[r].k++; Q[v].d++; g.k[s]++; kl.push([r, v]); oro(g, e, s, r, (fb ? 400 : 300) + rich); P[r].dmg += ri(600, 1800);
    const as = K.filter(q => q !== r && rnd() < (q === 4 ? .92 : q === 1 ? .8 : .66)); as.forEach(q => { P[q].a++; e.as.push(q); oro(g, e, s, q, 150 / as.length) }); Q[v].dead = g.m - 1 + f + DTH(Q[v].lv)
  } return kl.length ? e : null
}
const pon = (g, out, e) => { out.push(e); g.ev.push(e); return e };
function torre(g, out, q, t, f, l) { // la siguiente torre en pie de una calle
  const E = g.lt[1 - q], op = [0, 1, 2].filter(i => E[i] < 3); if (!op.length) return null; let o = l != null && E[l] < 3 ? l : op.sort((a, b) => (E[a] - E[b]) + (rnd() - .5) * 1.7 - (g.ls[LNR[LNS[a]]] - g.ls[LNR[LNS[b]]]) * (q ? -.3 : .3))[0]; E[o]++; g.tw[q]++;
  const at = LNS[o], v = vivos(g, q, f), due = LNR[at], pr = v.includes(due) ? due : v[0], e = pon(g, out, { m: g.m, s: q, t: `${t} en ${at}`, ty: 'tower', ln: o, ti: E[o], at, f }); e.pt = [[], []]; e.pt[q] = v.filter(r => r === pr || (g.m < 14 ? FO[at].includes(r) && rnd() < .6 : rnd() < .75)); oroT(g, e, q, 420); for (const r of e.pt[q]) oro(g, e, q, r, 220 / e.pt[q].length); return e
}
// Efecto del plan por fases: 0,25 con uno nuevo y 1 con uno muy trabajado
const plF = (g, s, a, k) => g.gp?.[s][a] === k ? .25 + Math.min(100, g.gp[s].q[a]) / 133 : 0, plD2 = (g, a, k) => g.gp ? plF(g, 0, a, k) - plF(g, 1, a, k) : 0;
function plFin(g) { // fotos de cada fase y dudas cuando el plan está verde
  const m = g.m; if (m === 14 || m === 27) (g.sn = g.sn || {})[m === 14 ? 'i' : 'm'] = { k: g.k.slice(), tw: g.tw.slice(), dr: g.dr.slice(), hr: g.hr.slice(), ba: g.ba.slice(), g: g.g, r: [0, 1, 2, 3, 4].map(r => g.pl[0][r].g - g.pl[1][r].g) };
  const a = m === 5 ? 'i' : m === 17 ? 'm' : m === 29 ? 'f' : ''; if (!a || g.end || g.xq) return; const q = g.gp[0].q[a]; if (q < 48 && rnd() < (48 - q) / 55) { killEv(g, 1, 1, pick(['river', 'mid', 'jg'])); const e = g.xq?.at(-1); if (e?.kl) { e.t = `Dudas con el plan: cae ${g.A[e.kl[0][1]].n}`; (g.dud = g.dud || []).push(a) } }
}
function tick(g) {
  g.m++; const m = g.m, ph = m < 15 ? 0 : m < 28 ? 1 : 2, d = g.D + PH[g.sa][ph] * .7 - PH[g.sb][ph] * .7 + g.bo, out = [], sc = g.k[0] + g.k[1]; g.ls ||= [0, 0, 0, 0, 0]; g.mo = (g.mo || 0) * .82 + nrm() * .3;
  for (const s of [0, 1]) g.pl[s].forEach(p => { p.b0 = p.g; p.c0 = p.cs });
  // Fuerza del momento: nivel, dinámica, oro y mejoras. Con mucha ventaja cada vez pesa menos
  const bf = g.bf && g.bf.t >= m ? (g.bf.q ? -1 : 1) : 0, eb = g.eb && g.eb.t >= m ? (g.eb.q ? -1 : 1) : 0, fz = d * .056 + eb * .95 + g.mo + (g.ph ? (g.ph[0][ph] - g.ph[1][ph]) * .13 : 0) + .62 * Math.tanh(g.g / 9000) + bf * .4 + (!g.gp ? 0 : m < 15 ? plD2(g, 'i', 'inv') * .14 - plD2(g, 'i', 'esc') * .05 : m > 27 ? plD2(g, 'i', 'esc') * .13 : 0), up = f => vivos(g, 0, f).length - vivos(g, 1, f).length;
  // Súbditos y oro pasivo
  g.ls.forEach((v, r) => g.ls[r] = clamp(v * .95 + (ov(g.A[r]) - ov(g.B[r])) * .008 + d * .005 + nrm() * .14, -1.6, 1.6)); if (g.gp && m < 15) for (const [k, L] of [['top', [0]], ['mid', [2]], ['bot', [3, 4]]]) { const x = plD2(g, 'i', k); if (x) for (const r of [0, 2, 3, 4]) g.ls[r] += L.includes(r) ? x * .026 : -x * .007 }
  for (const s of [0, 1]) g.pl[s].forEach((p, r) => { const aus = clamp((p.dead || 0) - (m - 1), 0, 1), cs = m < 2 ? 0 : CSR[r][m > 15 ? 1 : 0] * (.86 + rnd() * .28) * (1 + (s ? -1 : 1) * g.ls[r] * .1 + (!s && g.foc != null ? r === g.foc ? .09 : -.02 : 0)) * (1 - aus) * (m === 2 ? .7 : 1); p.cs += cs; p.g += (m > 1 ? 122 : 20) + cs * (r === 1 ? 23.5 : 21.5) + (r === 4 && m > 2 ? 58 : 0) });
  const gana = x => rnd() < sig(x) ? 0 : 1, NMm = NM(), xq = g.xq || []; g.xq = null; for (const e of xq) { e.m = m; out.push(e); if (e.ty !== 'move') g.ev.push(e) }
  // ¿Hay objetivo este minuto?
  const O = g.nd === m ? g.al ? 'el' : 'dr' : g.nb === m ? 'ba' : m === 15 ? 'hr' : m === 7 ? 'vg' : null, OA = O === 'dr' || O === 'el' ? 'drake' : 'baron';
  let gan = null, dif = 0; const yaK = xq.find(e => e.ty === 'kill'); if (yaK) { gan = yaK.s; dif = yaK.kl.length }
  // Peleas
  if (!yaK && m > 1 && rnd() < (m < 4 ? .2 : m < 9 ? .45 : m < 15 ? .52 : m < 24 ? .42 : .47) * (g.ph && m < 15 ? 1 + (g.ph[0][0] + g.ph[1][0] - 5.6) * .12 : 1) * (g.gp && m < 15 ? 1 + .3 * (plF(g, 0, 'i', 'inv') + plF(g, 1, 'i', 'inv')) - .16 * (plF(g, 0, 'i', 'esc') + plF(g, 1, 'i', 'esc')) : 1) + (O && m > 12 ? .28 : 0)) {
    const a0 = vivos(g, 0, .56), a1 = vivos(g, 1, .56);
    if (a0.length && a1.length) {
      const gran = m > 13 && rnd() < (O ? .85 : .42) && a0.length > 2 && a1.length > 2, pq = g.gp && !O && !gran && rnd() < .45 ? g.gp[rnd() < .5 ? 0 : 1][m < 15 ? 'i' : 'm'] : '', pz = { top: 'top', mid: 'mid', bot: 'bot', inv: 'jg', caz: 'river' }[pq], s = gana(fz + (!g.gp ? 0 : m < 15 ? 0 : gran ? m > 27 ? plD2(g, 'f', 'tf') * .24 - plD2(g, 'f', 'sp') * .04 : 0 : m < 28 ? plD2(g, 'm', 'caz') * .36 : 0) + (a0.length - a1.length) * .5 + (g.rh ? (rN(g, 0, a0) - rN(g, 1, a1)) * .12 : 0)), at = gran ? O ? OA : pick(['mid', 'mid', 'river', 'river2', 'jg']) : O && m > 5 ? OA : pz ? pz : pick(m < 15 ? ['top', 'mid', 'bot', 'bot', 'jg'] : ['top', 'mid', 'bot', 'jg', 'river']);
      let pt; if (gran) pt = [a0, a1].map(A => A.filter(r => r !== 0 || rnd() < .75)); else { const Z = FO[at] || (at === 'drake' ? [1, 3, 4, 2] : at === 'baron' ? [1, 0, 2, 4] : [1, 2, 4]); pt = [a0, a1].map((A, t) => { const q = A.filter(r => Z.includes(r)); return t === s ? q : q.slice(0, 2 + (rnd() < .5 ? 1 : 0)) }); for (const t of [0, 1]) if (!pt[t].length) pt[t] = [pick(t ? a1 : a0)] }
      const mx = pt[1 - s].length, n = Math.min(mx, gran ? 1 + ri(0, 2) + (rnd() < .5 ? 1 : 0) + (rnd() < .2 ? 1 : 0) : 1 + (rnd() < (m < 14 ? .16 : .3) ? 1 : 0)), perd = Math.min(pt[s].length - 1, gran ? rnd() < .62 ? ri(1, Math.min(2, n)) : 0 : rnd() < .17 ? 1 : 0), f = O ? .5 : .52 + rnd() * .08;
      const e = baja(g, s, n, at, f, pt, gran), c = perd > 0 && baja(g, 1 - s, perd, at, f + .035, pt, gran);
      if (e) { const k = e.kl.length, [r, v] = e.kl[0], L = s ? g.B : g.A, V = s ? g.A : g.B, ch = CH[(s ? g.db : g.da)[r]].n; e.big = k > 2 || !sc ? 1 : 0; e.t = !sc ? `¡Primera sangre! ${L[r].n} caza a ${V[v].n}` : k === 1 ? pick([`${L[r].n} caza a ${V[v].n} con ${ch}`, at === 'jg' || at === 'river' ? `${L[r].n} pilla solo a ${V[v].n}` : `${L[r].n} gana el duelo a ${V[v].n}`, `Emboscada: cae ${V[v].n}`]) : k < 4 ? `Pelea ganada, ${k} bajas. ${L[r].n} brilla con ${ch}` : k === 4 ? `Cuatro muertos. ${L[r].n} arrasa con ${ch}` : `¡Ace! ${L[r].n} limpia la grieta con ${ch}`; if (sc && k < 4) { const t = relato(g, s, e, k); if (t) e.t = t } if (g.rh && m > 5) for (const t of [0, 1]) rUsa(g, t, pt[t], gran ? 5 : 1); pon(g, out, e); gan = s; dif = k - (c ? c.kl.length : 0) }
      if (c) { const [r, v] = c.kl[0]; c.t = c.kl.length > 1 ? `Se llevan ${c.kl.length} por delante antes de caer` : `${(s ? g.A : g.B)[r].n} se lleva a ${(s ? g.B : g.A)[v].n}`; pon(g, out, c) } if (dif <= 0) gan = null
    }
  }
  // Objetivos: solo si queda gente viva para hacerlos
  const obj = (k, fn, o, nec, val) => { const f = o.f, w = [vivos(g, 0, f), vivos(g, 1, f)]; let q = gana(fz * 1.1 + (!g.gp ? 0 : k === 'dr' && m > 13 && m < 30 ? plD2(g, 'm', 'dr') * .75 - plD2(g, 'm', 'he') * .15 : k === 'hr' || k === 'vg' ? plD2(g, 'm', 'he') * .65 : k === 'el' ? plD2(g, 'f', 'tf') * .4 - plD2(g, 'f', 'sp') * .15 : k === 'ba' && m > 24 ? plD2(g, 'f', 'ba') * .7 - plD2(g, 'f', 'sp') * .15 : 0) + (w[0].length - w[1].length) * .55 + (gan == null ? 0 : gan ? -.9 : .9)); if (g.fo?.k === k) { if (rnd() < .92) q = g.fo.q; g.fo = null } if (w[q].length < nec) q = 1 - q; if (w[q].length < nec) return null; const e = pon(g, out, { m, s: q, big: 1, ...o }); val(q, e); e.t = fn(q); e.pt = [[], []]; const Z = k === 'dr' ? [1, 4, 3, 2, 0] : k === 'ba' || k === 'el' ? [1, 4, 3, 2, 0] : [1, 0, 2, 4, 3]; e.pt[q] = Z.filter(r => w[q].includes(r)).slice(0, k === 'ba' || k === 'el' ? 5 : k === 'dr' ? m > 18 ? 4 : 3 : 3); return e };
  if (O === 'vg') obj('vg', () => NMm.l, { ty: 'grub', at: 'baron', f: .8 }, 1, (q, e) => { const n = rnd() < .62 ? 3 : 2; g.vg[q] += n; g.vg[1 - q] += 3 - n; oroT(g, e, q, 60); g.ls.forEach((v, r) => g.ls[r] = v + (q ? -.15 : .15)) });
  if (O === 'hr') { const e = obj('hr', () => `${NMm.h} en su poder`, { ty: 'herald', at: 'baron', f: .8 }, 2, (q, e) => { g.hr[q]++; oroT(g, e, q, 150) }); if (e) g.hp = { q: e.s, t: m + 1 } }
  if (O === 'dr') { const t = g.dk[0].length + g.dk[1].length > 1 ? (g.soul ??= ri(0, 5)) : ri(0, 5), e = obj('dr', q => `${g.dr[q]}.º dragón, ${DRK[t]}${g.dr[q] === 4 ? ': ¡Alma!' : ''}`, { ty: 'drake', at: 'drake', f: .82 }, 2, (q, e) => { g.dr[q]++; oroT(g, e, q, 150) }); if (e) { const q = e.s; g.dk[q].push(t); g.bo += q ? -.3 : .3; if (g.dr[q] === 4) { g.al = 1; g.bo += q ? -2.5 : 2.5 } g.nd = m + (g.al ? 6 : 5) } else g.nd = m + 1 }
  if (O === 'el') { const e = obj('el', () => `¡${NMm.a}! Rematan a quien baje de vida`, { ty: 'elder', at: 'drake', f: .84 }, 3, (q, e) => { g.el[q]++; oroT(g, e, q, 500) }); if (e) { g.eb = { q: e.s, t: m + 3 }; g.nd = m + 6 } else g.nd = m + 1 }
  if (O === 'ba') { const e = obj('ba', () => NMm.b, { ty: 'baron', at: 'baron', f: .85 }, 3, (q, e) => { g.ba[q]++; oroT(g, e, q, 1500) }); if (e) { g.bf = { q: e.s, t: m + 4 }; g.nb = m + 7 } else g.nb = m + 1 }
  // Placas (hasta el 14) y torres: caen cuando hay con quién tirarlas
  if (m > 4 && m < 15) for (const [l, r] of [[0, 0], [1, 2], [2, 3]]) if (rnd() < .2) { const q = gana(g.ls[r] * 2.2 + (gan == null ? 0 : gan ? -.5 : .5)); if (vivos(g, q, .7).includes(r) && g.lt[1 - q][l] === 0 && g.pq[1 - q][l] < 5) { g.pq[1 - q][l]++; const e = pon(g, out, { m, s: q, t: `Placa de torre en ${LNS[l]}`, ty: 'plate', at: LNS[l], ln: l, f: .7 + l * .02 }), v = l === 2 && vivos(g, q, .7).includes(4) ? [r, 4] : [r]; e.pt = [[], []]; e.pt[q] = v; v.forEach(x => oro(g, e, q, x, 130 / v.length)) } }
  const ob = out.some(e => e.at === 'baron' && e.ty !== 'kill' || e.ty === 'drake' || e.ty === 'elder');
  if (g.xt) { torre(g, out, g.xt.q, 'Torre', .7, g.xt.l); g.xt = null }
  else if (g.hp && g.hp.t === m) { if (vivos(g, g.hp.q, .75).length > 1) torre(g, out, g.hp.q, `${NMm.h}: torre`, .75, g.lt[1 - g.hp.q][1] ? null : 1); g.hp = null }
  else if (m > 10 && !(ob && m < 20)) {
    const lid = g.g > 0 ? 0 : 1, ven = Math.abs(g.g), df = up(.85); for (const q of [0, 1]) { const f = q ? -df : df, w = vivos(g, q, .85).length; if (!w) continue; const p = clamp((m > 13 ? .05 : .02) + (gan === q ? .1 + dif * .08 : 0) + Math.max(0, f) * .04 + (bf === (q ? -1 : 1) ? .34 : 0) + (eb === (q ? -1 : 1) ? .18 : 0) + (q === lid ? clamp(ven / 40000, 0, .16) + (m - 11) * .003 : 0) + (!g.gp ? 0 : m > 13 && m < 28 ? plF(g, q, 'm', 'he') * .026 : m > 27 ? plF(g, q, 'f', 'sp') * .07 : 0), 0, .92) * (gan === 1 - q ? .15 : 1) * (f < -1 ? .2 : 1); if (rnd() < p) { torre(g, out, q, q === lid || m < 14 ? 'Torre' : 'Torre robada', .84 + (ob ? .06 : 0)); if (w > 2 && (dif > 2 && gan === q || bf === (q ? -1 : 1) && rnd() < .3)) torre(g, out, q, 'Otra torre', .95); break } }
  }
  for (const s of [0, 1]) g.pl[s].forEach((p, r) => { p.lv = Math.min(18, Math.max(p.lv, Math.floor(1 + Math.pow(m, .84) * [.98, .92, 1, .84, .72][r]))); p.dmg += p.g * .035 * [1, .8, 1.3, 1.35, .45][r] });
  // El Nexo cae cuando hay una calle abierta y gente de sobra para entrar
  if (m > 19) { const f = .96, df = up(f); for (const q of (g.g > 0 ? [0, 1] : [1, 0])) { const ab = g.lt[1 - q].some(x => x > 2), dq = q ? -df : df, w = vivos(g, q, f).length, ld = (q ? -g.g : g.g) / 1000; if (g.end || w < 3 || !ab) continue; if (rnd() < clamp((dq > 1 ? .14 * dq : 0) + (gan === q ? .06 : 0) + (bf === (q ? -1 : 1) ? .12 : 0) + (eb === (q ? -1 : 1) ? .16 : 0) + clamp(ld * .014, -.1, .2) + (m - 31) * .012, 0, .95) * (dq < 0 ? .15 : 1) || m > 54) { g.end = 1; g.w = q; g.tw[q] += 2; const e = pon(g, out, { m, s: q, t: 'Cae el Nexo', ty: 'nexus', at: 'nexus', big: 1, f }); e.pt = [[], []]; e.pt[q] = vivos(g, q, f) } } if (m > 58 && !g.end) { g.end = 1; g.w = g.g > 0 ? 0 : 1; g.tw[g.w] += 2; const e = pon(g, out, { m, s: g.w, t: 'Cae el Nexo', ty: 'nexus', at: 'nexus', big: 1, f }); e.pt = [[], []]; e.pt[g.w] = vivos(g, g.w, f) } }
  g.g = goldOf(g, 0) - goldOf(g, 1); g.h.push(Math.round(g.g)); g.mo = clamp(g.mo + (gan == null ? 0 : gan ? -.05 : .05), -1.2, 1.2); out.sort((a, b) => (a.f || 0) - (b.f || 0)); g.last = out; if (g.gp) plFin(g); return out
}
const goldOf = (g, s) => sum(g.pl[s].map(p => p.g)), itemsOf = p => clamp(Math.floor((p.g - 500) / 2600), 0, 6);
// ---------- Decisiones: saltan según lo que pasa en la partida ----------
function killEv(g, s, n, at) { // bajas que deja una decisión: pasan al empezar el minuto siguiente
  g.m++; const f = .5, a = [vivos(g, 0, f), vivos(g, 1, f)], Z = FO[at] || (n > 1 ? [0, 1, 2, 3, 4] : [1, 2, 4, 3]), pt = a.map(A => { const q = A.filter(r => Z.includes(r)); return q.length ? q : A }), sc = g.k[0] + g.k[1], e = pt[0].length && pt[1].length ? baja(g, s, n, at, f, pt, n > 1) : null; g.m--; if (!e) return;
  const L = s ? g.B : g.A, V = s ? g.A : g.B, [r, v] = e.kl[0]; e.big = e.kl.length > 1 || !sc ? 1 : 0; e.t = e.kl.length > 1 ? `La jugada deja ${e.kl.length} bajas. ${L[r].n} remata` : `${L[r].n} acaba con ${V[v].n}`; (g.xq = g.xq || []).push(e)
}
function callNow(g, lv) {
  const m = g.m, nc = g.nc || 0; if (g.end || m < 5 || m > 44 || m - (g.lc ?? -9) < 5 || nc >= 6) return null;
  const N = NM(), D = G.orig ? 'guardián' : 'dragón', al = s => [0, 1, 2, 3, 4].filter(r => !(g.pl[s][r].dead > m + .5)), my = al(0), th = al(1), up = my.length - th.length, K = (g.last || []).filter(e => e.ty === 'kill'), won = sum(K.filter(e => !e.s).map(e => e.kl.length)), lost = sum(K.filter(e => e.s).map(e => e.kl.length)), gd = g.g, C = [], dn = r => g.B[r].n, mn = r => g.A[r].n;
  const O = (n, a, r, k, f, at, b = 0, fi = 0) => ({ n, a, r, k, f, at, b, fi }), add = (w, t, ...o) => C.push({ w, t, o }), muerto = [0, 1, 2, 3, 4].find(r => g.pl[1][r].dead > m + .5);
  if (m === g.nb - 1 || m > 21 && g.nb - m === 1) add(9, muerto !== undefined ? `${dn(muerto)} ha caído y sale el ${N.b}. ¿Vamos?` : gd < -3500 ? `Van por delante y sale el ${N.b}. ¿Qué hacemos?` : `En un minuto sale el ${N.b}. ¿Qué hacemos?`, O(`Pelear por el ${N.b}`, 3, 1, 750, 'ba', 'baron', -.1, 1), gd < -2500 ? O(`Entrar a robarlo con ${mn(1)}`, 1, 1, 420, 'ba', 'baron', -.75) : O('Tenderles una emboscada en el río', 1, 2, 700, 'kill2', 'river', -.2, 1), O('Cederlo y presionar otra calle', 2, 0, 330, 'tower', 'bot', .25));
  if (g.al && m === g.nd - 1) add(9.5, `${gd < -3000 ? 'Vais por detrás' : gd > 3000 ? 'Vais por delante' : 'Está igualada'} y sale el ${N.a}. Quien se lo lleve puede ganar. ¿Qué hacemos?`, O(`Ir los cinco a por el ${N.a}`, 3, 3, 950, 'el', 'drake', -.05, 1), O('Emboscarlos antes de que lleguen', 1, 2, 800, 'kill2', 'river2', -.2, 1), O('Cederlo y cambiarlo por torres', 2, 0, 420, 'tower', 'top', .15));
  if (!g.al && m === g.nd - 1 && (Math.max(...g.dr) > 2 || rnd() < .4)) { const punto = g.dr[1] === 3 ? 'Si se lo llevan, tienen el alma. ' : g.dr[0] === 3 ? 'Es punto de alma para nosotros. ' : ''; add(punto ? 8.5 : 6, `${punto}${muerto !== undefined ? `${dn(muerto)} está muerto. ¿Vamos al ${D}?` : `Sale el ${g.dr[0] + g.dr[1] + 1}.º ${D}. ¿Lo peleamos?`}`, O(`Ir todos al ${D}`, 3, 4, m > 20 ? 620 : 380, 'dr', 'drake', -.05, 1), O('Llegar antes y ganar la visión', 4, 4, 200, 'dr', 'drake', .1), O('Cederlo y buscar torres arriba', 2, 0, 260, 'tower', 'top', .15)) }
  if (m === 14 && rnd() < .7) add(5, `Se acerca el ${N.h}. ¿A quién ayudamos?`, O(`Pelear el ${N.h}`, 3, 1, 420, 'hr', 'baron', 0, 1), O(`Dejarlo y jugar para ${mn(3)}`, 0, 3, 320, 'farm', 'bot', .3), O('Invadir su jungla mientras miran al río', 1, 1, 480, 'kill1', 'jg', -.2));
  if (won - lost >= 2) add(8, `${won} bajas a favor. ¿Cómo lo aprovechamos?`, O('Tirar torres ya', 2, 2, 420, 'tower', 'mid', .35), m >= 19 && g.nb - m < 3 ? O(`Ir directos al ${N.b}`, 3, 1, 700, 'ba', 'baron', -.05) : O('Seguir persiguiendo', 1, 3, 620, 'kill1', 'mid', -.15, 1), O('Volver a base y comprar', 4, 2, 170, 'safe', 'mid', .9));
  if (lost - won >= 2) add(8, `Hemos perdido la pelea. Quedan ${my.length} en pie. ¿Qué hacemos?`, O('Defender bajo torre', 4, 4, 200, 'safe', 'mid', .55), O('Cambiar torres por el otro lado', 2, 0, 380, 'tower', 'top', -.05), O('Buscar al que se quede solo', 1, 2, 560, 'kill1', 'river', -.45));
  const ld = [0, 2, 3].map(r => [r, g.pl[0][r].g - g.pl[1][r].g]).sort((a, b) => b[1] - a[1]), ln = ['top', '', 'mid', 'bot'];
  if (m >= 7 && m <= 20 && ld[0][1] > 800 && g.cr !== ld[0][0] && rnd() < .45) { const r = ld[0][0]; g._cr = r; add(5, `${mn(r)} lleva ventaja en ${ln[r]}. ¿Jugamos para él?`, O(`Todo para ${mn(r)}`, 0, r, 480, 'farm', ln[r], .25), O('Aprovecharla para torres', 2, r, 380, 'tower', ln[r], .1), O('Repartir y no arriesgar', 4, 4, 170, 'safe', ln[r], .8)) }
  if (m >= 6 && m <= 22 && ld[2][1] < -900 && rnd() < .3) { const r = ld[2][0]; add(5, `${mn(r)} lo está pasando mal en ${ln[r]}. ¿Qué hacemos?`, O(`Que ${mn(1)} vaya a ayudar`, 1, 1, 520, 'kill1', ln[r], -.15, 1), O('Que aguante bajo torre', 4, r, 200, 'safe', ln[r], .6), O('Ignorarlo y ganar el otro lado', 2, 3, 400, 'tower', r === 3 ? 'top' : 'bot', -.05)) }
  if (m >= 6 && m <= 26 && th.length > 2 && rnd() < .2) { const r = pick(th), z = pick(['top', 'bot', 'jg']); add(4, `${dn(r)} está solo ${z === 'jg' ? 'en la jungla' : 'en ' + z}. ¿Vamos a por él?`, O(`Cazar a ${dn(r)}`, 1, 1, 560, 'kill1', z, .02), O('Aprovechar que falta para tirar torre', 2, 2, 360, 'tower', 'mid', .1), O('Puede ser una trampa: visión y paciencia', 4, 4, 160, 'safe', 'river', .8)) }
  if (m >= 25 && gd > 4000 && rnd() < .5) add(6, 'Vais por delante. ¿Cómo la cerramos?', O('Asedio: ahogarlos sin prisa', 2, 4, 380, 'tower', 'mid', .35), O('Forzar la pelea final', 3, 3, 900, 'kill2', 'mid', -.05, 1), O('Controlar el mapa y esperar', 4, 1, 220, 'safe', 'river', .85));
  if (m >= 25 && gd < -4000 && rnd() < .5) add(6, 'Vais por detrás y aprietan. ¿Cómo aguantamos?', O('Defender y escalar', 4, 3, 330, 'safe', 'mid', .45), O('Emboscada en la niebla', 1, 2, 850, 'kill2', 'river', -.3, 1), O(`Que ${mn(0)} presione solo`, 2, 0, 520, 'tower', 'top', -.1));
  if (m >= 11 && nc === 0 || m >= 19 && nc < 2 || m >= 26 && nc < 3) add(2, Math.abs(gd) < 1500 ? 'Partida igualada. ¿Qué buscamos?' : gd > 0 ? 'Tenéis la iniciativa. ¿Qué buscamos?' : 'Hay que cambiar el ritmo. ¿Qué buscamos?', O('Juntarnos y pelear', 3, 3, 620, 'kill2', 'mid', -.15, 1), O('Abrir el mapa', 2, 0, 380, 'tower', 'top', .05), O('Visión y esperar su error', 4, 4, 200, 'safe', 'river', .75));
  g.cu = g.cu || []; const ck = c => c.o[0].n + c.o[2].n; C.forEach(c => c.w -= 5 * g.cu.filter(k => k === ck(c)).length); const c = C.filter(c => c.w > 0).sort((a, b) => b.w - a.w)[0]; if (!c) return null; g.cu.push(ck(c)); if (/ventaja en/.test(c.t)) g.cr = g._cr; g.nc = nc + 1; g.lc = m; const hp = lv ? lv.hpOf(0) - lv.hpOf(1) : 0;
  for (const o of c.o) { const q = x => (x[o.r].o[o.a] + avg(x.map(p => p.o[o.a]))) / 2; let z = clamp(q(g.A) - q(g.B), -14, 14) * .05 + clamp(gd / 11000, -.5, .5) + up * .22 + hp * .7 + o.b + (MS && g === MS.g ? vesZ(o) : 0); if (o.fi) z += (CP(g.da).cc - CP(g.db).cc) * .05 + (g.sa === 'T' ? .2 : 0); if (g.sa === 'S' && o.f === 'safe') z += .2; if (g.sa === 'E' && /kill/.test(o.f)) z += .2; if (g.sa === 'L' && o.f === 'tower') z += .2; if (g.sa === 'P' && /kill/.test(o.f)) z += .25; if (g.gp) { const G0 = g.gp[0], a = m < 15 ? 'i' : m < 28 ? 'm' : 'f', k = G0[a]; if (k === 'dr' && o.f === 'dr' || k === 'he' && (o.f === 'hr' || o.f === 'tower') || k === 'caz' && o.f === 'kill1' || k === 'ba' && o.f === 'ba' || k === 'tf' && (o.f === 'kill2' || o.f === 'el') || k === 'sp' && o.f === 'tower' || k === 'esc' && o.f === 'safe' || k === 'inv' && /kill/.test(o.f) || k === o.at && o.f !== 'safe') { z += (G0.q[a] - 30) / 170; o.pl = 1 } } o.p = clamp(1 / (1 + Math.exp(-z)), .12, .88) } return c
}
const callBest = c => c.o.map((o, i) => [i, (o.p * 2 - 1) * o.k + ({ el: 750, ba: 650, dr: 150, hr: 150, tower: 200, kill1: 120, kill2: 260 }[o.f] || 0) * (o.p * 2 - 1)]).sort((a, b) => b[1] - a[1])[0][0];
function callRes(g, c, k) {
  const o = c.o[k], ok = rnd() < o.p, x = Math.round(o.k * (.75 + rnd() * .5)), pg = o.f === 'safe' || o.f === 'farm'; if (pg) g.pl[ok ? 0 : 1].forEach((p, r) => p.g += x * (o.f === 'farm' && ok ? r === o.r ? .6 : .1 : .2)); g.g = goldOf(g, 0) - goldOf(g, 1); g.mo = clamp((g.mo || 0) + (ok ? 1 : -1) * o.k / 1900, -1.4, 1.4);
  if (['el', 'ba', 'dr', 'hr'].includes(o.f)) g.fo = { k: o.f, q: ok ? 0 : 1 }; if (o.f === 'tower' && ok) g.xt = { q: 0, l: LNS.indexOf(o.at) }; if (o.f === 'kill1') killEv(g, ok ? 0 : 1, 1, o.at); if (o.f === 'kill2') killEv(g, ok ? 0 : 1, ri(2, 3), o.at); if (!ok && o.f === 'tower' && rnd() < .35) killEv(g, 1, 1, o.at);
  const e = { m: g.m, s: ok ? 0 : 1, big: 1, ty: 'call', t: `${o.n}: ${ok ? 'sale bien' : 'sale mal'}${pg ? ` (${ok ? '+' : '−'}${x} de oro)` : ''}` }; g.ev.push(e); if (!g.xq && !g.fo) (g.xq = []).push({ ty: 'move', at: o.at, s: 0, f: .5, all: 1, pt: [vivos(g, 0, 1.5), []] }); return e
}
function addStats(g) { g.A.forEach((p, i) => { (p.us = p.us || {})[g.da[i]] = G.wk; const q = g.pl[0][i]; p.st[0] += q.k; p.st[1] += q.d; p.st[2] += q.a }) }

// ---------- Mapa: rejilla transitable de 64x64 sacada del trazado ----------
const GRID = '000000000000003f 000000000000003f 000000000007ffff 0001ffffffffffff 000fffffffffffff 073fffffffffffff 0ffffffffffffffc 0dfe07040efffffc 0ffc070c04fffffc 07fc1fff04fffffc 07fe3ff99cfffffc 07fe3799f8fffffc 0fff3801f87ffffc 0fffff058c7ffffc 0fffe3bf84fffffc 1f3fc1f3c7fffffc 1f0f00e7e63ffffc 1e071e67661ffffc 1e079e606e1ffffc 1e3bde607c3ffffc 1e7bfe71fc7ffff8 1e6ff83feffdfff8 1feffc3ee7f8fff8 1f26fffce3f01ff8 1e263ffe07e218f8 1e670fe30fff98f8 1e63cff1dfd9d8f8 1ee33ff8ff9becf8 1e7f9efe7fb3ecf8 1e0fde7fffb86cf8 1fcf8e1ff9bcfcf8 1ffc1e1ff8fffcf8 1e3ffa1ff8783ff8 1e1f191ff879f1f8 1e3609bffc7bf0f8 1e37c9ffff79fff8 1e33c9ff7ffdc7f8 1e1199fdbfffc7f8 1e18fff8cff1e7f8 1e1807f07ffc76f8 1ff80fc73ffe36f8 1fff1fe7fc3f16f8 1fffbff7fc1f9cf8 1ffffe3fce3f9cf8 3ffffc3e067bfef8 3ffff8660679f7f8 3ffffc66e770f3f8 3ffffce7e700f0f8 3fffffe3ef83f0f8 3fffff21ffc7f8f0 3fffff3180fc7ff0 3fffff1f801c3ff0 3fffff1f9dee1fe0 3fffff31ffff1fe0 3fffff30ff0f3fe0 3fffffa031837ff0 3fffffb031c3ffb0 3ffffffffffffff0 7ffffffffffffce0 fffffffffffff000 ffffffffffff8000 ffffe00000000000 fc00000000000000 fc00000000000000'.split(' ').map(h => BigInt('0x' + h).toString(2).padStart(64, '0')), walk = (x, y) => x >= 0 && y >= 0 && x < 64 && y < 64 && GRID[y][x] === '1';
const snap = (x, y) => { x = clamp(Math.round(x), 0, 63); y = clamp(Math.round(y), 0, 63); if (walk(x, y)) return [x, y]; for (let r = 1; r < 12; r++) for (let a = -r; a <= r; a++) for (const [p, q] of [[a, -r], [a, r], [-r, a], [r, a]]) if (walk(x + p, y + q)) return [x + p, y + q]; return [x, y] };
function route(a, b) { // A* con diagonales
  const [sx, sy] = snap(...a), [tx, ty] = snap(...b), S = sy * 64 + sx, T = ty * 64 + tx; if (S === T) return [b]; const gs = new Float32Array(4096).fill(1e9), pv = new Int16Array(4096).fill(-1), Q = [[0, S]], cl = new Uint8Array(4096); gs[S] = 0; const h = i => Math.hypot(i % 64 - tx, (i >> 6) - ty);
  const push = n => { Q.push(n); let i = Q.length - 1; while (i) { const p = i - 1 >> 1; if (Q[p][0] <= Q[i][0]) break;[Q[p], Q[i]] = [Q[i], Q[p]]; i = p } }, pop = () => { const t = Q[0], l = Q.pop(); if (Q.length) { Q[0] = l; let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= Q.length) break; if (c + 1 < Q.length && Q[c + 1][0] < Q[c][0]) c++; if (Q[c][0] >= Q[i][0]) break;[Q[c], Q[i]] = [Q[i], Q[c]]; i = c } } return t };
  while (Q.length) { const [, i] = pop(); if (i === T) break; if (cl[i]) continue; cl[i] = 1; const x = i % 64, y = i >> 6; for (let dx = -1; dx < 2; dx++) for (let dy = -1; dy < 2; dy++) { if (!dx && !dy || !walk(x + dx, y + dy) || dx && dy && (!walk(x + dx, y) || !walk(x, y + dy))) continue; const j = (y + dy) * 64 + x + dx, c = gs[i] + (dx && dy ? 1.414 : 1); if (c < gs[j]) { gs[j] = c; pv[j] = i; push([c + h(j), j]) } } }
  if (pv[T] < 0) return [[tx, ty]]; const o = []; for (let i = T; i !== S; i = pv[i]) o.push([i % 64, i >> 6]); o.reverse(); return o.length > 2 ? o.filter((_, i) => i % 2 || i === o.length - 1) : o;
}
const LN = { top: [[7, 46], [5, 40], [5, 30], [5, 20], [7, 11], [13, 5], [22, 5], [32, 5], [42, 5]], mid: [[17, 47], [21, 43], [25, 39], [29, 34], [32, 31], [36, 27], [40, 23], [45, 17]], bot: [[17, 57], [24, 58], [34, 58], [44, 58], [52, 57], [57, 50], [58, 40], [58, 30], [58, 20]] };
const along = (l, u) => { const P = LN[l], t = clamp(u, 0, 1) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(t)), f = t - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f] };
const PIT = { baron: [21, 19], drake: [43, 45], river: [26, 24], river2: [38, 40] }, CAMP = [[14, 28], [17, 35], [12, 22], [31, 41], [33, 48], [40, 52]], TWP = [[[5, 21], [6, 33], [7, 43]], [[25, 39], [21, 43], [17, 47]], [[44, 58], [31, 58], [19, 57]]], FNT = [3, 60], NEX = [8, 55], VIS = [[18, 15], [24, 27], [39, 37], [45, 48], [30, 26]];
const mir = (s, [x, y]) => s ? [63 - x, 63 - y] : [x, y]; // s = lado (0 azul, 1 rojo)
// Los jugadores llegan primero y la jugada pasa después: un suceso espera a que estén en el sitio quienes participan
const RAD = 6.5, dst = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const uDe = (l, p) => { let b = 0, bd = 1e9; for (let i = 0; i <= 80; i++) { const d = dst(along(l, i / 80), p); if (d < bd) { bd = d; b = i / 80 } } return b };
class Live {
  constructor(g) {
    this.g = g; this.t = 0; this.q = []; this.fx = []; this.wt = 0; this.fr = { top: .5, mid: .5, bot: .5 }; this.ag = []; this.shown = { k: [0, 0], tw: [0, 0] }; this.lt = [[0, 0, 0], [0, 0, 0]]; this.fg = [0, 1].map(() => [0, 0, 0, 0, 0]); this.kd = [0, 1].map(() => [0, 1, 2, 3, 4].map(() => [0, 0, 0]));
    this.tu = [0, 1].map(sd => LNS.map((l, i) => [0, 1, 2].map(t => uDe(l, mir(sd, TWP[sd ? 2 - i : i][t])))));
    for (const s of [0, 1]) for (let r = 0; r < 5; r++) { const sd = this.sd(s); this.ag.push({ s, r, sd, p: mir(sd, [FNT[0] + r * .9, FNT[1] - (r % 2) * 1.6]), path: [], dead: 0, hp: 1, rc: 0, c: ri(0, 5), off: [Math.cos(r * 1.26) * 1.7, Math.sin(r * 1.26) * 1.7], gt: 0, hu: 0 }) }
  }
  sd(s) { return s ? 1 - this.g.side : this.g.side }
  go(a, x, y) { a.path = route(a.p, [x, y]); a.dst = [x, y] }
  // Torre en pie más adelantada de un lado en una calle (posición a lo largo de la calle)
  lin(sd, i) { const n = this.lt[this.sd(0) === sd ? 0 : 1][i]; return n > 2 ? sd ? .97 : .03 : this.tu[sd][i][n] }
  lims(i) { const a = this.lin(0, i), b = this.lin(1, i); return [Math.min(a, b) + .015, Math.max(a, b) - .015] }
  spot(e) { const at = e.at, g = this.g; if (e.ty === 'tower' || e.ty === 'plate') { const sd = this.sd(1 - e.s); return mir(sd, TWP[sd ? 2 - e.ln : e.ln][e.ty === 'tower' ? e.ti - 1 : 0]) } if (PIT[at]) return PIT[at]; if (at === 'nexus') return mir(this.sd(1 - g.w), NEX); if (at === 'jg') return mir(e.s != null ? this.sd(rnd() < .6 ? 1 - e.s : e.s) : ri(0, 1), CAMP[ri(0, 5)]); return along(at, this.fr[at] ?? .5) }
  plan(evs) { // al empezar el minuto: qué va a pasar y quién tiene que estar allí
    const g = this.g, m = g.m; this.fg = [0, 1].map(() => [0, 0, 0, 0, 0]); this.wt = 0; this.at = null;
    this.q = evs.filter(e => e.f).map(e => { const pt = e.pt || [[], []], who = [0, 1].flatMap(s => pt[s].map(r => s * 5 + r)), key = e.kl ? e.kl.flatMap(([k, v]) => [e.s * 5 + k, (1 - e.s) * 5 + v]) : pt[e.s].map(r => e.s * 5 + r); return { e, who, key: [...new Set(key)], pos: this.spot(e) } }).sort((a, b) => a.e.f - b.e.f);
    // Dos peleas seguidas del mismo minuto son la misma pelea
    const K = this.q.filter(q => q.e.kl); for (let i = 1; i < K.length; i++) K[i].pos = K[0].pos;
    // Próximo objetivo: los equipos se colocan antes de que salga
    this.ob = g.nd - m <= 1 && g.nd > m ? 'drake' : m > 18 && g.nb - m <= 1 && g.nb > m ? 'baron' : null; for (const a of this.ag) { a.gt = 0; a.vis = a.r === 4 && m > 5 && rnd() < .3 ? VIS[ri(0, 4)] : null }
  }
  tarea(a) { const id = a.s * 5 + a.r; return this.q.find(q => q.who.includes(id) || q.e.ty === 'nexus' && a.s === q.e.s) }
  frentes(dt) { // las oleadas avanzan por la calle según quién aprieta, y nunca pasan de una torre en pie
    const g = this.g, viv = [0, 1].map(s => this.ag.filter(a => a.s === s && !a.dead).length); LNS.forEach((l, i) => {
      const [lo, hi] = this.lims(i), t = this.q.find(q => (q.e.ty === 'tower' || q.e.ty === 'plate') && q.e.ln === i), due = [0, 1].map(s => this.ag[s * 5 + LNR[l]]); let z;
      if (t && t.e.f - this.t < .5) z = this.sd(t.e.s) ? lo : hi; else { const sg = g.side ? -1 : 1, p = clamp(((g.ls?.[LNR[l]] || 0) * .35 + (viv[0] - viv[1]) * .14 + (due[0].dead ? -.25 : 0) + (due[1].dead ? .25 : 0) + g.g / 26000) * sg, -.9, .9); z = (lo + hi) / 2 + p * (hi - lo) / 2 }
      const v = dt * (t ? 1.5 : .55); this.fr[l] = clamp(this.fr[l] + clamp(z - this.fr[l], -v, v), Math.min(lo, hi), Math.max(lo, hi)) })
  }
  // Puesto de cada uno cuando no hay jugada: calle, jungla, visión, defensa o colocarse para el objetivo
  puesto(a) {
    const g = this.g, m = g.m, dir = a.sd ? 1 : -1, viv = [0, 1].map(s => this.ag.filter(x => x.s === s && !x.dead).length), men = viv[1 - a.s] - viv[a.s];
    const cal = (l, k = .042) => { const i = LNS.indexOf(l), own = this.lin(a.sd, i), u = this.fr[l] + dir * k; return along(l, a.sd ? Math.min(own + .03, Math.max(u, this.fr[l])) : Math.max(own - .03, Math.min(u, this.fr[l]))) };
    if (men > 1 && m > 12) { const i = LNS.map((l, i) => [i, Math.abs(this.fr[l] - (a.sd ? 1 : 0))]).sort((x, y) => x[1] - y[1])[0][0], u = this.lin(a.sd, i); return along(LNS[i], clamp(u - dir * -.025, .02, .98)) }
    if (a.r === 1 && !(this.ob && m > 8)) return mir(a.sd, CAMP[a.c]);
    const spl = this.spl ||= [0, 1].map(s => { const D = s ? g.db : g.da; return CH[D[0]].y !== 'L' && CH[D[2]].y === 'L' ? 2 : 0 }), mr = m < 15 ? a.r : a.r === 0 || a.r === 2 ? spl[a.s] === a.r ? 0 : 2 : a.r; if (this.ob && (m > 13 ? mr !== 0 : a.r === 1 || a.r === 4)) { const P = PIT[this.ob], F = mir(a.sd, FNT), d = dst(F, P); return [P[0] + (F[0] - P[0]) / d * 8, P[1] + (F[1] - P[1]) / d * 8] }
    if (a.vis) { const v = this.ag.some(x => x.sd !== a.sd && !x.dead && dst(x.p, a.vis) < 7) ? null : a.vis; if (v) return v }
    if (m < 15) return cal(a.r === 0 ? 'top' : a.r === 2 ? 'mid' : 'bot', a.r === 4 ? .058 : a.r === 3 ? .05 : .042);
    const lad = g.nd - m < 3 ? 'bot' : 'top'; return cal(a.r > 2 ? 'mid' : mr === 0 ? lad === 'bot' ? 'top' : 'bot' : lad === 'bot' ? 'bot' : 'top', a.r === 4 ? .06 : .05)
  }
  // Sitio de cada uno en una pelea: los que aguantan delante, los tiradores detrás
  linea(a, q) {
    const T = q.e.ty, c = CH[(a.s ? this.g.db : this.g.da)[a.r]], obj = T !== 'kill' && T !== 'move', at = obj && a.s === q.e.s, b = mir(a.sd, FNT), dx = b[0] - q.pos[0], dy = b[1] - q.pos[1], n = Math.hypot(dx, dy) || 1, fr = (obj ? at ? .6 : 6 : .4) + (c.t > 0 ? 1 : c.ro[0] === 'A' ? -.6 : c.f.far > 2 ? 3.9 : a.r === 3 || a.r === 2 ? 3 : 1.9), sp = c.ro[0] === 'A' && !obj ? (a.r % 2 ? 4 : -4) : (a.r - 2) * 1.15; return [q.pos[0] + dx / n * fr - dy / n * sp, q.pos[1] + dy / n * fr + dx / n * sp]
  }
  // Vida: en calle se gasta poco a poco, en una pelea cae de golpe y en la base se cura
  life(a, dt) {
    if (dst(a.p, mir(a.sd, FNT)) < 6) { a.hp = Math.min(1, a.hp + dt * 9); return } let near = 0; for (const b of this.ag) if (b.sd !== a.sd && !b.dead && dst(a.p, b.p) < 6.5) near++; const T = this.tarea(a), pel = T?.e.kl && near;
    a.hp = pel ? Math.max(.2, a.hp - dt * (.5 + rnd() * .5) * Math.min(2, near)) : near ? a.hp > .42 ? a.hp - dt * (.12 + rnd() * .3) : a.hp + dt * .05 : Math.min(1, a.hp + dt * .22);
    for (const { e } of this.q) if (e.kl && e.f - this.t < .13) { const v = e.s !== a.s && e.kl.some(k => k[1] === a.r), k = e.s === a.s && e.kl.some(k => k[0] === a.r), u = Math.max(0, e.f - this.t) / .13; if (v && near) a.hp = Math.min(a.hp, .05 + u * .7); else if (k && near) a.hp = Math.min(a.hp, .4 + u * .5) }
  }
  hpOf(s) { const A = this.ag.filter(a => a.s === s && !a.dead); return A.length ? avg(A.map(a => a.hp)) : 0 }
  // Lo que se enseña de un jugador: cada baja y cada torre suma su oro cuando ocurre en el mapa
  view(s, r) { const p = this.g.pl[s][r], u = this.q.length || this.t < 1 ? Math.min(1, this.t) : 1, b = p.b0 ?? p.g, fin = p.g - b, ev = sum((this.g.last || []).filter(e => e.gd).flatMap(e => e.gd).filter(x => x[0] === s && x[1] === r).map(x => x[2])); return u >= 1 && !this.q.length ? { g: p.g, cs: p.cs, k: this.kd[s][r] } : { k: this.kd[s][r], g: b + (fin - ev) * u + this.fg[s][r], cs: (p.c0 ?? p.cs) + (p.cs - (p.c0 ?? p.cs)) * u } }
  oro(s) { return sum([0, 1, 2, 3, 4].map(r => this.view(s, r).g)) }
  listo(q) { const e = q.e; if (e.ty === 'move') return 1; const K = q.key.map(i => this.ag[i]).filter(a => !a.dead), R = e.kl ? RAD - 1 : RAD, n = K.filter(a => dst(a.p, q.pos) < R).length; return e.kl ? n === K.length : n >= Math.min(K.length, e.ty === 'nexus' ? 3 : Math.max(1, K.length - 1)) }
  step(dt, cb) { // dt en minutos de juego
    this.t += dt; const g = this.g, base = a => mir(a.sd, FNT); this.frentes(dt);
    for (const a of this.ag) {
      if (a.dead) { a.dead -= dt; if (a.dead <= 0) { a.dead = 0; a.hp = 1; a.p = base(a); a.path = []; a.gt = 0; a.hu = 0 } continue }
      const T = this.tarea(a), qd = T ? T.e.f - this.t : 9, sp = T && dst(a.p, T.pos) > RAD;
      if (a.rc > 0) { if (T && qd < .22 && sp) a.rc = 0; else { a.rc -= dt; if (a.rc <= 0) { a.rc = 0; a.hp = 1; a.p = base(a); a.path = []; a.gt = 0 } continue } }
      if (a.hu > 0) a.hu -= dt; a.gt -= dt;
      const ya = T && T.e.ty !== 'move' && qd < dst(a.p, T.pos) * 1.55 / 88 + .15, mal = a.hp < .36 && !ya || a.hu > 0 && !ya;
      if (ya || T?.e.ty === 'move' && qd < .4) { if (a.gt <= 0 || a.md !== 'j') { a.md = 'j'; a.gt = .1; const [x, y] = this.linea(a, T); if (!a.dst || dst(a.dst, [x, y]) > 1.5 || !a.path.length) this.go(a, x, y) } }
      else if (mal) { // con poca vida, o tras perder una pelea, hacia casa y a curarse
        const E = this.ag.some(b => b.sd !== a.sd && !b.dead && dst(a.p, b.p) < 9), F = base(a), cas = dst(a.p, F) < dst(a.p, mir(1 - a.sd, FNT)) - 4; if (a.hp < .5 && !E && cas) { a.rc = .13; a.path = []; continue } if (a.gt <= 0 || a.md !== 'h') { a.md = 'h'; a.gt = .22; const d = dst(a.p, F), k = Math.min(1, 22 / d); this.go(a, a.p[0] + (F[0] - a.p[0]) * k, a.p[1] + (F[1] - a.p[1]) * k) }
      } else if (a.gt <= 0 || a.md !== 'p') { a.md = 'p'; a.gt = .09 + rnd() * .08; let P = this.puesto(a); if (a.r === 1 && dst(a.p, P) < 2) { a.w = (a.w || 0) + a.gt; if (a.w > .16) { a.w = 0; a.c = (a.c + 1) % 6; P = this.puesto(a) } } const [x, y] = snap(P[0] + a.off[0] * .45 + (rnd() - .5) * 1.6, P[1] + a.off[1] * .45 + (rnd() - .5) * 1.6); if (dst(a.p, [x, y]) > 1.2) this.go(a, x, y) }
      let v = 88 * dt; if (a.md === 'j' && T) { const L = Math.max(0, a.path.length * 2.3); v = clamp(L / Math.max(.03, qd - .05), 88, 165) * dt } while (v > 0 && a.path.length) { const [x, y] = a.path[0], dx = x - a.p[0], dy = y - a.p[1], d = Math.hypot(dx, dy); if (d <= v) { a.p = [x, y]; a.path.shift(); v -= d } else { a.p = [a.p[0] + dx / d * v, a.p[1] + dy / d * v]; v = 0 } }
      this.life(a, dt)
    }
    for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) { const a = this.ag[i], b = this.ag[j]; if (a.dead || b.dead) continue; const dx = b.p[0] - a.p[0], dy = b.p[1] - a.p[1], d = Math.hypot(dx, dy); if (d < 2.3) { const k = Math.min(.5, (2.3 - d) * dt * 30), ux = d ? dx / d : 1, uy = d ? dy / d : 0; for (const [q, z] of [[a, -1], [b, 1]]) { const x = q.p[0] + ux * k * z, y = q.p[1] + uy * k * z; if (walk(Math.round(x), Math.round(y))) q.p = [x, y] } } }
    while (this.q.length && this.q[0].e.f <= this.t) {
      const q = this.q[0], { e, pos } = q; if (!this.listo(q)) { this.wt += dt; if (this.wt < .45) break; for (const i of q.key) { const a = this.ag[i]; if (!a.dead && dst(a.p, pos) > RAD - 1) { this.fx.push({ x: a.p[0], y: a.p[1], t: 1, k: 'o' }); a.p = snap(...this.linea(a, q)); a.path = []; a.rc = 0; this.tps = (this.tps || 0) + 1 } } }
      this.q.shift(); this.wt = 0; (e.gd || []).forEach(([s, r, x]) => this.fg[s][r] += x);
      if (e.kl) { (e.as || []).forEach(r => this.kd[e.s][r][2]++); for (const [k, v] of e.kl) { this.kd[e.s][k][0]++; this.kd[1 - e.s][v][1]++; const a = this.ag[(1 - e.s) * 5 + v], b = this.ag[e.s * 5 + k]; if (!a.dead) { a.dead = Math.max(.05, g.pl[1 - e.s][v].dead - (g.m - 1 + e.f)); a.path = []; this.fx.push({ x: a.p[0], y: a.p[1], t: 1, k: 'x', s: a.sd }) } b.hp = Math.min(b.hp, .3 + rnd() * .4) } if (!this.q.some(x => x.e.kl)) for (const i of q.who) { const a = this.ag[i]; if (a.s !== e.s && !a.dead) { a.hu = .3; a.gt = 0 } } }
      if (e.ty === 'tower') this.lt[1 - e.s][e.ln] = e.ti; if (e.ty === 'tower' || e.ty === 'plate') this.fx.push({ x: pos[0], y: pos[1], t: e.ty === 'plate' ? .5 : 1, k: 'o' }); if (['drake', 'baron', 'herald', 'grub', 'nexus'].includes(e.ty)) this.fx.push({ x: pos[0], y: pos[1], t: 1, k: 'o', big: 1 }); if (e.ty !== 'move') cb(e, q)
    }
    this.fx.forEach(q => q.t -= dt * 2.2); this.fx = this.fx.filter(q => q.t > 0); return this.t >= 1 && !this.q.length
  }
}
