// Mercado de todos los clubes, premios individuales y títulos
// ---------- Ventanas ----------
const mkOpen = () => winOpen(), lastMk = () => { const c = cur(); return (c.k === 'off' || c.k === 'mk') && c.w === c.W - 1 };
const holeR = r => !RO[G.my].some(q => q.r === r && !(q.inj > 0)), canBuy = p => winOpen() || p.t === -2 || p.t === -1 && holeR(p.r);
const mkLeft = () => { let n = 0, i = G.step; while (i < CAL.length && ['pro', 'off', 'mk'].includes(CAL[i].k)) { n++; i++ } return n };
const mkNext = () => { for (let i = G.step + 1; i < CAL.length; i++) if (['mk', 'pro'].includes(CAL[i].k)) return [i - G.step, CAL[i].k === 'pro' ? 'final de temporada' : 'entre splits']; return [CAL.length - G.step, 'final de temporada'] };
let mvF = null; // [precio, tipo] del próximo traspaso
function mvLog(p, a, b, f = 0, k = '') { if (f > 0 && b === G.my) recPut('by', Math.round(f), p.n); if (f > 0 && a === G.my) recPut('se', Math.round(f), p.n); if (a === b || b < 0 && a < 0) return; const im = i => i >= 0 && (i === G.my || tierOf(G.T[i]) === 1 || G.T[i].l === G.T[G.my].l); if (!im(a) && !im(b)) return; G.mv = G.mv || []; G.mv.unshift({ w: G.wnd || 0, y: G.year, p: p.i, n: p.n, r: p.r, o: Math.round(ov(p)), a, b, f: Math.round(f), k: k || (a < 0 ? 'libre' : b < 0 ? 'baja' : f ? 'compra' : 'cambio') }); if (G.mv.length > 420) G.mv.length = 420 }
function openWin(big) {
  G.wnd = (G.wnd || 0) + 1; G.ws = {}; for (const T of G.T) { G.ws[T.i] = r1(str(T.i)); T.bu = Math.round(9 * Math.pow(T.f, .6) * (tierOf(T) === 1 ? 1 : .6) * (.7 + rnd() * .7)) } G.mv = (G.mv || []).filter(m => m.w >= G.wnd - 2); G.mvS = null; rumors();
  mail(big ? 'Se abre el mercado de final de temporada' : `Se abre el mercado de ${SPN[cur().s]}`, big ? 'Tienes cinco semanas para fichar, vender, pagar cláusulas y negociar plazas. Los demás clubes también se mueven, y pueden venir a por los tuyos.' : 'Una semana para retocar la plantilla antes del split. Después se cierra para todos hasta que acabe el siguiente torneo.', null, 'merc'); G.inbox[0].nv = ['Ver movimientos', 'mvs']
}
const poorT = T => T.f < 500 || tierOf(T) === 2, rkOf = T => { const r = G.L[T.l].rk || [], i = r.indexOf(T.i); return i < 0 || r.length < 2 ? .5 : i / (r.length - 1) };
function mvTo(p, t, y, f, k) { const a = p.t; if (a >= 0) RO[a] = RO[a].filter(q => q !== p); mvF = [f, k]; sign(p, t, y); p.s = r1(salOf(ov(p)) * lgMul(G.T[t]) * (.92 + rnd() * .2)); p.mw = G.wnd; RO[t].push(p); if (a >= 0) delete SV[a]; delete SV[t] }
function outP(p) { const a = p.t; RO[a] = RO[a].filter(q => q !== p); mvLog(p, a, -1); p.t = -1; delete SV[a] }
const likes = (p, T) => { const F = p.t >= 0 ? G.T[p.t] : null, on = F && lineup(p.t)[p.r] === p; if (!F) return 8 - Math.max(0, ov(p) - str(T.i)) * 1.5; return (str(T.i) - str(F.i)) * 1.1 + (tierOf(T) - tierOf(F)) * -9 + (T.f > F.f ? 1.5 : -1) + (on ? 0 : 6) + (p.g === natReg(F) && p.g !== natReg(T) ? -3 : 0) + (p.c <= G.year ? 3 : 0) - ((idOf(p)[lgT(T)] || 0) < 28 ? 3.5 : 0) };
// Traspaso entre clubes de la IA. Devuelve si se ha hecho
function trade(p, T) {
  const F = p.t >= 0 ? G.T[p.t] : null, c = lineup(T.i)[p.r], v = value(p), cla = F && p.cl > 1 && p.cl < v * 1.2 && T.bu >= p.cl, fee = !F ? 0 : cla ? p.cl : Math.round(v * (.8 + rnd() * .45)); if (fee > T.bu) return 0; T.bu -= fee; if (F) F.bu = (F.bu || 0) + Math.round(fee * .8);
  if (G.neg && G.neg.p === p.i && G.neg.ty === 'buy' && G.neg.st !== 'fin') { G.neg = null; mail(`${p.n} se va a ${T.n}`, 'Mientras negociabais, otro club se ha adelantado.', null, 'merc') }
  mvTo(p, T.i, ri(2, 3), fee, !F ? 'libre' : cla ? 'cla' : 'compra'); if (F && T.i !== G.my && fee > 250 && rnd() < .3) rivUp(T.i, F.i, 5, `${T.n} se llevó a ${p.n}`);
  if (c) { if (F && !lineup(F.i)[p.r] && ov(c) > lvOf(F) - 7 && ov(c) < lvOf(F) + 5 && c.g === natReg(F) && rnd() < .6) mvTo(c, F.i, 2, 0, 'cambio'); else if (RO[T.i].length > 6 || rnd() < .75) outP(c) } if (F && !lineup(F.i)[p.r]) fillHole(F, p.r); return 1
}
function fillHole(T, r) {
  const lv = lvOf(T), reg = natReg(T), im = lineup(T.i).filter(p => p && p.g !== reg).length, C = G.P.filter(p => p.t === -1 && p.r === r && ov(p) <= lv + 5 && ov(p) >= lv - 9 && (p.g === reg || im < 2)).sort((a, b) => ov(b) - ov(a)); if (C.length) return mvTo(C[rnd() < .75 ? 0 : Math.min(2, C.length - 1)], T.i, ri(1, 3), 0, 'libre');
  const D = G.P.filter(p => p.r === r && p.t >= 0 && p.t !== G.my && p.t !== T.i && p.mw !== G.wnd && tierOf(G.T[p.t]) === 2 && ov(p) >= lv - 8 && ov(p) <= lv + 3 && p.g === reg && RO[p.t].filter(q => q.r === r).length > (tierOf(T) === 1 ? 0 : 1)).sort((a, b) => ov(b) - ov(a))[0]; if (D) { const F = p => G.T[p.t], O = F(D); mvTo(D, T.i, 3, Math.round(value(D) * .9), 'compra'); if (!lineup(O.i)[r]) { const y = mkP(r, Math.round(lvOf(O) - 3 + nrm() * 2), LI[O.l].reg, ri(17, 20), O.i); RO[O.i].push(y); delete SV[O.i] } return }
  const y = mkP(r, Math.round(lv - 4 + nrm() * 2), reg, ri(17, 20), T.i); y.pt = Math.max(y.pt, Math.round(ov(y) + 6 + rnd() * 8)); if (!RO[T.i].includes(y)) RO[T.i].push(y); delete SV[T.i]; mvLog(y, -2, T.i, 0, 'cantera')
}
function mkRound(k) { // ronda de movimientos: k es la intensidad
  const BY = ROLES.map((_, r) => G.P.filter(p => p.r === r && p.t !== G.my && p.t !== -2 && (p.t >= 0 || ov(p) > 60)));
  for (const [i, t, ok] of G.rum || []) { const p = PI.get(i); if (ok && p && p.t !== G.my && p.t !== t && t !== G.my && p.mw !== G.wnd) trade(p, G.T[t]) }
  for (const T of shuf(G.T)) {
    if (T.i === G.my || T.ac) continue; const q = rkOf(T), t1 = tierOf(T) === 1, poor = poorT(T); if (rnd() > k * (q > .6 ? 1.3 : q === 0 ? .4 : .85) * (t1 ? 1 : .5)) continue;
    for (let n = q > .7 && rnd() < .4 ? 2 : 1; n--;) {
      const L = lineup(T.i), m = avg(L.filter(Boolean).map(p => ov(p))), reg = natReg(T), im = L.filter(p => p && p.g !== reg).length, N = L.map((p, r) => [r, p ? m - ov(p) + Math.max(0, p.a - 27) * .8 - p.fm * .4 + (p.mw === G.wnd ? -9 : 0) + nrm() * 1.4 : 99]).sort((a, b) => b[1] - a[1])[0]; if (N[1] < 0) break;
      const r = N[0], c = L[r], o = c ? ov(c) : 40, tope = Math.max(lvOf(T), m) + (poor ? 2 : 4), C = BY[r].filter(p => p.t !== T.i && p.mw !== G.wnd && (c?.g !== reg && c ? 1 : p.g === reg || im < 2) && ov(p) > o - (poor && p.a < 21 ? 3 : -.4) && ov(p) < tope); if (!C.length) break;
      const S = shuf(C).slice(0, 26).filter(p => (p.t < 0 || value(p) * .85 < T.bu) && likes(p, T) + nrm() * 2 > 0 && !(p.t >= 0 && rkOf(G.T[p.t]) === 0 && rnd() < .6)).map(p => [p, ov(p) + Math.max(0, p.pt - ov(p)) * (poor ? .5 : .15) - (p.t >= 0 ? value(p) / (T.bu + 1) * 2.5 : 0) + nrm()]).sort((a, b) => b[1] - a[1])[0]; if (!S || !trade(S[0], T)) break
    }
    if (q > .65 && rnd() < k * .16 && T.co) { const C = G.freeCo.filter(c => c.lv >= T.co.lv - 1 && c.lv * 9 + 25 < presT(T.i) + 26); if (C.length) { const c = pick(C), o = T.co; G.freeCo = G.freeCo.filter(x => x !== c); G.freeCo.push(o); T.co = c; if (t1) news(`${T.n} cambia de entrenador: llega ${c.n}`) } }
  }
  for (const T of G.T) if (T.i !== G.my) { const L = lineup(T.i); for (let r = 0; r < 5; r++) if (!L[r]) fillHole(T, r) } idx();
  const top = G.mv.filter(m => m.w === G.wnd && !m.nw && m.b >= 0 && m.o > 79 && tierOf(G.T[m.b]) === 1).slice(0, 6); G.mv.forEach(m => m.nw = 1); for (const m of top) news(`${G.T[m.b].n} ${m.k === 'cla' ? 'paga la cláusula de' : 'ficha a'} ${m.n}${m.a >= 0 ? `, de ${G.T[m.a].n}` : ''}${m.f ? `, por ${eur(m.f)}` : ''}`)
}
function rumors() { // quién suena para quién. Unos se cumplen y otros no
  const P = shuf(G.P.filter(p => p.t >= 0 && p.t !== G.my && ov(p) > 74 && p.mw !== G.wnd && tierOf(G.T[p.t]) === 1)).slice(0, 60), O = []; for (const p of P) { if (O.length > 7) break; const T = pick(G.T.filter(T => T.i !== G.my && T.i !== p.t && !T.ac && tierOf(T) === 1 && Math.abs(Math.max(lvOf(T), str(T.i)) - ov(p)) < 6 && natReg(T) === p.g && likes(p, T) > -3)); if (T && !O.some(o => o[1] === T.i)) O.push([p.i, T.i, rnd() < .5 && (T.bu || 0) > value(p) * .8 ? 1 : 0, ri(1, 3)]) } G.rum = O; if (O.length) post('rumor', O[0])
}
function mkWeek(last) { mkRound(last ? .5 : .42); if (last) closeWin(); else rumors() }
function closeWin() {
  const l = G.T[G.my].l, D = G.L[l].ids.map(i => [i, r1(str(i) - (G.ws?.[i] ?? str(i)))]).sort((a, b) => b[1] - a[1]), M = (G.mv || []).filter(m => m.w === G.wnd), me = M.filter(m => m.b === G.my), go = M.filter(m => m.a === G.my); G.rum = []; G.mvS = { w: G.wnd, D };
  const b = D[0], w = D.at(-1); mail('Se cierra el mercado', `${b[1] > .2 ? `${G.T[b[0]].n} es quien más se ha reforzado de vuestra liga. ` : ''}${w[1] < -.2 ? `${G.T[w[0]].n} es quien más ha perdido. ` : ''}Vosotros: ${me.length ? `llegan ${me.map(m => m.n).join(', ')}` : 'ningún fichaje'}${go.length ? ` y se van ${go.map(m => m.n).join(', ')}` : ''}. Hasta la próxima ventana no se puede fichar ni vender.`, null, 'merc'); G.inbox[0].nv = ['Ver movimientos', 'mvs']; news(`Cierra el mercado con ${M.filter(m => m.k === 'compra' || m.k === 'cla').length} traspasos`)
}
function bidWeek() { // ofertas por los tuyos; el último día se acelera
  if (!winOpen()) return; const l = lastMk(); if (l) mail('Último día de mercado', 'Es la última semana para fichar, vender o pagar cláusulas. Suelen llegar ofertas de última hora.', null, 'merc'); if (rnd() < (l ? .75 : .35)) aiBid(); if (l && rnd() < .35) aiBid(); for (const m of G.inbox) if (m.act?.some(a => a[1] === 'sell') && !m.ex) { m.ex = G.wk + (l ? 1 : 2); m.tag = 'merc' }
}
// ---------- Rendimiento de tu liga: quinteto y MVP de la temporada ----------
const awO = () => { const l = G.T[G.my].l; if (!G.aw || G.aw.l !== l || G.aw.y !== G.year) G.aw = { l, y: G.year, sp: {}, se: {}, f: 2 }; if (G.aw.f !== 2) awFix(G.aw); return G.aw };
// Nota de cada serie, igual para todos: nivel dentro de la liga, ganar o perder y cómo ha jugado. En los partidos jugados, comparado con su rival directo y con lo normal en su puesto
const AWK = [2.6, 2.4, 3.6, 4.2, .7], AWA = [4.5, 7, 5.2, 5, 9], awM = l => avg(G.T.filter(t => t.l === l).flatMap(t => lineup(t.i).filter(Boolean).map(p => eff(p)))), awX = (k, d, a, r) => (k - AWK[r]) * 1 + (a - AWA[r]) * .45 - (d - 3) * .9;
const awV = (p, mu, w, x) => clamp(6.1 + clamp((eff(p) - mu) / 9, -1.1, 1.1) + (w ? .6 : -.6) + clamp(x, -1.6, 1.6), 2, 10);
function awFix(A) { // partidas empezadas antes de la 2.12: rehace las notas de la temporada
  A.f = 2; const mu = awM(A.l); for (const o of [A.sp, A.se]) for (const i in o) { const e = o[i], p = PI.get(+i); if (!p || !e[0]) continue; const w = e[5] / e[0], x = p.t === G.my ? (e[1] / e[0] - 5.6 - w * 1.1 + .4 - (AWK[p.r] * 1.1 + AWA[p.r] * .55 - 2.7) * .32) * .5 : 0; e[1] = r2(e[0] * clamp(awV(p, mu, 0, x) + w * 1.2, 2, 10)) }
}
function awRec(m, s) {
  const C = G.C[m.c]; if (!C || C.lg !== G.T[G.my].l) return; const A = awO(), rg = C.st.at(-1).k !== 'br', S = G._ser, mu = awM(C.lg);
  for (const [t, x, y, sd] of [[m.a, s[0], s[1], 0], [m.b, s[1], s[0], 1]]) { const L = lineup(t), n = x + y, mine = S && (m.a === G.my || m.b === G.my) && S[t]; for (const p of L) if (p) { let k, d, a, v; const q = mine && S[t].find(z => z.p === p.i); if (q && q.n) { [k, d, a] = [q.k, q.d, q.a]; const z = S[t === m.a ? m.b : m.a]?.find(z => z.n && PI.get(z.p)?.r === p.r); v = awV(p, mu, x > y, awX(k / q.n, d / q.n, a / q.n, p.r) * .1 + (z ? awX(k / q.n, d / q.n, a / q.n, p.r) - awX(z.k / z.n, z.d / z.n, z.a / z.n, p.r) : 0) * .05) } else { v = awV(p, mu, x > y, nrm() * .55); k = Math.max(0, Math.round(n * [2.6, 2.4, 3.6, 4.2, .7][p.r] * v / 6.5 + nrm())); d = Math.max(0, Math.round(n * (4.4 - v * .28) + nrm())); a = Math.max(0, Math.round(n * [4.5, 7, 5.2, 5, 9][p.r] * v / 6.5 + nrm() * 2)) }
    for (const o of rg ? [A.sp, A.se] : [A.se]) { const e = o[p.i] = o[p.i] || [0, 0, 0, 0, 0, 0]; e[0]++; e[1] = r2(e[1] + v); e[2] += k; e[3] += d; e[4] += a; if (x > y) e[5]++ } } }
}
const awL = o => { const mx = Math.max(1, ...Object.values(o).map(e => e[0])); return Object.entries(o).filter(([i, e]) => e[0] >= mx * .55 && PI.get(+i)?.t >= 0).map(([i, e]) => ({ p: PI.get(+i), e, v: e[1] / e[0] + e[5] / e[0] * 1.8 })).sort((a, b) => b.v - a.v) };
const snapP = (x) => ({ p: x.p.i, n: x.p.n, t: x.p.t, r: x.p.r, v: Math.round(x.e[1] / x.e[0] * 10) / 10, k: x.e[2], d: x.e[3], a: x.e[4], g: x.e[0], w: x.e[5] }), award = (p, t) => { (p.aw = p.aw || []).push([G.year, t]); if (p.aw.length > 20) p.aw.shift() };
function bestFive(C) { // al acabar la fase de liga
  const A = awO(), L = awL(A.sp), Q = ROLES.map((_, r) => L.find(x => x.p.r === r)).filter(Boolean); A.sp = {}; if (Q.length < 5) return; C.q5 = Q.map(snapP); const me = Q.filter(x => x.p.t === G.my).map(x => x.p); for (const x of Q) award(x.p, `Quinteto ideal, ${C.nm}`); for (const p of me) { p.m = clamp(p.m + 6, 5, 100); p.hv = Math.min(.5, (p.hv || 0) + .04) } if (me.length) { G.soc.mood = clamp(G.soc.mood + 3, 0, 100); cnt().q5 = Math.max(cnt().q5 || 0, me.length) }
  mail(`Quinteto ideal de ${C.nm}`, `${Q.map(x => `${ROLES[x.p.r]}: ${x.p.n} (${G.T[x.p.t].t})`).join('. ')}.${me.length ? ` ${me.length > 1 ? 'Enhorabuena a los vuestros' : `Enhorabuena a ${me[0].n}`}.` : ' Ninguno de los vuestros ha entrado.'}`, null, 'comp'); news(`Quinteto ideal de ${C.nm}: ${Q.map(x => x.p.n).join(', ')}`); if (me.length) post('q5', me[0].n)
}
function seasonMvp(C) {
  const A = awO(), L = awL(A.se).slice(0, 3); if (L.length < 3) return; const w = L[0].p, me = L.slice(1).filter(x => x.p.t === G.my); G.gala = { y: G.year, nm: LI[C.lg].n, f: L.map(snapP) }; award(w, `MVP de la temporada, ${LI[C.lg].n}`); w.hv = Math.min(.5, (w.hv || 0) + .15); w.m = clamp(w.m + 12, 5, 100); if (w.t === G.my) { cnt().mvp = 1; G.soc.mood = clamp(G.soc.mood + 8, 0, 100); fanUp(G.T[G.my], 1.02); post('mvp', w.n) } news(`${w.n}, MVP de la temporada en ${LI[C.lg].n}`); let x = '';
  for (const q of me) { const p = q.p, up = (p.o[5] + rnd() * 30) > 82; if (up) p.fm = r1(clamp(p.fm + 1.6, -4, 4)); else p.m = clamp(p.m - 9, 5, 100); x += ` ${p.n} se quedó a un paso y ${up ? 'se ha picado: quiere demostrar que era suyo' : 'está tocado'}.` } mail(`Gala de ${LI[C.lg].n}: MVP de la temporada`, `Finalistas: ${L.map(q => q.p.n).sort().join(', ')}. El premio es para ${w.n}, de ${G.T[w.t].n}.${x}`, null, 'comp')
}
// ---------- Finales: MVP y premios ----------
const PZS = { 1: [250, 125, 70, 70], 2: [30, 15, 8, 8] };
function purse(C) { if (C.pz) return [1, .5, .27, .27, .14, .14, .14, .14, .05].map(k => Math.round(C.pz * k)); return PZS[C.big || C.lg && LI[C.lg]?.tier === 1 ? 1 : 2] }
const purseOf = (C, i) => { const P = purse(C); return P[i] ?? (C.pz ? P[8] : 0) };
function finMvp(C) {
  const r = C.res.at(-1); if (!r || C.up) return; const [a, b, x, y] = r, w = x > y ? a : b, l = x > y ? b : a, n = x + y, S = G._ser; let o; if (S && S[a] && S[b]) { const Z = [...S[w].map(q => [q, 3.5]), ...S[l].map(q => [q, 0])].filter(z => z[0].n && PI.has(z[0].p)).map(([q, k]) => [q, (q.k * 3 + q.a * 1.6 - q.d * 2) / q.n + k]).sort((p, q) => q[1] - p[1])[0]; if (Z) { const q = Z[0], c = Object.entries(q.c).sort((p, z) => z[1] - p[1])[0]; o = { p: q.p, c: +c[0], k: q.k, d: q.d, a: q.a, m: q.n } } }
  if (!o) { const t = Math.abs(x - y) === 1 && rnd() < .08 ? l : w, p = lineup(t).filter(Boolean).map(p => [p, eff(p) + nrm() * 3.5 + [0, 0, 1, 1, -1.5][p.r]]).sort((p, q) => q[1] - p[1])[0]?.[0]; if (!p) return; const K = [3.2, 3, 4.6, 5.4, 1][p.r]; o = { p: p.i, c: pick(p.ch.slice().sort((a, b) => b[1] - a[1]).slice(0, 3))[0], k: Math.round(n * K * (.8 + rnd() * .5)), d: Math.round(n * (1 + rnd() * 1.6)), a: Math.round(n * [5, 8, 6, 6, 11][p.r] * (.8 + rnd() * .4)), m: n } }
  const p = PI.get(o.p); C.mvp = { ...o, n: p.n, t: p.t, r: p.r }; award(p, `MVP de la final, ${C.nm}`); p.hv = Math.min(.5, (p.hv || 0) + .1); p.m = clamp(p.m + 9, 5, 100); if (C.big || C.id === 'EM' || LI[C.lg]?.tier === 1 || C.lg === G.T[G.my].l) news(`${p.n}, MVP de la final de ${C.nm}`)
}
// Datos de cada jugador en tu serie: se suman mapa a mapa
function serAdd(M) { const g = M.g, S = M.ser = M.ser || {}; [[G.my, M.A, M.da], [M.op, M.B, M.db]].forEach(([t, L, D], s) => { const Z = S[t] = S[t] || L.map(p => ({ p: p.i, n: 0, k: 0, d: 0, a: 0, c: {} })); L.forEach((p, r) => { const z = Z.find(q => q.p === p.i); if (!z) return; const q = g.pl[s][r]; z.n++; z.k += q.k; z.d += q.d; z.a += q.a; z.c[D[r]] = (z.c[D[r]] || 0) + 1 }) }) }
const vitC = x => ({ nm: [], hh: [0, 0], path: null, ...x });
function titleRec(C, pz, ex, f0) { // deja constancia del título, se haya jugado o no en pantalla
  const M = G.mgr, r = C.res.at(-1), T = G.T[G.my], op = r[0] === G.my ? r[1] : r[0], sc = r[0] === G.my ? `${r[2]}-${r[3]}` : `${r[3]}-${r[2]}`, w = C.nm.split(',')[0], prev = M.tit.slice(0, -1), S = prev.filter(p => p[1].split(',')[0] === w); let nth = 1; for (let i = 1; S.some(p => p[0] === G.year - i); i++) nth++; const mt = minT;
  const c = vitC({ me: mt(T), op: mt(G.T[op]), nm: lineup(G.my).map((p, r) => p ? [p.n, r] : ['', r]), comp: C.nm, year: G.year, big: C.big && C.pz ? 1 : 0, hh: G.hh?.[op] || [0, 0], riv: riv(G.my, op) >= RIVD ? 1 : 0, score: sc, first: prev.length ? 0 : 1, nth, from: M.hist.length > 1 ? LI[T.l].n : 'cero', mv: C.mvp?.n || '' }); const v = { y: G.year, n: C.nm, c, x: { pz, ex, bon: G.bon?.c === C.id ? Math.round(pz * G.bon.p) : 0, fans: Math.round((T.f - f0) * 1000), mvp: C.mvp || null, op, wk: G.wk, rch: G.rch } }; G.bon = null; (M.vit = M.vit || []).push(v); if (M.vit.length > 30) M.vit.shift(); (G.pend = G.pend || []).push(v.id = G.nid++); G.lastT = { wk: G.wk, n: C.nm };
  mail(`La directiva os felicita por ${C.nm}`, `${T.ow && G.orig ? T.ow + ': «' : ''}Esto es lo que pedíamos. La ciudad está en la calle y el club, orgulloso.${T.ow && G.orig ? '»' : ''}`, null, 'comp')
}
function fixVit() { // partidas anteriores: trofeos que faltan en la vitrina
  const M = G.mgr; if (!M) return; M.vit = M.vit || []; const T = G.T[G.my], mt = { n: T.n, t: T.t, c1: T.c1, c2: T.c2, i: T.i, cr: T.cr || null }, F = M.tit.filter(([y, n]) => !/^Plaza/.test(n) && !M.vit.some(v => v.y === y && v.n === n)); if (!F.length) return; for (const [y, n] of F) M.vit.push({ y, n, id: G.nid++, c: vitC({ me: mt, op: { ...mt, c1: mt.c2, c2: mt.c1 }, nm: lineup(G.my).map((p, r) => p ? [p.n, r] : ['', r]), comp: n, year: y, big: Object.values(TN).includes(n) ? 1 : 0, first: M.tit[0][0] === y && M.tit[0][1] === n ? 1 : 0, nth: 1, from: 'cero', own: 1 }), x: { old: 1 } }); const o = [...M.tit.map(t => t[0] + t[1])]; M.vit.sort((a, b) => o.indexOf(a.y + a.n) - o.indexOf(b.y + b.n)); (G.pend = G.pend || []).push(M.vit.find(v => v.y === F.at(-1)[0] && v.n === F.at(-1)[1]).id)
}
// ---------- Archivo de competiciones ----------
const arcId = C => `${C.y}-${C.id}-${C.s0}`;
function arcPut(C) {
  const c = cur(), main = C.big || C.id === 'EM' || C.lg && (LI[C.lg].tier === 1 || C.lg === G.T[G.my].l), o = { y: G.year, id: C.id, s0: c.s, s: C.s, f: C.f, lg: C.lg || null, nm: C.nm, big: C.big, pz: C.pz || 0, rk: C.rk, res: C.res.map(r => [r[0], r[1], r[2], r[3], r[4], C.st[r[4]].k === 'br' ? '' : r[5], r[6]]).filter(r => r[5] === ''), st: C.st.map(S => ({ k: S.k, n: S.n, t: S.t, gn: S.gn, tb: S.tb, go: S.k === 'br' ? undefined : S.go || [S.out], out: S.out, b: S.b })), mvp: C.mvp || null, q5: C.q5 || null, done: 1, arc: 1 };
  G.arc = (G.arc || []).filter(a => !(a.lg === o.lg && a.id === o.id && !a.mn) && !(a.y === o.y && a.id === o.id && a.s0 === o.s0)); if (main) o.mn = 1; G.arc.unshift(o); const lim = G.year - 8; G.arc = G.arc.filter(a => a.y > lim)
}
