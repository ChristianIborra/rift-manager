// Calendario de vuestros partidos: lo jugado con su resultado y lo que viene
const MES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'], DIS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
// Cada semana del juego se juega de viernes a domingo, empezando el segundo fin de semana de enero
const caIni = y => { const d = new Date(y, 0, 8); d.setDate(8 + (12 - d.getDay()) % 7); return d }, caDia = (y, s, h) => { const d = caIni(y); d.setDate(d.getDate() + s * 7 + h); return d }, caK = d => d.getMonth() * 32 + d.getDate();
const caFec = d => `${['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][d.getDay()]} ${d.getDate()} de ${MES[d.getMonth()].toLowerCase()}`;
const caP0 = C => CAL.findIndex(c => c.k + c.s === C.ph), caT = (C, r) => C.from + Math.floor(r * (C.to - C.from) / C.T);
function caAdd(m, s) { const a = m.a === G.my, C = G.C[m.c], S = C.st.at(-1), l = S.k === 'br' ? stN(S, m) : S.k === 'sw' ? `Suiza, ronda ${S.r + 1}` : `Jornada ${S.r + 1}`; G.cald = caLog(); G.cald.push({ y: G.year, s: G.step, h: G.slot, c: C.nm, id: C.id, l, op: a ? m.b : m.a, r: a ? s : [s[1], s[0]], ci: roadIs(m) ? G.road?.city : undefined }); if (G.cald.length > 160) G.cald.shift() }
// En partidas anteriores a la 2.10 recupera lo jugado en la fase actual
function caLog() {
  if (G.cald) return G.cald; const o = []; for (const C of Object.values(G.C)) { if (!C.ids.includes(G.my) || !C.ph) continue; const p = caP0(C), n = {}; for (const r of C.res) { if (r[0] !== G.my && r[1] !== G.my) continue; const i = r[4], j = /(\d+)$/.exec(r[5]), q = C.st[i].k === 'br' ? n[i] = (n[i] ?? -1) + 1 : +(j?.[1] || 1) - 1, t = caT(C, Math.min(C.T - 1, sum(C.R.slice(0, i)) + q)), a = r[0] === G.my; o.push({ y: G.year, s: p + Math.floor(t / 3), h: t % 3, c: C.nm, id: C.id, l: r[5], op: a ? r[1] : r[0], r: a ? [r[2], r[3]] : [r[3], r[2]] }) } }
  return o.sort((a, b) => a.s - b.s || a.h - b.h)
}
function caProx() { // lo que falta: liguillas completas, el cruce que toca y las fechas de las siguientes fases
  const o = [], w0 = G.step - cur().w, n0 = cur().w * 3 + G.slot; for (const C of Object.values(G.C)) {
    if (C.done || !C.ids.includes(G.my) || !inPhase(C)) continue; const i = C.st.length - 1, S = C.st[i], D = defOf(C); let ant = n0 - 1; const put = (k, x) => { const t = Math.max(ant + 1, caT(C, k)); ant = t; if (x) o.push({ y: G.year, s: w0 + Math.floor(t / 3), h: t % 3, c: C.nm, id: C.id, ...x }) };
    const ms = roundMatches(C).filter(m => m.a === G.my || m.b === G.my), bo = r => { const b = D[i].bo; return typeof b === 'function' ? b(r, C.R[i]) : b }, road = r => G.road?.mk && G.road.mk.c === C.id && G.road.mk.si === i && G.road.mk.r === r ? G.road.city : undefined;
    if (S.k === 'rr') for (let r = S.r; r < C.R[i]; r++) { const m = S.sc[r]?.find(m => m.includes(G.my)); put(C.r + r - S.r, m && { l: `Jornada ${r + 1}`, op: m[0] === G.my ? m[1] : m[0], bo: bo(r), ci: road(r) }) } else { const m = ms[0]; put(C.r, m && { l: S.k === 'br' ? stN(S, m) : `Suiza, ronda ${S.r + 1}`, op: m.a === G.my ? m.b : m.a, bo: m.bo }); for (let r = S.r + 1; r < C.R[i]; r++) put(C.r + r - S.r, r === C.R[i] - 1 && S.k === 'br' && { l: 'Final', f: 1 }) }
    let k = C.r + C.R[i] - S.r; for (let j = i + 1; j < D.length; j++) for (let r = 0; r < C.R[j]; r++, k++) put(k, r === 0 ? { l: `Empieza: ${D[j].n}`, q: 1 } : r === C.R[j] - 1 && j === D.length - 1 ? { l: 'Final', f: 1 } : 0)
  } return o
}
const caFase = c => c.k === 'sp' ? `Split de ${SPN[c.s]}` : c.k === 'in' ? ['', TN.FS, TN.MSI, TN.WO][c.s] : c.k === 'pro' ? 'Promoción' : 'Mercado abierto';
function calP() {
  const L = [...caLog().filter(e => e.y === G.year), ...caProx()], hoy = caDia(G.year, G.step, G.slot), M = clamp(sub.cam2 ?? hoy.getMonth(), 0, 11), D = {}, sg = L.find(e => !e.r && e.op != null); for (const e of L) (D[caK(caDia(e.y, e.s, e.h))] ||= []).push(e);
  const P = L.filter(e => e.r), g = P.filter(e => e.r[0] > e.r[1]).length, a = new Date(G.year, M, 1), of = (a.getDay() + 6) % 7, n = new Date(G.year, M + 1, 0).getDate(), i0 = caIni(G.year); let h = '';
  for (let w = 0; w * 7 < of + n; w++) {
    const v = new Date(G.year, M, 1 - of + w * 7 + 4), st = Math.round((v - i0) / 6048e5), f = CAL[st]; h += `<div class="caw ${st === G.step ? 'on' : ''}">${f ? `<b>${caFase(f)}</b>${f.k === 'sp' || f.k === 'in' ? `<span class="s dim">Semana ${f.w + 1}</span>` : ''}` : '<span class="s dim">Descanso</span>'}</div>`;
    for (let k = 0; k < 7; k++) { const d = 1 - of + w * 7 + k; if (d < 1 || d > n) { h += '<div class="cad v"></div>'; continue } const E2 = D[M * 32 + d] || []; h += `<div class="cad ${caK(hoy) === M * 32 + d ? 'hoy' : ''}"><i>${d}</i>${E2.map(caE).join('')}</div>` }
  }
  return `<div class="row sp"><div class="row"><button class="btn sm" data-a="cam2" data-x="${M - 1}" aria-label="Mes anterior" ${M ? '' : 'disabled'}>‹</button><h2 style="min-width:190px;text-align:center"><span>${MES[M]}</span> ${G.year}</h2><button class="btn sm" data-a="cam2" data-x="${M + 1}" aria-label="Mes siguiente" ${M < 11 ? '' : 'disabled'}>›</button>${M !== hoy.getMonth() ? B('Volver a hoy', 'cam2', '', 'sm') : ''}</div><p class="s">${sg ? `<span class="dim">Siguiente:</span> <b data-nt>${E(G.T[sg.op].n)}</b>, <span>${caFec(caDia(sg.y, sg.s, sg.h))}</span>` : '<span class="dim">Sin partidos cerrados por ahora.</span>'}${P.length ? ` <span class="tag">${g} ganados, ${P.length - g} perdidos</span>` : ''}</p></div><div class="cal"><div class="cah"></div>${DIS.map(x => `<div class="cah">${x}</div>`).join('')}${h}</div><p class="s dim">Las fechas de eliminatorias y finales solo os afectan si os clasificáis. Pulsa en un partido para ver al rival.</p>`
}
function caE(e) {
  if (e.op == null) return `<div class="cae ${e.f ? 'f' : 'q'}"><b>${E(e.l)}</b><span>${E(e.c)}</span></div>`; const T = G.T[e.op], w = e.r && e.r[0] > e.r[1];
  return `<button class="cae ${e.r ? w ? 'w' : 'l' : 'p'} ${e.ci ? 'rd' : ''}" data-a="tm" data-x="${e.op}" title="${E(T.n)}. ${E(e.c)}, ${E(e.l)}">${crest(T, 30)}<span class="f1"><b data-nt>${E(T.t)}</b><span>${E(e.l)}</span></span>${e.r ? `<strong>${e.r[0]}-${e.r[1]}</strong>` : `<span class="s dim">${e.bo > 1 ? `Bo${e.bo}` : 'Bo1'}</span>`}${e.ci ? `<em>Roadtrip en ${E(e.ci)}</em>` : ''}</button>`
}
const AX12 = { cam2(m) { sub.cam2 = m === '' ? undefined : +m; render(1) } };
