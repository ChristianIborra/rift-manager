// Actualización del juego desde GitHub. Solo cambia los archivos de juego/; el programa de Windows no se toca.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), vm = require('vm'), montar = require('./montar.js');
// version.json dice con «programa» el más antiguo capaz de abrir el juego. Se queda en 1: así cualquier programa desde la 2.1.0 salta directo
// a la última versión. Lo nuevo que dependa del programa se usa con APP?.funcion, y si no está el juego sigue sin ello.
const PROGRAMA = 3;
const num = v => /^\d+\.\d+\.\d+$/.test(v) ? v.split('.').map(Number) : null;
const mayor = (a, b) => { a = num(a); b = num(b); if (!a) return false; if (!b) return true; for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false };
const leer = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')) } catch { return null } };
const fallo = m => Object.assign(new Error(m), { claro: 1 });

module.exports = ({ base, datos, pedir, repo, raw = 'https://raw.githubusercontent.com', api = 'https://api.github.com' }) => {
  const dir = path.join(datos, 'juego'), estado = path.join(dir, 'estado.json'), propia = leer(path.join(base, 'version.json'))?.version || '0.0.0';
  let ocupado = false;
  const bajada = () => { const v = leer(estado)?.version; return v && mayor(v, propia) && leer(path.join(dir, v, 'version.json'))?.version === v ? v : null };
  const actual = () => { const v = bajada(); return v ? { version: v, dir: path.join(dir, v), bajada: true } : { version: propia, dir: base, bajada: false } };
  const get = async (u, cab = {}) => {
    let r; try { r = await pedir(u, { headers: { 'User-Agent': 'Rift-Manager', ...cab }, cache: 'no-store', signal: AbortSignal.timeout(30000) }) } catch { throw fallo('No hay conexión con GitHub. Puedes seguir jugando con esta versión.') }
    if (r.status === 404) throw fallo('No encuentro el repositorio de actualizaciones. Puede que sea privado.');
    if (r.status === 403 || r.status === 429) throw fallo('GitHub pide esperar. Prueba otra vez dentro de una hora.');
    if (!r.ok) throw fallo(`GitHub ha respondido con un error (${r.status}). Prueba más tarde.`);
    const b = Buffer.from(await r.arrayBuffer()); if (b.length > 2e7) throw fallo('La descarga es demasiado grande.'); return b
  };
  const info = b => { let j; try { j = JSON.parse(b.toString('utf8')) } catch { } if (!num(j?.version)) throw fallo('El número de versión de GitHub no es válido.'); return { version: j.version, programa: +j.programa || 1, novedades: (Array.isArray(j.novedades) ? j.novedades : []).slice(0, 12).map(x => String(x).slice(0, 200)) } };
  const buscar = async () => { const j = info(await get(`${raw}/${repo}/main/juego/version.json`)), a = actual().version; return { ...j, actual: a, hay: mayor(j.version, a) && leer(estado)?.mala !== j.version, zip: j.programa > PROGRAMA } };

  const bajar = async (avisa = () => { }) => {
    if (ocupado) throw fallo('Ya se está actualizando.'); ocupado = true; const tmp = path.join(dir, 'descarga');
    try {
      // Todo se baja de un mismo cambio de GitHub para no mezclar versiones
      const sha = (await get(`${api}/repos/${repo}/commits/main`, { Accept: 'application/vnd.github.sha' })).toString().trim(); if (!/^[0-9a-f]{40}$/.test(sha)) throw fallo('GitHub no ha dado una respuesta válida.');
      const arbol = JSON.parse((await get(`${api}/repos/${repo}/git/trees/${sha}:juego`)).toString()).tree.filter(f => f.type === 'blob' && /^[\w-]+\.(js|html|css|json)$/.test(f.path)); if (!arbol.length || arbol.length > 100) throw fallo('Faltan archivos en GitHub.');
      fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true }); let n = 0;
      for (const f of arbol) {
        const b = await get(`${raw}/${repo}/${sha}/juego/${f.path}`), h = crypto.createHash('sha1').update(`blob ${b.length}\0`).update(b).digest('hex'); if (h !== f.sha) throw fallo('La descarga no ha llegado completa. Vuelve a intentarlo.');
        if (f.path.endsWith('.js')) try { new vm.Script(b.toString('utf8'), { filename: f.path }) } catch { throw fallo(`La versión nueva tiene un error en ${f.path}. Sigues con la que tenías.`) }
        fs.writeFileSync(path.join(tmp, f.path), b); avisa(Math.round(++n / arbol.length * 100))
      }
      const j = info(fs.readFileSync(path.join(tmp, 'version.json'))); if (!mayor(j.version, actual().version)) throw fallo('Ya tienes la última versión.'); if (j.programa > PROGRAMA) throw fallo('Esta versión necesita un programa nuevo. Descárgalo desde GitHub.');
      const ix = path.join(tmp, 'index.html'), html = fs.readFileSync(ix, 'utf8'); for (const [, s] of html.matchAll(/<script[^>]+src="([^"]+)"/g)) if (!fs.existsSync(path.join(tmp, s))) throw fallo(`Falta ${s} en GitHub. Sigues con la versión que tenías.`);
      fs.writeFileSync(ix, montar(html)); fs.cpSync(path.join(base, 'fonts'), path.join(tmp, 'fonts'), { recursive: true });
      const fin = path.join(dir, j.version); fs.rmSync(fin, { recursive: true, force: true }); fs.renameSync(tmp, fin);
      fs.writeFileSync(estado + '.tmp', JSON.stringify({ version: j.version, previa: bajada() || undefined })); fs.renameSync(estado + '.tmp', estado); return j.version
    } finally { ocupado = false; fs.rmSync(tmp, { recursive: true, force: true }) }
  };
  const descartar = v => { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(estado, JSON.stringify({ version: leer(estado)?.previa, mala: v })); fs.rmSync(path.join(dir, v), { recursive: true, force: true }) };
  const limpiar = () => { try { const v = bajada(); for (const e of fs.readdirSync(dir, { withFileTypes: true })) if (e.isDirectory() && e.name !== v) fs.rmSync(path.join(dir, e.name), { recursive: true, force: true }) } catch { } };
  return { actual, buscar, bajar, descartar, limpiar }
};
