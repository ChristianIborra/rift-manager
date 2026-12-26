// Idiomas de la interfaz. El juego piensa y guarda en español; esto traduce lo que se ve y entiende lo que escribes.
// textos.js trae [español, catalán, inglés] y solo se carga si hace falta. '{}' es un hueco.
const TRL = { es: 'Castellano', ca: 'Català', en: 'English' }, TR = { l: 'es', ok: 0, ex: null, lo: null, pt: null, c: new Map(), rv: null };
const trDef = () => { const l = (navigator.language || 'es').slice(0, 2); return l === 'ca' ? 'ca' : ['es', 'gl', 'eu'].includes(l) ? 'es' : 'en' };
const trEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), trH = /\{(\w*)\}/;
// Palabras españolas que quedan en un texto ya traducido: cuantas menos, mejor traducción
const TRL1 = /(?<![\p{L}’'])\p{Ll}+(?!\p{L})/gu, trSc = s => { let n = 0; for (const w of s.match(TRL1) || []) if (TR.bad.has(w)) n++; return n };
function trIdx() {
  const k = TR.l === 'ca' ? 1 : 2; TR.ex = new Map(); TR.lo = new Map(); TR.pt = []; TR.rv = new Map(); TR.c.clear();
  for (const e of TEXTOS) {
    let es = e[0], to = e[k]; if (to == null) continue; if (es.includes('{} {}') && es.split('{} {}').length === to.split('{} {}').length) es = es.replaceAll('{} {}', '{}'), to = to.replaceAll('{} {}', '{}');
    if (!trH.test(es)) { if (!TR.ex.has(es)) TR.ex.set(es, to); const lo = es.toLowerCase(); if (!TR.lo.has(lo)) TR.lo.set(lo, to); const r = trPl(to); if (!TR.rv.has(r)) TR.rv.set(r, es); continue }
    const P = es.split(/\{\w*\}/), let2 = P.join('').replace(/[^\p{L}]/gu, '').length, big = P.reduce((a, b) => b.length > a.length ? b : a, ''); const nm = [...es.matchAll(/\{(\w*)\}/g)].map((m, i) => m[1] || i); let i = 0; const tk = to.split(/(\{\w*\})/).map(s => { const m = s.match(/^\{(\w*)\}$/); return m ? { h: m[1] ? nm.indexOf(m[1]) : i++ } : s });
    TR.pt.push({ P, big, n: let2, re: null, es, tk });
  }
  const W = i => new Set(TEXTOS.flatMap(t => t[i].match(TRL1) || [])), B = W(k); TR.bad = W(0); B.forEach(w => TR.bad.delete(w)); (TR.l === 'ca' ? 'y los las con por hay muy' : 'el la los las de del en un una y que con por para se su tu al lo es más sin').split(' ').forEach(w => TR.bad.add(w)); TR.m = new Map();
  TR.pt.sort((a, b) => b.n - a.n || b.es.length - a.es.length);
}
const trPl = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w ]/g, '').replace(/\s+/g, ' ').trim();
// Cifras y dinero a la inglesa
const trOr = n => TR.l === 'ca' ? ['è', 'r', 'n', 'r', 't'][n] || 'è' : n % 100 > 3 && n % 100 < 21 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th';
const trNum = z => { const s = z.replace(/(\d+)\.º/g, (m, n) => n + trOr(+n)); return TR.l !== 'en' ? s : trEn(s) };
const trEn = s => s.replace(/(\d) a (\d)/g, '$1 to $2').replace(/(−|-)?(\d[\d.]*(?:,\d+)?)\s(M€|mil €|€)/g, (m, n, v, u) => `${n || ''}€${v.replace(/\./g, '\u0001').replace(',', '.').replace(/\u0001/g, ',')}${u === 'M€' ? 'M' : u === '€' ? '' : 'k'}`).replace(/\b\d{1,3}(?:\.\d{3})+\b/g, m => m.replace(/\./g, ',')).replace(/(\d),(\d{1,2})(?!\d)/g, (m, a, b, i, q) => /,\d{3}$/.test(q.slice(0, i + 1)) ? m : `${a}.${b}`).replace(/(\d) %/g, '$1%').replace(/«/g, '“').replace(/»/g, '”');
const TRQ = new Set(LEAGUES.flatMap(l => l.teams.map(t => t.split('|')[0])));
const trName = s => TRQ.has(s) || typeof used !== 'undefined' && used?.has?.(s.toLowerCase()) && !TR.ex.has(s) || !!G?.T?.some(t => t.n === s || t.t === s && s.length > 2);
function trTry(s, d) {
  if (TR.ex.has(s)) return TR.ex.get(s); const lo = TR.lo.get(s.toLowerCase()); if (lo != null) return s === s.toUpperCase() && s.length > 1 ? lo.toUpperCase() : s[0] === s[0].toLowerCase() ? lo[0].toLowerCase() + lo.slice(1) : lo[0].toUpperCase() + lo.slice(1);
  const pu = s.match(/^(.*[^.!?])([.!?])$/s); if (pu && TR.ex.has(pu[1])) return TR.ex.get(pu[1]) + pu[2];
  if (d > 9) return null;
  if (s.length < 140) { const W = s.split(' '); for (let i = 1; i < Math.min(4, W.length - 2); i++) { const r = W.slice(i).join(' '), z = r.replace(/[.!?]$/, ''), t = z.length > 14 && TR.ex.get(z); if (t && /^[a-záéíóú]/.test(z)) return W.slice(0, i).join(' ') + ' ' + t + r.slice(z.length) } }
  let y = d < 5 && s.includes(' y '), best = null, bs = trSc(s) + (d ? 0 : 1), tn = 0;
  for (const p of TR.pt) {
    if (y && p.n < 14) { y = 0; const i = s.lastIndexOf(' y '), A = trTry(s.slice(0, i), d + 2), B = A != null && trTry(s.slice(i + 3), d + 2); if (B != null && B !== false && !trSc(A + B)) return A + (TR.l === 'ca' ? ' i ' : ' and ') + B }
    if (!s.includes(p.big) || !s.startsWith(p.P[0]) || !s.endsWith(p.P.at(-1))) continue; if (p.n < 7 && (s.length > 48 || /[.!?…] |→/.test(s))) continue;
    p.re = p.re || new RegExp('^' + p.P.map(trEsc).join('(.*?)') + '$', 's'); const m = s.match(p.re); if (!m) continue;
    const H = m.slice(1).map(h => h && trS(h, d + 1)), r = p.tk.map(t => typeof t === 'string' ? t : H[t.h] ?? '').join(''), sc = trSc(r); if (!sc) return r; if (sc < bs) bs = sc, best = r; if (++tn > 5) break;
  }
  if (/[^.!?…:»"”]$/.test(s) && s.length > 16) { const r = TR.ex.get(s + '.') ?? trTry(s + '.', d + 1); if (r != null && r.endsWith('.') && trSc(r) < bs) return r.slice(0, -1) }
  return best;
}
function trS(s, d = 0) { let r = TR.m.get(s); if (r === undefined) { if (d > 7) return s; r = trS0(s, d); if (TR.m.size > 24000) TR.m.clear(); TR.m.set(s, r) } return r }
function trS0(s, d) { // frase, y si no, por partes
  const a = s.match(/^\s*/)[0], b = s.slice(a.length).match(/\s*$/)[0], q = s.slice(a.length, s.length - b.length).replace(/\s+/g, ' '); if (q.length < 4 && TR.ex.has(q)) return a + TR.ex.get(q) + b; if (!q || !/\p{L}{2}/u.test(q) || trName(q)) return s; { const m = q.match(/^(\d+′|\+\d+|[•→↑↓✓·]) (.+)$/s); if (m) return a + m[1] + ' ' + trS(m[2], d) + b; const n = q.match(/^(.+) \((\d+)\)$/s); if (n) return `${a}${trS(n[1], d)} (${n[2]})${b}` } if (d < 2 && q === q.toUpperCase() && /\p{Lu}{4}/u.test(q) && !TR.ex.has(q)) { const l = q[0] + q.slice(1).toLowerCase(), t = trS(l, d + 1); return t === l ? s : a + t.toUpperCase() + b } const r = trTry(q, d); let best = r, bs = r == null ? 1e9 : trSc(r); if (!bs) return a + r + b; const ok = x => { const c = trSc(x); if (c < bs) bs = c, best = x };
  for (const re of [/( → )/, /(?<=[.!?…»])(\s+)(?=\S)/, /(?<=:)(\s+)(?=\S)/, /(; )/, /(, | · |: | y )/]) { const P = q.split(re); if (P.length > 1 && re.source.startsWith('(?<=[')) { // frases seguidas que se tradujeron juntas
      const o = []; let hit = 0; for (let i = 0; i < P.length;) { let j = Math.min(P.length, i + 7), t = null; for (; j > i; j -= 2) { if (i === 0 && j === P.length && j > 1) continue; t = trTry(P.slice(i, j).join(''), d + 1); if (t != null) break } if (t != null) { hit = 1; o.push(t) } else { j = i + 1; const u = trS(P[i], d + 1); if (u !== P[i]) hit = 1; o.push(u) } if (j < P.length) o.push(P[j]); i = j + 1 }
      if (hit) ok(o.join('')); if (!bs) break; continue;
    }
    if (P.length > 1) { let hit = 0; const o = P.map((x, i) => i % 2 ? x === ' y ' ? TR.l === 'ca' ? ' i ' : ' and ' : x : (() => { const t = !re.source.startsWith('(, ') ? trS(x, d + 1) : /\p{L}{2}/u.test(x) && !trName(x) ? trTry(x, d + 1) : null; if (t != null && t !== x) hit = 1; return t ?? x })()); if (hit) ok(o.join('')); if (!bs) break } }
  { const w = q.replace(/[.!?]$/, ''), W = w.split(' '); for (let i = 1; i < Math.min(5, W.length - 1); i++) { const r = W.slice(i).join(' '); if (TR.ex.has(r)) ok(W.slice(0, i).join(' ') + ' ' + TR.ex.get(r) + q.slice(w.length)) } }
  const e = q.match(/^([(«"“,.;:\s]*)(.*?)([)»"”,.;:!?\s]*)$/s); if (e && (e[1] || e[3]) && e[2]) { const t = trName(e[2]) ? null : trTry(e[2], d + 1); if (t != null) ok(e[1] + t + e[3]) }
  return best == null ? s : a + best + b;
}
function tr(s) { if (TR.l === 'es' || !TR.ok || !s) return s; let r = TR.c.get(s); if (r === undefined) { r = trNum(trS(s)); if (TR.c.size > 24000) TR.c.clear(); TR.c.set(s, r) } return r }
// ---------- La página ----------
const TRA = ['title', 'placeholder', 'aria-label'];
function trNode(n) { const v = n.nodeValue; if (n._t === v || !v.trim()) return; const r = tr(v); n._e = v; if (r !== v) { n._t = r; n.nodeValue = r } else n._t = v }
function trEl(e) { for (const a of TRA) { const v = e.getAttribute?.(a); if (!v || e['_t' + a] === v) continue; const r = tr(v); e['_e' + a] = v; e['_t' + a] = r; if (r !== v) e.setAttribute(a, r) } }
function trAll(root) {
  if (root.nodeType === 3) return trSkip(root.parentElement) || root.parentNode?.tagName === 'TEXTAREA' || trNode(root); if (root.nodeType !== 1 || trSkip(root)) return; const W = document.createTreeWalker(root, 5, { acceptNode: n => n.nodeType === 1 ? /^(SCRIPT|STYLE)$/.test(n.tagName) || n.hasAttribute('data-nt') ? 2 : 1 : n.parentNode?.tagName === 'TEXTAREA' ? 2 : 1 }); let n = root; do { n.nodeType === 3 ? trNode(n) : trEl(n) } while (n = W.nextNode());
}
const trSkip = e => !!e?.closest?.('script,style,[data-nt]');
const TRO = new MutationObserver(L => { if (TR.l === 'es' || !TR.ok) return; for (const m of L) if (m.type === 'childList') m.addedNodes.forEach(trAll); else if (m.type === 'characterData') { if (m.target._t !== m.target.nodeValue) trAll(m.target) } else trEl(m.target) });
function trBack(root) { const W = document.createTreeWalker(root, 5); let n = root; do { if (n.nodeType === 3) { if (n._e != null && n.nodeValue === n._t) n.nodeValue = n._e; n._e = n._t = undefined } else for (const a of TRA) if (n['_e' + a] != null) { n.setAttribute(a, n['_e' + a]); n['_e' + a] = n['_t' + a] = undefined } } while (n = W.nextNode()) }
{ const P = CanvasRenderingContext2D.prototype; for (const k of ['fillText', 'strokeText', 'measureText']) { const f = P[k]; P[k] = function (s, ...r) { return f.call(this, TR.l === 'es' || !TR.ok ? s : tr(String(s)), ...r) } } }
function setLang(l) {
  TRO.disconnect(); if (TR.l !== 'es') trBack(document.body); TR.l = l; TR.ok = 0; document.documentElement.lang = l; if (l === 'es') return Promise.resolve();
  return new Promise(ok => { const fin = () => { trIdx(); TR.ok = 1; trAll(document.body); TRO.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: TRA }); ok() }; if (window.TEXTOS) return fin(); const s = document.createElement('script'); s.src = 'textos.js'; s.onload = fin; s.onerror = () => { TR.l = 'es'; ok() }; document.head.append(s) });
}
// ---------- Entender catalán e inglés: se pasa a las palabras españolas que ya conoce el juego ----------
const TRW = [
  [/\b(idiot|useless|stupid|trash|garbage|pathetic|dumb|clown|suck|you're awful|inutil|imbecil|brossa|ruc)\w*/g, 'inutil'], [/\b(i'?m sorry|sorry|my bad|my fault|my mistake|apologi[sz]e|ho sento|perdona|em sap greu|culpa meva|error meu)\b/g, 'lo siento'],
  [/\b(starter|starting (spot|five|line-?up)|you'?ll (start|play|be starting)|going to (start|play)|you'?re starting|you will (start|play)|more (minutes|playing time)|titular|jugaras|mes minuts|al cinc)\b/g, 'titular'], [/\b(thanks|thank you|cheers|gracies|merci)\b/g, 'gracias'],
  [/\b(i'?m leaving|we'?re leaving|i quit|forget it|walk(ing)? away|deal'?s off|me'?n vaig|ens en anem|ho deixem|s'ha acabat)\b/g, 'me voy'], [/\b(benched?|on the bench|substitute|banqueta|suplent)\b/g, 'banquillo'],
  [/\b(signings?|sign (someone|a player|players)|reinforcements?|new players?|fitxatges?|fitxar\w*|reforc\w*)\b/g, 'fichaje'], [/\b(title|championship|trophy|win (the league|it all|everything)|guanyar\w* (la lliga|el titol|els worlds|el mundial)|worlds|titol|campionat|guanyar la lliga|guanyar-ho tot)\b/g, 'titulo'],
  [/\b(salary|wages?|pay ?rise|raise|money|contract|renew(al)?|sou|sous|diners|contracte|renova\w*|augment)\b/g, 'sueldo'], [/\b(sell( you)?|transfer|leave the club|move on|for sale|vendre('t)?|traspas\w*|marxar|en venda)\b/g, 'vender'],
  [/\b(well done|good (job|work|game|match)|great (job|work|game|match|play)|amazing|awesome|brilliant|incredible|proud of you|you'?re (the best|key|great|a star)|played (really )?well|nice one|congrat\w*|legend|ben fet|felicit\w*|enhorabona|gran partit|bon partit|molt be|ets (el millor|clau|un crack)|has jugat (molt )?be|orgullos)\b/g, 'genial'],
  [/\b(bad|badly|worse|awful|disappoint\w*|wake up|step up|do better|not good enough|below (your|his) level|mistakes?|unacceptable|need more from (you|him)|improve|malament|pitjor|decepci\w*|espavila|errors?|et falta|inacceptable|millorar)\b/g, 'peor'],
  [/\b(come on|let'?s go|you can do (it|this)|i (trust|believe in) (you|him)|don'?t worry|cheer up|chin up|keep going|stay calm|i'?m with you|anims?|tranquil|confio en tu|som-hi|pots|cap problema)\b/g, 'confio animo'],
  [/\b(rest|days? off|break|vacation|holidays?|relax|sleep|descans\w*|di(a|es) lliures?|vacances|dorm)\b/g, 'descanso'], [/\b(train(ing)?|practi[sc]e|scrims?|work (harder|on)|entrena\w*|practica)\b/g, 'practica'],
  [/\b(how are you( doing)?|how'?s it going|are you (ok|okay|alright|happy)|how do you feel|what'?s wrong|how is he|com estas|com esta|com va|que tal|estas be|et passa)\b/g, 'como estas'], [/\b(strategy|game ?plan|draft|how do we play|estrategia|pla de joc|com juguem)\b/g, 'plan'],
  [/\b(haha\w*|lmao|lol|joke|kidding|acudit)\b/g, 'jaja'], [/^(hi|hello|hey|good (morning|evening|afternoon)|yo|bon dia|bona tarda|ei|bones)\b/g, 'hola'], [/\b(bye|goodbye|see you|see ya|later|adeu|fins (despres|aviat)|ens veiem)\b/g, 'adios'],
  [/\b(respect|humble|step by step|match by match|game by game|good (team|opponent|rival)|team effort|everyone'?s work|respect\w*|humil\w*|pas a pas|partit a partit|bon equip|feina de tots)\b/g, 'respeto'], [/\b(we'?re the best|crush|destroy|smash|easy|stomp|nobody can (beat|stop)|superior|you'?ll cry|som els millors|aixafar\w*|facil|destrossar\w*|plorareu)\b/g, 'somos los mejores'],
  [/\b(no comment|next question|rather not|won'?t talk|we'?ll see|sense comentaris|seguent pregunta|prefereixo no|ja veurem)\b/g, 'sin comentarios'], [/^(yes|yeah|yep|sure|ok|okay|deal|agreed|accept(ed)?|done|perfect|d'acord|fet|tracte|accepto|perfecte|es clar)\b/g, 'si'], [/^(no|nope|never|no way|impossible|mai|ni parlar-?ne|impossible)\b/g, 'no'], [/\b(too (low|little)|not enough|ridiculous|massa poc|es poc|insuficient)\b/g, 'es poco'],
  [/\b(\d+|one|two|three|four|un|dos|tres|quatre) ?-?(years?|seasons?|anys?|temporad\w+)\b/g, (m, n) => ({ one: 1, two: 2, three: 3, four: 4, un: 1, dos: 2, tres: 3, quatre: 4 }[n] || n) + ' anos'], [/\b(per ?cent|per cent|percent)\b/g, '%'], [/(\d)\s?(thousand|grand)\b/g, '$1 mil'], [/(\d)\s?(million|milions?|milio)\b/g, '$1 millon'], [/€\s?(\d[\d.,]*)\s?(k|m)?/g, (m, n, u) => `${n} ${u === 'm' ? 'millon' : u === 'k' ? 'mil' : ''}`], [/(\d)\s?m\b/g, '$1 millon'],
  [/\b(instal+ments?|in parts|a terminis|terminis)\b/g, 'a plazos'], [/\b(clause|release|clausula)\b/g, 'clausula'], [/\b(a|per) (week|setmana)\b/g, 'por semana'], [/\b(a|per) (year|season)\b|\bl'any\b/g, 'al ano'],
  [/\b(wolf|llop)\b/g, 'lobo'], [/\b(eagle|aliga)\b/g, 'aguila'], [/\b(dragon|drac)\b/g, 'dragon'], [/\b(lion|lleo)\b/g, 'leon'], [/\b(shield|escut)\b/g, 'escudo'], [/\b(circle|round|cercle)\b/g, 'circulo'], [/\b(crown)\b/g, 'corona'], [/\b(sword|espasa)\b/g, 'espada'], [/\b(lightning|bolt|llamp)\b/g, 'rayo'], [/\b(fire|flame|foc)\b/g, 'fuego'], [/\b(star|estel|estrella)\b/g, 'estrella'], [/\b(bear|os)\b/g, 'oso'], [/\b(snake|serp)\b/g, 'serpiente'], [/\b(skull|calavera)\b/g, 'calavera'], [/\b(owl|mussol)\b/g, 'buho'], [/\b(bull|toro)\b/g, 'toro'], [/\b(tiger|tigre)\b/g, 'tigre'], [/\b(fox|guineu)\b/g, 'zorro'], [/\b(mountain|muntanya)\b/g, 'montana'], [/\b(red|vermella?)\b/g, 'rojo'], [/\b(blue|blava?|blau)\b/g, 'azul'], [/\b(green|verda?)\b/g, 'verde'], [/\b(yellow|groga?|groc)\b/g, 'amarillo'], [/\b(black|negra?|negre)\b/g, 'negro'], [/\b(white|blanca?|blanc)\b/g, 'blanco'], [/\b(gold|golden|daurada?|daurat)\b/g, 'dorado'], [/\b(purple|violet|lila)\b/g, 'morado'], [/\b(pink|rosa)\b/g, 'rosa'], [/\b(orange|taronja)\b/g, 'naranja'], [/\b(aggressive|agressi\w+)\b/g, 'agresivo']
];
function aEs(t) { if (TR.l === 'es' || !TR.ok) return t; const r = TR.rv.get(trPl(t)); if (r) return r; let s = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’`]/g, "'"); if (TR.l === 'en') s = s.replace(/(\d),(?=\d{3}(?!\d))/g, '$1.'); for (const [a, b] of TRW) s = s.replace(a, b); return s }
