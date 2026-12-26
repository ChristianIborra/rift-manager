// Aspecto: tema oscuro o claro, color de acento sacado del club y columna fija de la derecha
const h2r = c => { let s = String(c).replace('#', ''); if (s.length < 6) s = [...s].map(x => x + x).join(''); return [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) || 0) }, r2h = r => '#' + r.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const rgbH = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2, s = d ? d / (1 - Math.abs(2 * l - 1)) : 0, h = d ? (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 : 0; return [h, s, l] };
const hRgb = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return 255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) }; return [f(0), f(8), f(4)] };
const rlum = r => { const [a, b, c] = r.map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * a + .7152 * b + .0722 * c }, ctr = (a, b) => { const x = rlum(a), y = rlum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05) };
// Acento legible: parte del color del club y ajusta la luz hasta que se lea sobre los paneles
function accent(T, cla) {
  const C = T ? [T.c1, T.c2].map(h2r).map(rgbH) : [], ok = C.find(c => c[1] > .28 && c[2] > .1 && c[2] < .92) || [255, .78, .6]; let [h, s] = ok; s = clamp(s, .45, .92); const pan = cla ? [255, 255, 255] : [33, 35, 39]; let l = cla ? .46 : .6, t = hRgb(h, s, l);
  for (let i = 0; i < 40 && ctr(t, pan) < 4.7; i++) { l += cla ? -.012 : .012; t = hRgb(h, s, l) }
  let bl = clamp(ok[2] || .5, .36, .56), b = hRgb(h, s, bl); const dk = [18, 19, 22], wh = [255, 255, 255]; for (let i = 0; i < 40 && Math.max(ctr(b, dk), ctr(b, wh)) < 4.7; i++) { bl += .012; b = hRgb(h, s, bl) }
  return { t: r2h(t), b: r2h(b), o: ctr(b, wh) >= 4.3 ? '#fff' : '#121316' };
}
let thK = '';
function theme() {
  const full = MS && ['draft', 'live'].includes(MS.v), cla = SET.th === 'cla' && G && !full, T = G && G.T[G.my], k = (T ? T.c1 + T.c2 : '') + cla; if (k === thK) return; thK = k;
  const a = accent(T, cla), st = document.documentElement.style; st.setProperty('--hot', a.t); st.setProperty('--riv', a.t); st.setProperty('--hb', a.b); st.setProperty('--ob', a.o); document.documentElement.classList.toggle('cla', !!cla);
}
// Lo que no conviene olvidar: se calcula, no llena el buzón
function todoL() {
  const o = [], T = G.T[G.my], R = RO[G.my], w = lineupOK(); if (w) o.push(['bad', w, 'nav', 'squad']);
  const fin = R.filter(p => p.c <= G.year); if (fin.length) o.push(['', `${fin.length > 1 ? `Acaban contrato ${fin.slice(0, 3).map(p => p.n).join(', ')}${fin.length > 3 ? ` y ${fin.length - 3} más` : ''}` : `${fin[0].n} acaba contrato`} este año.`, 'nav', 'squad']);
  const can = lineup(G.my).filter(p => p && p.f > 55); if (can.length) o.push(['bad', `${can.map(p => p.n).join(', ')} ${can.length > 1 ? 'están cansados' : 'está cansado'}.`, 'nav', 'train']);
  const tri = R.filter(p => p.m < 40); if (tri.length) o.push(['bad', `${tri.map(p => p.n).join(', ')} ${tri.length > 1 ? 'están' : 'está'} con la moral baja.`, 'nav', 'squad']);
  if (libS() < 0) o.push(['bad', 'Los sueldos pasan del presupuesto.', 'nav', 'fin']); if (G.cash < 0) o.push(['bad', 'El club está en números rojos.', 'nav', 'fin']);
  if (G.iv && !G.iv.end || G.deb && !G.deb.end) o.push(['', 'Tienes una cita con la prensa.', 'nav', 'press']);
  return o;
}
function sideH() {
  const A = needAns(), O = G.inbox.filter(m => m.act && !A.includes(m)), T = todoL(), m = myMatch(), op = m && V !== 'home' && G.T[m.a === G.my ? m.b : m.a], C = m && G.C[m.c];
  const pen = [...A, ...O].slice(0, 5).map(x => `<button class="sdi" data-a="nav" data-x="mail"><b>${E(x.t)}</b><span class="s ${A.includes(x) ? 'hotc' : 'dim'}">${x.ex ? x.ex - G.wk > 1 ? `Quedan ${x.ex - G.wk} semanas` : 'Última semana' : 'Requiere respuesta'}</span></button>`).join('') + (A.length + O.length > 5 ? `<button class="sdi" data-a="nav" data-x="mail"><span class="s dim">Y ${A.length + O.length - 5} más en el buzón</span></button>` : '') + T.map(([c, t, a, x]) => `<button class="sdi" data-a="${a}" data-x="${x}"><span class="s ${c}">${E(t)}</span></button>`).join('');
  return `<div class="sdb">${op ? `<section><h2>Próximo partido</h2><button class="sdi sdm" data-a="tm" data-x="${op.i}">${crest(op, 38)}<span><b>${E(op.n)}</b><br><span class="s dim">${E(C.nm)}. ${m.bo > 1 ? `Al mejor de ${m.bo}` : 'A una partida'}</span></span></button></section>` : ''}<section>${B('Ver el calendario', 'gosub', 'comp:ct:cal', 'sm')}</section><section><h2>Pendiente</h2>${pen || '<p class="dim s">Todo al día.</p>'}</section>${G.pastW.length ? `<section><h2>Últimos partidos</h2>${G.pastW.slice(0, 5).map(([o, a, b, w]) => `<div class="sdr"><i class="${w ? 'w' : 'l'}">${w ? 'V' : 'D'}</i><span class="f1">${E(G.T[o].n)}</span><b>${a}-${b}</b></div>`).join('')}</section>` : ''}<section><h2>Noticias</h2>${G.news.slice(0, 9).map(n => `<p class="sdn s">${E(n.t)}</p>`).join('') || '<p class="dim s">Sin novedades por ahora.</p>'}</section></div>`;
}
const fiveH = () => `<div class="pan"><div class="row sp" style="margin-bottom:6px"><h2>Tu quinteto</h2>${B('Plantilla', 'nav', 'squad', 'sm')}</div>${lineup(G.my).map((p, r) => p ? `<div class="ln5" data-a="pl" data-x="${p.i}">${rIc(r)}${ovc(O(p))}<span><b>${E(p.n)}</b><br><span class="dim s">${fo(p) || (p.m > 75 ? 'muy animado' : 'bien')}</span></span><span class="s dim">Moral ${Math.round(p.m)}${bar(p.m)}</span></div>` : `<div class="ln5">${rIc(r)}<span></span><span class="bad">Sin jugador</span></div>`).join('')}</div>`;
