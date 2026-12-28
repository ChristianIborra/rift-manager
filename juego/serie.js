// Dentro de la serie: repetición de la partida, charla entre mapas, rivales que te estudian y narrador
// ---------- Repetición ----------
// Mientras se juega (o se salta) se guarda dónde está cada uno. Solo vive hasta que sales del partido
const recF = g => { const R = g.rec = g.rec || [], L = LVW, t = g.m - 1 + Math.min(1, L.t), u = R.at(-1); if (u && t - u.t < .028) return; R.push({ t, a: L.ag.flatMap(a => [a.p[0], a.p[1], a.hp, a.dead ? 1 : 0]), f: LNS.map(l => L.fr[l]), w: L.lt.flat() }) };
const PTX = { kill: 1, baron: 1, elder: 1, drake: 1, tower: 1, herald: 1, inhib: 1, ntow: 1, nexus: 1, grub: 1 };
function plays(M) {
  if (M.g.pys) return M.g.pys; const g = M.g, S = M.sh.filter(e => PTX[e.ty] && e.rt != null), C = []; for (const e of S) { const c = C.at(-1); if (c && e.rt - c.b < .55 && e.rt - c.a < 1.6) { c.e.push(e); c.b = e.rt } else C.push({ a: e.rt, b: e.rt, e: [e] }) }
  const val = e => (e.gd ? sum(e.gd.map(x => x[2])) : 0) + (e.ty === 'kill' ? 260 * e.kl.length : e.ty === 'baron' ? 1800 : e.ty === 'elder' ? 3200 : e.ty === 'drake' ? /Alma/.test(e.t) ? 4200 : 500 : e.ty === 'nexus' ? 900 : 0);
  C.forEach(c => { c.v = sum(c.e.map(e => (e.s ? -1 : 1) * val(e))); c.i = sum(c.e.map(val)) * clamp(c.b / 22, .5, 1.35); c.s = c.v < 0 ? 1 : 0; const K = [0, 1].map(s => sum(c.e.filter(e => e.ty === 'kill' && e.s === s).map(e => e.kl.length))), top = c.e.slice().sort((a, b) => val(b) - val(a))[0]; c.k = K; c.t = top.t; c.x = c.e.filter(e => e !== top && e.ty !== 'kill').map(e => e.t).slice(0, 2) });
  const w = g.w, ok = c => (g.h.slice(Math.ceil(c.b) + 1).every(h => w ? h < 400 : h > -400)), G2 = C.filter(c => c.s === w && c.e.every(e => e.ty !== 'nexus')), dec = G2.filter(ok).sort((a, b) => b.i - a.i)[0] || G2.sort((a, b) => b.i - a.i)[0]; if (dec) dec.dec = 1;
  const nex = C.find(c => c.e.some(e => e.ty === 'nexus')), T = C.filter(c => c !== dec && c !== nex).sort((a, b) => b.i - a.i).slice(0, 8); return g.pys = [...T, dec, nex].filter(Boolean).sort((a, b) => a.a - b.a)
}
let RPX = null;
function repOpen() { const M = MS, L = plays(M); if (!M.g.rec?.length) return toast('De este mapa no hay repetición.', 1); const i = Math.max(0, L.findIndex(c => c.dec)); RPX = { L, i, on: 1, all: 0, bk: LVW, t: 0, last: 0 }; M.v = 'rep'; render(); repIr(i) }
function repIr(i) { const P = RPX; if (!P) return; P.i = clamp(i, 0, P.L.length - 1); const c = P.L[P.i], R = MS.g.rec; P.a = Math.max(R[0].t, c.a - .55); P.z = Math.min(R.at(-1).t, c.b + .3); P.t = P.a; P.on = 1; P.fin = 0; P.fx = []; P.ya = new Set(); P.b = 0; repUp() }
function repUp() { const P = RPX; document.querySelectorAll('.rpl button').forEach((b, i) => b.classList.toggle('on', i === P.i)); const b = $('[data-a=repp]'); if (b) b.textContent = P.on ? 'Pausa' : P.fin ? 'Ver otra vez' : 'Seguir'; $('.rpl .on')?.scrollIntoView({ block: 'nearest' }); const c = P.L[P.i], e = $('#rpx'); if (e) e.innerHTML = `<b>${Math.floor(c.a)}:${String(Math.floor(c.a % 1 * 60)).padStart(2, '0')}</b> <span>${E(c.t)}${/[.!?]$/.test(c.t) ? '' : '.'}</span>${c.x.length ? ` <span>Después:</span> ${c.x.map(x => `<span>${E(x)}</span>`).join(', ')}` : ''}` }
function repInit() {
  cancelAnimationFrame(raf); mapBg = mapBg || mapBase(); const M = MS, g = M.g, R = g.rec, P = RPX; if (!P || !R) return; const V2 = { rep: 1, q: [], fx: [], sd: s => s ? 1 - g.side : g.side, ag: [0, 1].flatMap(s => [0, 1, 2, 3, 4].map(r => ({ s, r, sd: s ? 1 - g.side : g.side, rc: 0, p: [0, 0], hp: 1, dead: 0 }))), fr: {}, lt: [[0, 0, 0], [0, 0, 0]], t: 0 }; P.V = V2;
  const F = now => {
    if (MS !== M || M.v !== 'rep') { LVW = P.bk; return } const dt = P.last ? Math.min(.08, (now - P.last) / 1000) : 0; P.last = now; if (P.on) P.t += dt / (DUR[2] * 1.35); if (P.t >= P.z) { P.t = P.z; if (P.on) { if (P.all && P.i < P.L.length - 1) repIr(P.i + 1); else { P.on = 0; P.fin = 1; repUp() } } }
    let lo = 0, hi = R.length - 1; while (lo < hi) { const m = lo + hi + 1 >> 1; R[m].t <= P.t ? lo = m : hi = m - 1 } const A = R[lo], B2 = R[Math.min(R.length - 1, lo + 1)], k = B2.t > A.t ? clamp((P.t - A.t) / (B2.t - A.t), 0, 1) : 0;
    V2.ag.forEach((a, i) => { const [x, y, h, d] = A.a.slice(i * 4, i * 4 + 4), [x2, y2, h2] = B2.a.slice(i * 4, i * 4 + 3), far = Math.hypot(x - x2, y - y2) > 9; a.p = far ? [x, y] : [x + (x2 - x) * k, y + (y2 - y) * k]; a.hp = h + (h2 - h) * k; a.dead = d }); LNS.forEach((l, i) => V2.fr[l] = A.f[i] + (B2.f[i] - A.f[i]) * k); V2.lt = [A.w.slice(0, 3), A.w.slice(3)]; V2.t = P.t % 1; V2.mm = P.t;
    for (const e of P.L[P.i].e) if (!P.ya.has(e) && e.rt <= P.t && P.t - e.rt < .12) { P.ya.add(e); if (e.kl) for (const [, v] of e.kl) { const a = V2.ag[(1 - e.s) * 5 + v]; V2.fx.push({ x: a.p[0], y: a.p[1], t: 1, k: 'x' }) } else { const p = PIT[e.at] || (e.nx != null ? mir(V2.sd(e.nx), e.ty === 'ntow' ? NXT[e.ti] : NEX) : along(e.at, V2.fr[e.at] ?? .5)); V2.fx.push({ x: p[0], y: p[1], t: 1, k: 'o', big: e.ty !== 'tower' }) } const b = $('#ban'); if (b) { b.textContent = e.t; b.style.background = (e.s ? 1 - M.side : M.side) ? '#a82f2a' : '#1c65a5'; b.classList.add('on'); clearTimeout(evShow.t); evShow.t = setTimeout(() => b.classList.remove('on'), 1700) } if (e.kl) AU.play('kill') }
    V2.fx.forEach(f => f.t -= dt * 1.4); V2.fx = V2.fx.filter(f => f.t > 0); LVW = V2; drawMap(); const c = $('#rpc'); if (c) { c.style.left = P.t / Math.max(30, g.h.length - 1) * 100 + '%' } raf = requestAnimationFrame(F)
  }; raf = requestAnimationFrame(F)
}
const repQuit = () => { cancelAnimationFrame(raf); if (RPX) LVW = RPX.bk; RPX = null; MS.v = 'res'; render() };
const repoV = () => { const M = MS, g = M.g, P = RPX, mx = Math.max(30, g.h.length - 1), nm = s => G.T[s ? M.op : G.my].t; return `<div class="row sp"><h1>Repetición${M.m.bo > 1 ? ` del mapa ${M.n}` : ''}</h1><div class="row">${B('Ver todas seguidas', 'repa', '', 'sm')}${B('Volver al resumen', 'repq', '', 'sm hot')}</div></div><section class="rps"><div class="mc"><canvas id="mapc" width="768" height="768" role="img" aria-label="Repetición en el mapa"></canvas><div class="ban" id="ban"></div><span class="tag" id="clk" style="position:absolute;left:10px;top:10px;font-size:18px"></span></div><div class="g" style="grid-template-rows:auto auto minmax(0,1fr);min-height:0"><div class="pan g"><div style="position:relative">${goldG(96)}${P.L.map((c, i) => `<button class="rpm ${c.dec ? 'dec' : ''} ${sdc(c.s)}" data-a="repi" data-x="${i}" style="left:${c.a / mx * 100}%" title="Minuto ${Math.floor(c.a)}"></button>`).join('')}<i id="rpc"></i></div><p class="s" id="rpx"></p><div class="row">${B('Anterior', 'repi', '-', 'sm')}${B('Pausa', 'repp', '', 'sm')}${B('Siguiente', 'repi', '+', 'sm')}</div></div><h3>Jugadas clave</h3><div class="rpl">${P.L.map((c, i) => `<button class="opt" data-a="repi" data-x="${i}"><span class="num">${Math.floor(c.a)}′</span>${(() => { const k = obE(c.e.slice().sort((a, b) => ({ elder: 5, baron: 4, nexus: 6, drake: 3 }[b.ty] || 0) - ({ elder: 5, baron: 4, nexus: 6, drake: 3 }[a.ty] || 0))[0]); return k ? obS(k, 26) : '' })()}<span class="f1"><b>${E(c.t)}</b><span class="s dim">${c.k[0] + c.k[1] ? `Bajas: ${nm(0)} ${c.k[0]}, ${nm(1)} ${c.k[1]}` : nm(c.s)}</span></span>${c.dec ? '<span class="tag hotc">Aquí se decidió</span>' : ''}</button>`).join('')}</div></div></section>` };
// ---------- Charla entre mapas ----------
// Cada frase: tono, cuándo encaja, peso y texto. {p} el que peor lo ha pasado, {m} el mejor, {r} rival, {n} minutos, {c} capitán o mejor
const VSN = { calma: 'Calma', exige: 'Exigir más', animo: 'Dar confianza', broma: 'Quitar presión', plan: 'Hablar del juego', uno: 'Hablar con' };
const VSB = [
  // calma
  ['calma', f => f.los && f.n1 && !f.mp, 2, 'Es un mapa. Queda serie de sobra: respirad y volvemos a lo nuestro.'],
  ['calma', f => f.los && f.mp && !f.dec, 5, 'No penséis en remontar la serie entera. Solo existe el siguiente mapa.'],
  ['calma', f => f.dec, 6, 'Todo se decide en un mapa. Haced lo que hacéis cada semana, nada más.'],
  ['calma', f => f.los && f.tiro, 6, 'Teníamos el mapa ganado y se nos fue. Pasa. Lo bueno es que sabemos ganarles.'],
  ['calma', f => f.los && f.pal, 4, 'Han sido {n} minutos muy malos. Se quedan en ese mapa: empezamos de cero.'],
  ['calma', f => f.los && f.larga, 4, 'Una partida tan larga cansa la cabeza. Agua, silencio y cinco minutos sin hablar de ella.'],
  ['calma', f => f.los && f.el, 5, 'Se ha ido todo en la pelea del {a}. Una jugada no borra lo que hicimos bien.'],
  ['calma', f => !f.los && f.mf, 5, 'Queda uno. Sin prisas por cerrar: ellos son los que tienen que arriesgar.'],
  ['calma', f => !f.los && f.rem, 5, 'Vaya remontada. Ahora bajad pulsaciones, que el siguiente empieza cero a cero.'],
  ['calma', f => !f.los && f.emp, 4, 'Hemos empatado, no hemos ganado nada. La misma cabeza que en este mapa.'],
  ['calma', f => !f.los, 1, 'Muy bien. Ahora lo mismo, paso a paso, como si fuéramos cero a cero.'],
  // exigir
  ['exige', f => f.los && f.pal, 5, 'En {n} minutos no se pierde por mala suerte. Quiero ver a otro equipo ahí dentro.'],
  ['exige', f => f.los && f.tiro, 5, 'Con esa ventaja no se puede perder. Los mapas hay que cerrarlos.'],
  ['exige', f => f.los && f.barr, 7, 'Un mapa más así y nos vamos a casa sin ganar ni uno. ¿Es eso lo que queréis?'],
  ['exige', f => f.los && f.mp && !f.dec, 4, 'No hay mañana. El que no salga a dejárselo todo, que me lo diga ahora.'],
  ['exige', f => f.los && f.kd, 4, 'Regalamos demasiadas muertes. Nadie va solo a ningún sitio en el siguiente.'],
  ['exige', f => f.dec, 4, 'Hemos trabajado todo el año para este mapa. Ni un minuto despistados.'],
  ['exige', f => f.los && f.n1, 2, 'Así no se empieza una serie. Quiero más de los cinco desde el minuto uno.'],
  ['exige', f => f.los, 1, 'Esto no es lo que entrenamos. En el siguiente quiero mucho más.'],
  ['exige', f => !f.los && f.mf, 5, 'Estamos a un mapa. Nada de guardarse cosas: hoy se cierra aquí.'],
  ['exige', f => !f.los && f.pas, 4, 'Ha sido fácil y eso me preocupa. Van a cambiar cosas: que no os pillen dormidos.'],
  ['exige', f => !f.los && f.rem, 4, 'Hemos ganado, pero ese inicio no se puede repetir.'],
  ['exige', f => !f.los, 1, 'Ganar no tapa los errores. El siguiente lo quiero más limpio.'],
  // confianza
  ['animo', f => f.los && f.barr, 6, 'Se han remontado series peores que esta. Dadme un mapa y ya veréis quién tiene miedo.'],
  ['animo', f => f.los && f.tiro, 5, 'Les hemos tenido contra las cuerdas. Si lo hicimos una vez, lo hacemos otra.'],
  ['animo', f => f.los && f.fav, 4, 'Sois mejores que {r} y ellos lo saben. Jugad como tal.'],
  ['animo', f => f.los && !f.fav, 4, 'Nadie nos daba nada contra {r} y aquí estamos. No tenemos nada que perder.'],
  ['animo', f => f.dec && f.fin, 8, 'Una final a un solo mapa. De pequeños soñabais con esto: id a por ella.'],
  ['animo', f => f.dec, 6, 'Si tengo que elegir a cinco para jugar este mapa, os elijo a vosotros.'],
  ['animo', f => f.los, 2, 'Hay cosas muy buenas ahí. {m} ha estado enorme: vamos a acompañarle.'],
  ['animo', f => !f.los && f.rem, 6, 'Perdíais y no se rindió nadie. Este equipo no se cae.'],
  ['animo', f => !f.los && f.mf && f.fin, 8, 'A un mapa del título. Os lo habéis ganado: disfrutadlo y a por él.'],
  ['animo', f => !f.los && f.mf, 4, 'Os tienen miedo, se les nota en el draft. Seguid igual.'],
  ['animo', f => !f.los && f.emp, 5, 'Les hemos empatado y ahora son ellos los que dudan. Es nuestro momento.'],
  ['animo', f => !f.los, 2, 'Qué bien habéis jugado. {m}, espectacular. Otra igual.'],
  // quitar presión
  ['broma', f => f.los && f.pal, 5, 'Mirad el lado bueno: {n} minutos y ya estamos merendando.'],
  ['broma', f => f.los && f.larga, 5, '{n} minutos para acabar así. Me debéis todos un café.'],
  ['broma', f => f.los && f.mp && !f.dec, 4, 'Si remontamos esto, pago yo la cena. Y ya sabéis lo que me cuesta.'],
  ['broma', f => f.dec, 5, 'Último mapa. ¿Alguien se acuerda de cómo se jugaba a esto?'],
  ['broma', f => f.los, 2, 'Si alguien necesita ir al baño, que vaya ahora. Y luego, a disfrutar.'],
  ['broma', f => f.los && f.dr, 3, 'Los dragones también dan puntos, ¿eh? Por si alguien no lo sabía.'],
  ['broma', f => !f.los && f.rem, 5, 'Mi médico dice que no me deis más partidas como esta.'],
  ['broma', f => !f.los && f.pas, 4, 'Avisad la próxima vez, que casi no me da tiempo a sentarme.'],
  ['broma', f => !f.los && f.mf, 4, 'Ganad el siguiente rápido, que tengo mesa reservada.'],
  ['broma', f => !f.los, 1, '{m}, guarda algo para el siguiente, que nos vas a dejar sin rival.'],
  // hablar del juego
  ['plan', f => f.los && f.el, 6, 'La serie está en las peleas grandes. Al {a} llegamos antes y con visión, o no vamos.'],
  ['plan', f => f.los && f.rbd, 7, 'Nos han robado el {w} en la cara. La próxima vez, visión antes y {j} bien protegido.'],
  ['animo', f => !f.los && f.rob, 7, '{j}, ese robo del {w} es de los que se recuerdan. Con eso ganamos cualquier serie.'],
  ['plan', f => f.los && f.ba, 5, 'Nos han ganado con el {b}. Un minuto antes, los cinco juntos y con el río visto.'],
  ['plan', f => f.los && f.dr, 4, 'Les hemos dejado todos los dragones. En el siguiente, el río de abajo es nuestro.'],
  ['plan', f => f.los && f.ini, 5, 'Llegamos al minuto 14 muy por detrás. Líneas tranquilas y nada de peleas pronto.'],
  ['plan', f => f.los && f.dud, 5, 'Hemos dudado con el plan. O lo hacemos los cinco o lo cambiamos ahora.'],
  ['plan', f => f.los && f.dra, 5, 'El draft no ayudó, y eso es cosa mía. En el siguiente os lo pongo más fácil.'],
  ['plan', f => f.los, 1, 'Vemos dos jugadas, corregimos eso y no tocamos nada más.'],
  ['plan', f => !f.los && f.drm, 4, 'Los dragones nos han dado el mapa. Van a venir a por ellos: estad preparados.'],
  ['plan', f => !f.los && f.bam, 4, 'El {b} ha sido la clave. Otra vez igual: visión, paciencia y entrar juntos.'],
  ['plan', f => !f.los && f.iniB, 3, 'El inicio ha sido perfecto. Van a cambiar algo en las líneas: hablad más.'],
  ['plan', f => !f.los, 1, 'Van a banear lo que ha funcionado. Tened claro el plan B.'],
  // hablar con uno
  ['uno', f => f.los && f.ph, 5, '{p}, olvida ese mapa. Sé lo que vales y en el siguiente juegas igual de valiente.'],
  ['uno', f => f.los, 1, '{m}, tira de ellos. Hoy te necesitan más que nunca.'],
  ['uno', f => !f.los && f.ph, 4, '{p}, tranquilo: hemos ganado los cinco. El siguiente es el tuyo.'],
  ['uno', f => !f.los, 2, '{m}, partidazo. Van a ir todos a por ti: avisa y te cubrimos.']
];
function vstF() { // qué ha pasado de verdad en el mapa y cómo va la serie
  const M = MS, g = M.g, los = g.w === 1, nd = (M.m.bo + 1) / 2, h = g.h, i = g.sn?.i, kda = r => (g.pl[0][r].k + g.pl[0][r].a * .7 - g.pl[0][r].d * 1.4) + (r === 4 ? 1 : 0), R = [0, 1, 2, 3, 4].sort((a, b) => kda(b) - kda(a)), pr = R.at(-1), mp = M.s[1] === nd - 1, mf = M.s[0] === nd - 1, mx = Math.max(...h), mn = Math.min(...h), k = g.k, g14 = h[Math.min(14, h.length - 1)] || 0;
  return { rob: rbN(g, 0).at(-1), rbd: rbN(g, 1).at(-1), los, n1: M.s[0] + M.s[1] === 1, mp, mf, dec: mp && mf, barr: mp && !M.s[0], emp: M.s[0] === M.s[1], tiro: mx > 3500, rem: mn < -3500, pal: g.m < 27, larga: g.m > 38, pas: g.m < 28 && mn > -1500, kd: k[1] - k[0] > 8, ba: g.ba[1] > g.ba[0], bam: g.ba[0] > g.ba[1], dr: g.dr[1] - g.dr[0] > 2, drm: g.dr[0] - g.dr[1] > 2, el: g.el?.[1] > g.el?.[0], ini: g14 < -1800, iniB: g14 > 1800, dud: g.dud?.length, dra: g.va - g.vb < -1.2, fav: rkOf(G.T[G.my]) >= rkOf(G.T[M.op]) - .5, fin: isFin(M.m), ph: g.pl[0][pr].d >= 4 && kda(pr) < 0, p: pr, m: R[0], n: g.m };
}
// Cuatro o cinco opciones, las que mejor encajan, sin repetir frases en la misma serie ni las de los últimos partidos
function vstO() {
  const M = MS, f = vstF(), ya = G.vsu = G.vsu || [], o = {}; for (const t in VSN) { const L = VSB.map((b, i) => [i, b[0] === t && b[1](f) ? b[2] + rnd() * 2.2 - (ya.includes(i) ? 7 : 0) : -99]).filter(x => x[1] > -90).sort((a, b) => b[1] - a[1])[0]; if (!L) continue; const b = VSB[L[0]], q = /\{p\}/.test(b[3]) ? f.p : f.m; o[t] = [t === 'uno' ? `Hablar con ${M.A[q].n}` : VSN[t], b[3].replace('{p}', M.A[f.p].n).replace('{m}', M.A[f.m].n).replace('{r}', G.T[M.op].n).replace('{j}', M.A[1].n).replace('{w}', () => rbT(f.los ? f.rbd : f.rob)).replace('{n}', f.n).replace('{a}', NM().a).replace('{b}', NM().b), t === 'uno' ? q : null, L[0], b[2]] }
  G.vsu = [...ya, ...Object.values(o).map(x => x[3])].slice(-18); return o
}
//           ambicioso reservado bromista temperamental profesional familiar
const VSR = { calma: [-.3, .8, .2, -.5, .7, .7], exige: [.9, -.7, -.3, -.6, .5, -.4], animo: [.7, .5, .6, .8, .3, .8], broma: [-.4, .1, 1, .3, -.5, .4], plan: [.5, .5, -.1, .1, .9, .2], uno: [.1, .1, .2, .1, .2, .4] };
const VSF = { 2: ['asiente con fuerza', 'se levanta el primero', 'choca la mano con todos'], 1: ['asiente', 'parece convencido', 'respira hondo y sonríe'], 0: ['escucha sin decir nada', 'mira el móvil un segundo', 'se encoge de hombros'], '-1': ['baja la mirada', 'resopla', 'pone mala cara'], '-2': ['se va a por agua a mitad de frase', 'contesta de malas maneras', 'se pone los cascos'] };
const vstIn = t => { const u = understand(t); if (u.has('insulto')) return 'malo'; if (u.has('critica') || u.has('entreno')) return 'exige'; if (u.has('broma')) return 'broma'; if (u.has('elogio') || u.has('animo') || u.has('titulo') || u.has('chulo')) return 'animo'; if (u.has('descanso') || u.has('humilde') || u.has('disculpa') || /tranquil|calma|paciencia|respir/.test(plain(t))) return 'calma'; return '' };
function vstDi(k, t) {
  const M = MS, X = M.vt; if (X.k) return; const los = M.g.w === 1, pal = M.g.m < 26, u = [0, 0]; X.k = k || 'nada'; const f = vstF(), op = X.o?.[k], rep = k && (M.vk || []).includes(k); X.d = t || op?.[1] || ''; X.r = M.A.map(p => { let z = k === 'malo' ? -1.3 : k ? VSR[k][p.tr] : 0; if (k === 'exige') z += los ? pal ? .1 : .45 : -.5; if (k === 'calma') z += los ? .4 : -.1; if (k === 'animo') z += los ? .1 : .2; if (k === 'broma') z += los ? pal || f.barr ? -.5 : 0 : .5; if (k === 'plan') z += los ? .3 : 0; if (k === 'uno') z += op && p === M.A[op[2]] ? 1.1 : .1; if (k === 'exige') z += f.pas && !los ? .35 : f.barr || f.tiro ? .15 : 0; if (k === 'animo') z += f.dec ? .25 : 0; if (k === 'calma') z += f.dec || f.tiro ? .2 : f.pas ? -.2 : 0; if (op && op[4] > 3) z += .15; if (rep) z -= .45; if (p.i === G.ves?.cap) z += .2; z += (p.m - 60) / 110 + nrm() * .42; const n = clamp(Math.round(z * 1.35), -2, 2); p.m = clamp(p.m + n * 1.5, 5, 100); u[0] += n; return [p.i, n, pick(VSF[n])] }); X.rep = rep; if (k) (M.vk = M.vk || []).push(k); M.td = r2(clamp(u[0] * .12, -1.1, 1.1)); AU.play(M.td >= 0 ? 'ok' : 'bad')
}
function vstV() {
  const M = MS, X = M.vt = M.vt || { f: M.foc ?? null }, W0 = X.o = X.o || vstO(), los = M.g.w === 1, nd = (M.m.bo + 1) / 2, sc = `${M.s[0]}-${M.s[1]}`, rol = r => RO[G.my].filter(p => p.r === r && p !== M.A[r] && !p.inj && !M.A.includes(p)), K = [0, 1, 2, 3, 4].map(r => [r, rol(r)]).filter(x => x[1].length), ext = L => imports(L) > 2; const st = M.s[0] === nd - 1 && M.s[1] === nd - 1 ? 'Mapa decisivo: el que gane se lleva la serie.' : M.s[1] === nd - 1 ? 'Si perdéis el siguiente, estáis fuera de la serie.' : M.s[0] === nd - 1 ? 'Un mapa más y la serie es vuestra.' : M.s[0] === M.s[1] ? 'Todo igualado.' : los ? M.s[0] > M.s[1] ? 'Seguís por delante, pero se acercan.' : 'Toca reaccionar.' : 'Vais bien. No os relajéis.';
  return `${hd()}<div class="row sp"><div><h1>Vestuario, antes del mapa ${M.n + 1}</h1><p class="dim">Vais ${sc}. ${st}</p><p class="s"><span>${los ? 'Perdisteis' : 'Ganasteis'} en ${M.g.m} minutos.</span> <span>${E(why(M.g))}</span></p></div><div class="row">${B(`Al mapa ${M.n + 1}`, 'vsgo', '', 'hot')}${B('Simular lo que queda', 'finq')}</div></div><section class="g2"><div class="pan g"><h2>Qué les dices</h2>${X.k ? `${X.d ? `<div class="chat" style="height:auto"><p class="y">${E(X.d)}</p></div>` : ''}<table>${X.r.map(([i, n, t]) => { const p = PI.get(i); return `<tr><td>${rIc(p.r)}</td><td><b>${E(p.n)}</b></td><td class="${n > 0 ? 'ok' : n < 0 ? 'bad' : 'dim'}">${t}</td></tr>` }).join('')}</table><p class="s ${M.td > .15 ? 'ok' : M.td < -.15 ? 'bad' : 'dim'}">${M.td > .5 ? 'Salen enchufados.' : M.td > .15 ? 'La charla ha sentado bien.' : M.td < -.5 ? 'La charla ha caído fatal.' : M.td < -.15 ? 'No ha gustado mucho.' : 'La charla no cambia gran cosa.'}${X.rep ? ' <span>Ya habías usado ese tono en esta serie y pierde efecto.</span>' : ''}</p>` : `<div class="g" style="gap:7px">${Object.entries(W0).map(([k, [n, t]]) => `<button class="opt" data-a="vsd" data-x="${k}" style="background:var(--pan2)"><b>${E(n)}</b><br><span class="s dim">«<span>${E(t)}</span>»</span></button>`).join('')}</div><form class="say" data-f="vs"><input id="say-vs" maxlength="200" autocomplete="off" placeholder="O díselo con tus palabras"><button class="btn hot">Enviar</button></form><p class="s dim">Cada uno reacciona según su carácter y cómo va la serie. También puedes no decir nada.</p>`}</div>
<div class="g"><div class="pan g"><h2>Qué cambias</h2>${cpPk()}${planP({ min: 1 })}${M.es?.k > .3 && M.es.pl === G.plan ? '<p class="s bad">Os esperan con este plan: es el que más usáis.</p>' : ''}<h3>Jugar para</h3><div class="seg"><button class="btn sm ${X.f == null ? 'on' : ''}" data-a="vsf" data-x="">Nadie en concreto</button>${M.A.map((p, r) => `<button class="btn sm ${X.f === r ? 'on' : ''}" data-a="vsf" data-x="${r}">${E(p.n)}</button>`).join('')}</div><p class="s dim">Tendrá más recursos y remates, pero el rival irá más a por él.</p></div><div class="pan g"><h2>Cambio de jugador</h2>${K.length ? K.map(([r, L]) => `<div class="row">${rIc(r)}<b>${E(M.A[r].n)}</b><span class="dim">→</span>${L.map(p => { const N = M.A.map((q, i) => i === r ? p : q), no = ext(N); return `<button class="btn sm" data-a="vss" data-x="${r}:${p.i}" ${no ? 'disabled title="No puede jugar: pasaríais de dos extranjeros"' : ''}>${E(p.n)} ${ovc(O(p))}</button>` }).join('')}</div>`).join('') : '<p class="dim s">No tienes suplentes en ninguna posición.</p>'}${M.cmb?.length ? `<p class="s ok">${M.cmb.map(E).join('. ')}.</p>` : ''}</div></div></section>`
}
// ---------- Rivales que te estudian ----------
const estAdd = (D, pl) => { G.est = G.est || []; G.est.push([G.wk, pl, D || null]); if (G.est.length > 14) G.est.shift() };
function estD(op, m) {
  const L = (G.est || []).filter(e => G.wk - e[0] < 14); if (L.length < 4) return { k: 0, pl: null, ch: [] }; const c = {}, n = {}; for (const [, p, D] of L) { c[p] = (c[p] || 0) + 1; D?.forEach(x => n[x] = (n[x] || 0) + 1) } const [pl, pn] = Object.entries(c).sort((a, b) => b[1] - a[1])[0], N = L.filter(e => e[2]).length || 1, ch = Object.entries(n).filter(x => x[1] > 1 && x[1] / N >= .34).sort((a, b) => b[1] - a[1]).slice(0, 4).map(x => +x[0]);
  const rep = clamp((pn / L.length - .45) * 1.1, 0, .6) + Math.min(.4, ch.length * .11); return { k: r2(clamp(rep * (.45 + foeQ(op) * .75) * (m && isKO(m) ? 1.15 : .7), 0, 1)), pl, ch }
}
const estH = () => { const M = MS, X = M.es; if (!X || X.k < .25) return ''; return `<div class="pan g btb" style="gap:7px"><h2>${X.k > .55 ? 'Os han estudiado a fondo' : 'Os han estudiado'}</h2><p class="s">Últimamente jugáis casi siempre a <b>${STY[X.pl][0].toLowerCase()}</b> y lo saben.${X.ch.length ? ' Es fácil que baneen esto:' : ''}</p>${X.ch.length ? `<div class="row">${X.ch.map(c => `<span style="width:42px" title="${CH[c].n}">${face(c)}</span>`).join('')}</div>` : ''}<p class="s ${G.plan === X.pl ? 'bad' : 'ok'}">${G.plan === X.pl ? 'Con el mismo plan saldréis con algo de desventaja. Otro plan les pillaría por sorpresa.' : 'No se esperan este plan: empezáis con algo de ventaja.'}</p></div>` };
const estK = (M, D) => { const X = M.es; if (!X || X.k < .25) return 0; return (G.plan === X.pl ? -.9 : .45) * X.k - (D ? D.filter(c => X.ch.includes(c)).length * .12 * X.k : 0) };
// ---------- Narrador: usa la voz del ordenador ----------
const NAR = { v: null, l: '', at: 0 }, narOk = () => SET.nar && (vzOn() || 'speechSynthesis' in window);
function narV() { const l = TR.l; if (NAR.l === l && NAR.v) return NAR.v; const V2 = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith(l)); NAR.l = l; return NAR.v = V2.find(v => /natural|online/i.test(v.name)) || (l === 'es' && V2.find(v => /es[-_]es/i.test(v.lang))) || V2[0] || (l === 'ca' && speechSynthesis.getVoices().find(v => /^es/i.test(v.lang))) || null }
function narra(t, pr = 1) { if (!narOk() || !t || vzOn()) return; try { const S = speechSynthesis; if (S.speaking || S.pending) { if (pr < 2) return; S.cancel() } const u = new SpeechSynthesisUtterance(tr(t).replace(/[«»“”]/g, '').replace(/(\d)′/g, '$1')); const v = narV(); if (v) { u.voice = v; u.lang = v.lang } else u.lang = { es: 'es-ES', ca: 'ca-ES', en: 'en-GB' }[TR.l]; u.rate = [1, 1.08, 1.18, 1.35][SET.speed] || 1.1; u.pitch = pr > 1 ? 1.12 : 1; u.volume = SET.vol / 100 * SET.nv / 100; S.speak(u) } catch { } }
const callate = () => { vzStop(); try { speechSynthesis.cancel() } catch { } };
// ---------- Voz grabada, solo en español: frases sueltas que se encadenan con el nombre del equipo o del jugador ----------
const VZ = { on: [], fin: 0, pr: 0, n: 0, c: new Map() }, vzOn = () => TR.l === 'es' && SET.nvz && !VZ.no;
const vzLoad = () => VZ.p = VZ.p || Promise.all(['voz1.js', 'voz2.js'].map(u => new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; document.head.append(s) }))).then(() => { VZ.ok = 1 }, () => { VZ.no = 1 });
const vzE = (T, v) => (v ? 'v:' : 'e:') + T.n.toLowerCase(), vzJ = p => { const n = p.n.toLowerCase(), b = n.replace(/\d+$/, ''); return ['j:' + n, 'i:' + b, 'i:' + b.replace(/\d*(er|[xzyoi])$/, '')].find(k => window.VOZ?.[k]) };
function vzStop() { VZ.n++; VZ.fin = VZ.pr = 0; for (const q of VZ.on) try { q.stop() } catch { } VZ.on = [] }
function vzBuf(k) { let b = VZ.c.get(k); if (!b) { b = AU.c.decodeAudioData(Uint8Array.from(atob(VOZ[k]), c => c.charCodeAt(0)).buffer); if (VZ.c.size > 90) VZ.c.delete(VZ.c.keys().next().value); VZ.c.set(k, b) } return b }
// K: claves en orden (las que no están grabadas se saltan). pr: 2 o más corta lo que suene si es menos importante. at: retraso, para las escenas
async function voz(K, pr = 1, at = 0) {
  const c = AU.c; if (!SET.nar || !vzOn() || !c) return; if (!VZ.ok) { vzLoad(); if (!at) return; await VZ.p } K = K.filter(k => k && window.VOZ?.[k]); if (!K.length) return; const t0 = c.currentTime + at; if (!at) { if (c.currentTime < VZ.fin) { if (pr < 2 || pr < VZ.pr) return; vzStop() } VZ.pr = pr; VZ.fin = t0 + .8 }
  const n = VZ.n; let B; try { B = await Promise.all(K.map(vzBuf)) } catch { VZ.no = 1; return } if (n !== VZ.n) return; let t = Math.max(c.currentTime + .02, t0); const g = c.createGain(), vel = at ? 1 : [1, 1, 1.03, 1.1][SET.speed] || 1; g.gain.value = SET.nv / 100 * 1.7; g.connect(AU.m); for (const b of B) { const q = c.createBufferSource(); q.buffer = b; q.playbackRate.value = vel; q.connect(g); q.start(t); VZ.on.push(q); q.onended = () => { VZ.on = VZ.on.filter(z => z !== q) }; t += b.duration / vel } if (!at) VZ.fin = t; if (pr > 1) AU.baja(t - c.currentTime, .5)
}
const F2 = (...k) => 'f:' + pick(k);
// Lo que lleva visto el narrador de la partida: quién manda, rachas, primeras veces. Trata igual a los dos equipos
function narM() { const M = MS, g = M.g; if (M.nr?.g !== g) M.nr = { g, at: 0, ob: [], sp: {}, dr: [0, 0], lid: -1, sep: 0, low: [0, 0], ult: {}, tor: 0, tar: 0, nex: 0, rem: 0, dic: 0 }; return M.nr }
const narT = s => G.T[s ? MS.op : G.my], narJ = (s, r) => (s ? MS.B : MS.A)[r], narO = () => { const d = MS.g.pl.map(P => sum(P.map(p => p.g))); return d[0] - d[1] };
// Reacción a un suceso: frase, equipo o jugador que se nombra e importancia. Null: que lo cante sin más
function narR(e) {
  const M = MS, g = M.g, N = narM(), s = e.s, ab = e.rt ?? g.m, df = narO(), R = (k, x, pr = 2) => ({ k, ...x, pr }), T = narT(s), ot = N.ob.filter(o => ab - o.m < 1.3).at(-1), una = (k, m = 6) => (N.ult[k] ?? -99) < ab - m ? (N.ult[k] = ab, 1) : 0;
  N.low = [Math.min(N.low[0], df), Math.max(N.low[1], df)];
  if (e.ty === 'kill') {
    const n = e.kl.length, by = {}; let r = null, cae = null; for (const [k, v] of e.kl) { by[k] = (by[k] || 0) + 1; const q = N.sp[(1 - s) + ':' + v] || 0; if (q > 3) cae = v; N.sp[(1 - s) + ':' + v] = 0; N.sp[s + ':' + k] = (N.sp[s + ':' + k] || 0) + 1 } const K = +Object.keys(by).sort((a, b) => by[b] - by[a])[0], J = narJ(s, K), pri = g.k[0] + g.k[1] === n || !N.fb; N.ob.push({ m: ab, s, z: n > 1 ? 1 : 0 });
    if (pri && !N.fb) { N.fb = 1; return R('fb1', { p: J }) } if (by[K] > 4) return R('pen1', { p: J }, 4); if (by[K] > 3) return R('cua1', { p: J }, 3); if (by[K] > 2) return R('tri1', { p: J }, 3);
    if (n > 3) return g.m > 20 && rnd() < .5 ? R('lib1', { T }, 3) : null; if (cae != null) return R(rnd() < .5 ? 'cor1' : 'cor2', { p: narJ(1 - s, cae) }, 2);
    if (N.sp[s + ':' + K] > 4 && una('imp' + s + K, 5)) return R(rnd() < .5 ? 'imp1' : 'imp2', { p: J }); if (n > 2 && rnd() < .5) return R(rnd() < .5 ? 'pel1' : 'pel2', { T }); if (ot && ot.s !== s && ot.z && n > 1 && una('res', 3)) return R(rnd() < .5 ? 'res1' : 'res2', { T }); return null
  }
  if (e.rob) return null; const obj = ['baron', 'elder', 'drake', 'herald', 'tower', 'inhib'].includes(e.ty); if (!obj) return null; const rac = N.ob.filter(o => ab - o.m < 4 && o.ob).slice(-2); N.ob.push({ m: ab, s, z: 1, ob: 1 }); if (e.ty === 'drake') N.dr[s]++;
  if (e.ty === 'tower' && !N.tor) { N.tor = 1; return R('tor0', { T }, 1) } if (e.ty === 'drake' && N.dr[s] === 3 && !G.orig && !/Alma/.test(e.t)) return R('alm0', { T }, 2);
  if (e.ty === 'inhib' && una('bas' + s, 8)) return R('bas1', { T }, 2); if (rac.length > 1 && rac.every(o => o.s === s) && una('rac', 6) && e.ty !== 'baron' && e.ty !== 'elder') return R('rac1', { T }); if (ot && ot.s !== s && ot.z && e.ty !== 'baron' && e.ty !== 'elder' && una('res', 3)) return R(rnd() < .5 ? 'res1' : 'res2', { T }); return null
}
// En los ratos tranquilos cuenta cómo va la partida
function narMin() {
  if (!narOk() || !MS?.g || MS.v !== 'live') return; const g = MS.g, N = narM(), m = g.m, df = narO(), a = Math.abs(df), s = df > 0 ? 0 : 1, T = narT(s), una = (k, d) => (N.ult[k] ?? -99) < m - d ? (N.ult[k] = m, 1) : 0; if (m < 4 || g.end) return; const dec = (k, x = {}, pr = 1) => { N.dic = m; narDi({ k, ...x, pr }) };
  const lid = a > 900 ? s : N.lid; if (lid !== N.lid) { const pr = N.lid; N.lid = lid; if (m > 6) return dec(pr < 0 ? 'del1' : 'lid1', { T }, 2) } if (g.dr?.some(d => d > 3) || a > 9000) { if (a > 9000 && !N.gr) { N.gr = 1; return dec('ven1', { T }, 2) } }
  if (m > 34 && !N.tar) { N.tar = 1; return dec('tar1', {}, 2) } if (m - N.dic < 3) return; const u = N.ob.at(-1), q = !u || m - u.m > 2.4;
  if (a > 5000 && una('ven', 9)) return dec('ven2', { T }); if (a < 700 && m > 10 && una('igu', 9)) return dec(rnd() < .5 ? 'igu1' : 'igu2'); if (q && a < 5000 && una('cal', 7)) return dec(rnd() < .5 ? 'cal1' : 'cal2')
}
// Dice una reacción con la voz grabada o con la del ordenador
function narDi(r) { const x4 = SET.speed === 3; if (vzOn()) return voz(['f:' + r.k, !x4 && (r.p ? vzJ(r.p) : r.T && vzE(r.T))], r.pr); const f = NRR[r.k]; narra(f.replace('{x}', r.p?.n || r.T?.n || ''), r.pr) }
const NRR = { fb1: '¡Primera sangre! {x}.', tri1: '¡Triple baja! {x}.', cua1: '¡Cuatro bajas para {x}!', pen1: '¡Las cinco para {x}! ¡Increíble!', imp1: '¡{x} está imparable!', imp2: '¡No hay quien pare a {x}!', cor1: '¡Cae el más peligroso! {x}.', cor2: '¡Le cortan la racha a {x}!', pel1: '¡La pelea es de {x}!', pel2: '¡Pelea ganada por {x}!', del1: '{x} toma la delantera.', ven1: '¡La ventaja de {x} ya es enorme!', ven2: '{x} tiene la partida muy controlada.', igu1: 'Nadie se separa. ¡Igualdad máxima!', igu2: 'Partida muy pareja.', cal1: 'Calma tensa en el mapa.', cal2: 'Se respetan mucho. Nadie arriesga.', rac1: '¡Otra más! {x} está en racha.', alm0: '¡{x}, a un dragón del alma!', tar1: '¡A estas alturas, un error lo decide todo!', bas1: '¡{x} tiene la base abierta!', lib1: '¡Mapa libre para {x}!', res1: '¡Responde {x}!', res2: '¡{x} contesta al momento!', lid1: '¡Cambio de líder! Ahora manda {x}.', tor0: 'Primera torre de la partida para {x}.' };
function vzEv(e) {
  const M = MS, T = narT(e.s), L = e.s ? M.B : M.A, o = G.orig, x4 = SET.speed === 3, nm = p => x4 ? 0 : vzJ(p), eq = x4 ? 0 : vzE(T), df = narO(), N = narM();
  if (e.rob) return voz([F2('rob1', 'rob2'), vzJ(L[1])], 3);
  if (e.ty === 'nexus') return voz([F2('nex1'), !finOn() && vzE(T, 1)], 4);
  if (e.ty === 'ntow') { if (!N.nex) { N.nex = 1; voz(['f:nex0', eq], 3) } return }
  const r = narR(e); if (!N.rem && e.m > 15 && (N.low[0] < -4500 && df > 400 || N.low[1] > 4500 && df < -400)) { N.rem = 1; return voz([F2('rem1', 'rem2', 'rem2'), vzE(narT(df > 0 ? 0 : 1))], 3) } if (r) return narDi(r);
  if (e.ty === 'kill') { const n = e.kl.length, K = e.kl.at(-1)?.[0]; if (n > 3) return voz([F2('ace1', 'ace2')], 3); if (n > 2) return voz([F2('big1', 'big2', 'big3')], 2); if (n > 1) return voz(e.kl.every(k => k[0] === K) ? [F2('kill3', 'kill7'), nm(L[K])] : [F2('kill3', 'big1')]); return voz([F2('kill1', 'kill2', 'kill4', 'kill5', 'kill6'), K != null && nm(L[K])]) }
  if (e.ty === 'baron') return voz([o ? 'f:obj1' : F2('bar1', 'bar2'), eq, rnd() < .5 && 'f:emp1'], 3); if (e.ty === 'elder') return voz([o ? 'f:obj1' : F2('eld1', 'eld2'), eq], 3);
  if (e.ty === 'drake') return /Alma/.test(e.t) && !o ? voz(['f:alm1', eq], 2) : voz([o ? 'f:obj2' : F2('dra1', 'dra2'), eq]); if (e.ty === 'herald') return voz([o ? 'f:obj2' : F2('her1', 'her2'), eq]); if (e.ty === 'inhib') return voz(['f:inh1', eq], 2); if (e.ty === 'tower' && rnd() < .6) return voz([F2('tow1', 'tow2'), eq])
}
const vzIni = M => { if (SET.nar && vzOn()) vzLoad().then?.(() => { if (MS === M && M.v === 'live' && !M.g.m) voz([M.m.bo > 1 && M.s[0] === M.s[1] && M.s[0] === (M.m.bo - 1) / 2 ? 'f:ini2' : 'f:ini1', isFin(M.m) && 'f:ulo1'], 2) }) };
// Dentro de la escena final: canta al ganador, sea quien sea, y cierra la serie
const vzFin = (w, L, fin, d2) => { if (!vzOn()) return; vzStop(); const T = G.T[w ? G.my : MS?.op ?? G.my]; voz([vzE(T, 1), 'f:vic'].filter(k => window.VOZ?.[k]).slice(0, 1), 4, d2 ? 3.2 : w ? 5.6 : 5); voz(L ? [fin ? 'f:cam' : 'f:ser', 'f:enh1'] : ['f:gra1'], 4, d2 ? 5.8 : w ? 11.7 : 8.4) };
const NRX = { baron: ['¡Se lo llevan! {b} para {t}.', '{b} para {t}. Esto puede cambiar la partida.'], drake: ['Dragón para {t}.', '{t} se queda con el dragón.'], elder: ['¡{a} para {t}! Con esto pueden acabar la partida.', '¡Se lleva {t} el {a}! Peligro máximo.'], robo: ['¡Lo ha robado! ¡{j} se lo lleva!', '¡No me lo creo! ¡Robo de {j}!'], alma: ['¡Alma de dragón para {t}! Ahora mandan ellos.'], tower: ['Cae una torre. Aprieta {t}.', 'Otra torre para {t}.'], herald: ['El Heraldo es de {t}.'], nexus: ['¡Se acabó! ¡Victoria de {t}!', '¡Cae el Nexo! Gana {t}.'], big: ['¡Qué pelea! ', '¡Atención! ', '¡Madre mía! '], ace: ['¡No queda nadie en pie! ', '¡Los han borrado del mapa! '] };
function narE(e) { if (!narOk()) return; if (vzOn()) return vzEv(e); { const r = narR(e); if (r) return narDi(r) } const T = G.T[e.s ? MS.op : G.my], f = k => pick(NRX[k]).replace('{t}', T.n).replace('{b}', NM().b).replace('{a}', NM().a); if (e.rob && e.ty !== 'drake') return narra(f('robo').replace('{j}', (e.s ? MS.B : MS.A)[1].n), 3); if (e.ty === 'kill') { const n = e.kl.length; return narra(n > 3 ? pick(NRX.ace) + e.t.replace(/^¡?Ace!? ?/, '') : n > 2 ? pick(NRX.big) + e.t : e.t, n > 2 ? 2 : 1) } if (e.ty === 'drake') return narra(/Alma/.test(e.t) ? f('alma') : G.orig ? '' : f('drake'), /Alma/.test(e.t) ? 2 : 1); if (e.ty === 'herald' && G.orig) return; if (e.ty === 'tower' && rnd() < .5) return; if (NRX[e.ty]) narra(f(e.ty), e.ty === 'baron' || e.ty === 'elder' || e.ty === 'nexus' ? 3 : 1) }
const AX8 = {
  repo: repOpen, repq: repQuit, repi(x) { if (x === '+' || x === '-') { RPX.all = 0; return repIr(RPX.i + (x === '+' ? 1 : -1)) } RPX.all = 0; repIr(+x) }, repp() { const P = RPX; if (P.fin) return repIr(P.i); P.on ^= 1; repUp() }, repa() { RPX.all = 1; repIr(0) },
  vst() { MS.v = 'vst'; MS.vt = { f: gpI().j }; MS.td = 0; render() }, vsd(k) { vstDi(k); render(1) }, vsf(r) { MS.vt.f = r === '' ? null : +r; render(1) }, vss(x) { const M = MS, [r, i] = x.split(':').map(Number), p = PI.get(i), o = M.A[r]; M.A = M.A.map((q, j) => j === r ? p : q); (M.cmb = M.cmb || []).push(`${p.n} entra por ${o.n}`); o.m = clamp(o.m - 3, 5, 100); p.m = clamp(p.m + 4, 5, 100); AU.play('ok'); render(1) }, vsgo() { const M = MS; M.foc = M.vt.f; M.cmb = null; M.n++; toDraft() },
  narr() { SET.nar = SET.nar ? 0 : 1; saveSet(); if (!SET.nar) callate(); const b = $('[data-a=narr]'); if (b) b.textContent = SET.nar ? 'Narrador: sí' : 'Narrador: no'; if (SET.nar) { if (vzOn()) vzLoad().then(() => voz(['f:act'], 3)); else narra('Narrador activado.', 3) } }
};
if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', () => { NAR.v = null });
