// Ayuda al pasar el ratón y copias de seguridad de cada temporada
// ---------- Copias ----------
let bkD = null; const bkO = () => bkD = bkD || new Promise((ok, no) => { const q = indexedDB.open('riftmgr-bk', 1); q.onupgradeneeded = () => q.result.createObjectStore('bk'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error) }).catch(() => (bkD = null));
const bkR = (m, f) => bkO().then(d => d && new Promise(ok => { const q = f(d.transaction('bk', m).objectStore('bk')); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null) })).catch(() => null);
const bkL = async n => { const K = await bkR('readonly', s => s.getAllKeys()) || [], o = []; for (const k of K.filter(k => k.startsWith(n + ':'))) { const v = await bkR('readonly', s => s.get(k)); if (v) o.push({ k, ...v }) } return o.sort((a, b) => b.at - a.at) };
async function bkPut() { // al empezar cada temporada; se guardan las tres últimas de cada partida
  if (!G || !slot) return; const n = slot, T = G.T[G.my], y = G.year, o = { at: Date.now(), y, n: T.n, m: G.mgr.name, l: LI[T.l].n, tt: G.mgr.tit.length, c: { c1: T.c1, c2: T.c2, t: T.t, i: T.i, n: T.n, cr: T.cr || null }, z: await zip(dump()) }; await bkR('readwrite', s => s.put(o, `${n}:${y}`)); for (const b of (await bkL(n)).slice(3)) await bkR('readwrite', s => s.delete(b.k))
}
async function bkDlg(n) {
  const L = await bkL(n), f = b => new Date(b.at).toLocaleDateString(LOCL(), { day: 'numeric', month: 'long', year: 'numeric' }); dlg(`<div class="g"><div class="row sp"><h2>Copias de la partida ${n}</h2>${B('Cerrar', 'close', '', 'sm')}</div><p class="dim s">Al empezar cada temporada se guarda una copia. Se conservan las tres últimas. Recuperar una sustituye la partida actual de ese hueco.</p>${L.map(b => `<div class="slot">${crest(b.c, 40)}<div class="f1"><h3>Inicio de ${b.y}</h3><p class="dim s">${E(b.n)}, ${E(b.l)}. ${b.tt} ${b.tt === 1 ? 'título' : 'títulos'}. <span data-nt>${f(b)}</span></p></div>${B('Volver aquí', 'bkgo', b.k, 'sm hot')}</div>`).join('') || '<p>Todavía no hay copias. La primera se hace al empezar la próxima temporada.</p>'}</div>`)
}
const LOCL = () => ({ ca: 'ca-ES', en: 'en-GB' })[SET.lang] || 'es-ES';
const AX10 = {
  bk(n) { bkDlg(+n || slot) },
  async bkgo(k, el) { if (!two(el, '¿Volver a esta copia?')) return; const b = await bkR('readonly', s => s.get(k)); if (!b) return toast('Esa copia no se puede leer.', 1); try { const s = await unzip(b.z); shut(); restore(s); slot = +k.split(':')[0]; sub = {}; MS = null; V = 'home'; save(1); render(); toast(`Partida recuperada al inicio de ${b.y}.`) } catch (e) { console.error(e); toast('Esa copia no se puede leer.', 1) } }
};
// ---------- Ayuda ----------
// [nombres exactos, comienzos, qué es, cómo se mejora]
const AYU = [
  [['Sinergia'], [], 'Lo bien que juegan juntos los cinco titulares.', 'Sube con cada serie del mismo cinco y con entrenos de macro o teamfight. Baja al cambiarlo.'],
  [[], ['Moral'], 'El ánimo del jugador. Con la moral alta rinde y mejora más.', 'Ganar, jugar, hablar con él, las primas y el psicólogo la suben.'],
  [['Cómo está'], ['Cansancio'], 'Un jugador cansado rinde peor y se lesiona más.', 'Baja con intensidad suave, descanso, un preparador físico o dejándolo en el banquillo.'],
  [['Confianza de la directiva'], [], 'Lo contenta que está la directiva contigo. Si llega a cero siendo empleado, te despiden.', 'Sube al ganar, sobre todo eliminatorias y derbis, y al cumplir el objetivo.'],
  [['Aficionados', 'Fans'], [], 'Cuánta gente os sigue. De ellos salen patrocinios, tienda, taquilla y streaming.', 'Gana partidos y títulos, haz campañas, mejora el estudio de contenido y cuida las redes.'],
  [['Balance semanal', 'Cada semana'], [], 'Lo que entra menos lo que sale en una semana normal, sin contar premios ni fichajes.', 'Firma mejores patrocinios, sube la tienda o recorta sueldos y personal.'],
  [['General', 'Presupuesto general', 'Caja'], [], 'El dinero del club para fichajes, instalaciones y personal. Ocho semanas en negativo y el club cierra.', 'Patrocinios, premios, ventas de jugadores, taquilla, tienda y préstamos lo suben.'],
  [['Sueldos libres', 'Presupuesto de sueldos'], [], 'Lo que aún puedes gastar al año en sueldos sin pasarte del presupuesto.', 'Pasa dinero del general, vende o deja marchar a alguien. Cada año se revisa.'],
  [['Deuda', 'Préstamo'], [], 'Lo que debéis al banco. Cada semana pagas un 3 % y un 2 % reduce la deuda.', 'Devuélvelo de golpe en Finanzas cuando tengas caja.'],
  [['Sueldos al año', 'Sueldo al año'], [], 'Lo que se paga en un año completo. Se descuenta cada semana.', 'Se negocia en cada contrato: más años o una cláusula baja pueden rebajarlo.'],
  [['Tu parte del club'], [], 'El porcentaje del club que es tuyo. Marca tu parte de los beneficios y si los socios pueden echarte.', 'Solo cambia con compras de plaza o fusiones.'],
  [['Nivel', 'Hoy'], [], 'La media de sus seis atributos, de 30 a 99. Es lo que más pesa en un partido.', 'Sube entrenando y jugando contra rivales mejores, hasta su potencial.'],
  [['Potencial', 'Techo'], [], 'Hasta dónde puede llegar. Ves un margen, no un número exacto.', 'No se puede subir, pero un buen ojeador afina el margen.'],
  [[], ['Línea'], 'Lo fuerte que es en los primeros quince minutos.', 'Se entrena con el enfoque Línea. Los jóvenes mejoran más.'],
  [[], ['Mecánicas'], 'Reflejos y manos: duelos y jugadas individuales.', 'Se entrena con su enfoque. Es lo primero que baja con la edad.'],
  [[], ['Macro'], 'Saber cuándo rotar, ir al dragón o presionar un lateral.', 'Se entrena con el enfoque Macro. Mejora hasta edades más altas.'],
  [[], ['Teamfight'], 'Lo bien que juega las peleas de cinco.', 'Se entrena con el enfoque Teamfight.'],
  [[], ['Constancia'], 'Si es alta, tiene menos días malos.', 'Sube con los partidos y los años.'],
  [[], ['Mentalidad'], 'Cómo aguanta la presión en finales y mapas decisivos.', 'Sube con la experiencia y jugando partidos importantes.'],
  [['Valor'], [], 'Lo que pediría su club por él. Cuenta el nivel, la edad y los años de contrato.', 'Los jóvenes con contrato largo valen más. Un gran torneo lo dispara.'],
  [['Pide al año'], [], 'El sueldo con el que empezaría la negociación.', 'Baja si el club le atrae, si le ofreces minutos o más años.'],
  [['Contrato'], [], 'El último año de su contrato. Si acaba y no renuevas, se va gratis.', 'Renueva desde su ficha antes de la semana de promoción.'],
  [['Evolución'], [], 'Cómo ha ido cambiando su nivel en los últimos meses.', 'Depende del entrenamiento, la edad, el ánimo y los minutos.'],
  [['Carácter'], [], 'Cómo es el jugador. Cambia cómo le sientan tus charlas.', 'No se cambia: adapta el tono a cada uno.'],
  [['Le van'], [], 'Las clases de campeón con las que juega más cómodo.', 'Entrena campeones de esas clases y dale composiciones que los usen.'],
  [['Idiomas', 'Tus idiomas'], [], 'Si los titulares no comparten idioma, se comunican peor en partida.', 'Se aprende con los meses de convivencia y con clases.'],
  [[], ['Química del equipo'], 'Cómo se llevan entre ellos, pareja a pareja.', 'Sube jugando juntos, con un buen capitán y sin malos rollos.'],
  [['Capitán', 'Liderazgo'], [], 'El capitán sostiene la moral cuando perdéis. Cuanto más liderazgo, mejor lo hace.', 'Elige a alguien con liderazgo alto y años en el equipo.'],
  [['Shotcaller', 'Llamadas'], [], 'Quien da las órdenes en partida. Influye en tus decisiones y en dragones y Barones.', 'Elige al de mejores llamadas y que comparta idioma con el resto.'],
  [['Cartel'], [], 'Tu reputación como entrenador, de 0 a 100. Marca qué clubes te llaman.', 'Sube ganando a equipos mejores y con títulos.'],
  [['Entrenador principal'], [], 'Da fuerza al equipo y acelera la mejora de los jugadores.', 'Contrata uno de más nivel cuando tengas caja.'],
  [['Analista'], [], 'Da mejores consejos en el draft y enseña lo que elige el rival.', 'Mejóralo en Cuerpo técnico. También ayuda si los rivales te estudian.'],
  [['Psicólogo'], [], 'Sube la moral cada semana y frena las crisis.', 'Mejóralo en Cuerpo técnico.'],
  [['Preparador físico'], [], 'Reduce el cansancio y frena el bajón de los veteranos.', 'Mejóralo en Cuerpo técnico.'],
  [['Ojeador'], [], 'Afina el potencial que ves en jugadores de otros equipos.', 'Mejóralo en Cuerpo técnico.'],
  [['Centro de entrenamiento'], [], 'Los jugadores mejoran más rápido con cada nivel.', 'Se amplía en Instalaciones. Cuesta más mantenerlo.'],
  [['Estudio de contenido'], [], 'Trae aficionados nuevos cada semana.', 'Se amplía en Instalaciones.'],
  [['Tienda y merchandising', 'Merchandising'], [], 'Más ingresos por cada aficionado, también con la camiseta.', 'Se amplía en Instalaciones. Una camiseta que guste vende más.'],
  [['Cantera'], [], 'De aquí salen los juveniles de cada split.', 'Con más nivel llegan más y con mejor techo.'],
  [['Sala de eventos', 'Taquilla'], [], 'Ingresos por entradas cuando jugáis.', 'Crece con el nivel de la sala, los aficionados y los derbis.'],
  [['Intensidad'], [], 'Cuánto se aprieta en los entrenos. Más intensidad, más mejora y más cansancio.', 'Usa la intensa en semanas tranquilas y la suave antes de una final.'],
  [['Campeón de la semana'], [], 'El campeón que practica cada jugador. Sube su dominio.', 'Elige uno fuerte en el parche o que os falte para una sinergia.'],
  [[], ['Meta del parche'], 'Los campeones que van mejor ahora mismo. Cambia con cada parche.', 'Practica los de arriba antes de que cambie.'],
  [[], ['Plan de juego'], 'El estilo que tiene más posibilidades de salir en la partida.', 'Elígelo según tus titulares y la composición que hagas en el draft.'],
  [['Patrocinadores', 'Patrocinios', 'Contratos en vigor'], [], 'Pagan cada semana mientras dure el contrato. Algunos dan un bonus si ganas.', 'Con más aficionados y títulos ofrecen más.'],
  [['Relación'], [], 'Cómo os lleváis. Cambia lo que cuentan de ti y lo que preguntan.', 'Contesta con respeto y no rehúyas las entrevistas.'],
  [['V-D'], [], 'Series ganadas y perdidas. Ordenan la clasificación.', 'A igualdad de series manda la diferencia de mapas.'],
  [['Mapas'], [], 'Mapas ganados y perdidos. Deshacen los empates.', 'Ganar 2-0 en vez de 2-1 puede valer un puesto.'],
  [[], ['Interés en tu club'], 'Las ganas que tiene de venir.', 'Pesan el nivel de tu equipo, la liga, los minutos y el dinero.']
];
const AYX = new Map(AYU.flatMap((a, i) => a[0].map(k => [k, i])));
const ayF = t => { t = t.replace(/[:.]$/, '').trim(); if (!t || t.length > 46) return -1; const i = AYX.get(t); if (i !== undefined) return i; return AYU.findIndex(a => a[1].some(k => t === k || t.startsWith(k + ' ') && /^[\s\d:.,%A-Zde]/.test(t.slice(k.length + 1)) || t.startsWith(k + ':'))) };
const ayT = e => { let s = ''; for (const n of e.childNodes) if (n.nodeType === 3) { s += n._e != null && n.nodeValue === n._t ? n._e : n.nodeValue; if (s.trim()) break } return s.trim() };
function ayM(r) { for (const e of r.querySelectorAll('.dim,.s,th,td:first-child,h2,h3,span,label')) { if (e._ay !== undefined || e.closest('button,.chat,.msg,[data-nt]')) continue; const i = ayF(ayT(e)); e._ay = i; if (i >= 0) e.classList.add('ay') } }
let ayQ = 0, ayH = 0; const ayR = () => { cancelAnimationFrame(ayQ); ayQ = requestAnimationFrame(() => { if (SET.ayu === 0 || !G) return; for (const s of ['#top', '#main', '#sdw', '#dlg']) { const e = $(s); if (e && !(s === '#main' && MS && MS.v === 'live')) ayM(e) } }) };
{ const o = new MutationObserver(ayR); for (const s of ['#top', '#main', '#sdw', '#dlg']) { const e = $(s); if (e) o.observe(e, { childList: true }) } }
const ayC = () => { clearTimeout(ayH); $('#ayt')?.remove() };
document.addEventListener('mouseover', e => { const t = e.target.closest?.('.ay'); ayC(); if (!t || t._ay < 0 || SET.ayu === 0) return; ayH = setTimeout(() => { if (!t.isConnected) return; const a = AYU[t._ay], d = document.createElement('div'), z = SET.scale / 100 || 1; d.id = 'ayt'; d.setAttribute('role', 'tooltip'); d.innerHTML = `<b data-nt>${E((t.firstChild?.nodeValue || t.textContent).replace(/[:.]?\s*$/, ''))}</b>${a[2]}<span>${a[3]}</span>`; ($('#dlg').open ? $('#dlg') : document.body).append(d); const r = t.getBoundingClientRect(), w = d.offsetWidth, h = d.offsetHeight, y = r.bottom / z + 8; d.style.left = clamp(r.left / z, 8, innerWidth / z - w - 12) + 'px'; d.style.top = (y + h > innerHeight / z - 8 ? r.top / z - h - 8 : y) + 'px' }, 320) });
for (const k of ['scroll', 'mousedown', 'keydown']) addEventListener(k, ayC, true);
// Huecos libres con copias guardadas
const bkV = async () => { for (const e of document.querySelectorAll('.bkv')) if (!e.dataset.v) { e.dataset.v = 1; if ((await bkL(+e.dataset.n)).length) e.innerHTML = B('Copias', 'bk', e.dataset.n, 'sm') } };
{ const e = $('#tform'); if (e) new MutationObserver(bkV).observe(e, { childList: true }) }
