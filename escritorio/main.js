const { app, BrowserWindow, ipcMain, shell, Menu, net } = require('electron'), fs = require('fs'), path = require('path');
const REPO = 'ChristianIborra/rift-manager';
let w, act, aviso = ''; if (!app.requestSingleInstanceLock()) app.quit(); app.on('second-instance', () => { if (w) { w.restore(); w.focus() } });
// Las imágenes viven junto al .exe. Si ahí no se puede escribir, en Documentos
const VIEJA = () => path.join(app.getPath('documents'), 'Rift Manager', 'imagenes'), JUNTO = () => path.join(path.dirname(app.getPath('exe')), 'imagenes'), IMGX = /\.(png|jpe?g|webp|svg)$/i;
let DIR = ''; const dir = () => { if (DIR) return DIR; for (const d of [JUNTO(), VIEJA()]) try { fs.mkdirSync(d, { recursive: true }); const t = path.join(d, '.prueba'); fs.writeFileSync(t, ''); fs.rmSync(t); return DIR = d } catch { } return DIR = VIEJA() };
// Al estrenar carpeta copia (sin borrar nada) lo que hubiera en la anterior o en Documentos
const traer = () => {
  const nota = path.join(app.getPath('userData'), 'imagenes.json'), d = dir(); let antes = ''; try { antes = JSON.parse(fs.readFileSync(nota, 'utf8')).dir } catch { } if (antes === d) return;
  const copia = (de, a, n, re = IMGX) => { for (const e of fs.readdirSync(de, { withFileTypes: true })) { const p = path.join(de, e.name), q = path.join(a, e.name); if (e.isDirectory()) { if (n < 3) copia(p, q, n + 1, re) } else if (re.test(e.name) && !fs.existsSync(q)) try { fs.mkdirSync(a, { recursive: true }); fs.copyFileSync(p, q); const s = fs.statSync(p); fs.utimesSync(q, s.atime, s.mtime) } catch { } } };
  for (const o of [antes, VIEJA()]) if (o && o !== d) { try { copia(o, d, 0) } catch { } try { copia(path.join(path.dirname(o), 'sonidos'), SON(), 3, SONX) } catch { } }
  try { fs.writeFileSync(nota, JSON.stringify({ dir: d })) } catch { }
};
// Sonidos propios: junto a las imágenes, con una nota que dice cómo llamarlos
const SON = () => path.join(path.dirname(dir()), 'sonidos'), SONX = /\.(mp3|ogg|wav|m4a|flac)$/i;
const notaSon = () => { try { fs.mkdirSync(SON(), { recursive: true }); fs.copyFileSync(path.join(__dirname, 'LEEME-sonidos.txt'), path.join(SON(), 'LEEME.txt')) } catch { } };
const NOMBRE = /^(campeon|equipo|liga|copa|jugador|rol|mapa|objetivo)-[^<>:"\/\\|?*\x00-\x1f]{1,120}$/, EXT = { png: '.png', jpeg: '.jpg', webp: '.webp' };
// Abre la última versión descargada; si no arranca, vuelve a la que trae el programa
const abrir = async () => {
  const a = act.actual(); let bien = false; try { await w.loadFile(path.join(a.dir, 'index.html')); bien = !a.bajada || await w.webContents.executeJavaScript("typeof newWorld === 'function' && !!document.querySelector('h1')") } catch { }
  if (!bien && a.bajada) { act.descartar(a.version); aviso = `La versión ${a.version} no arrancaba bien. He vuelto a la anterior.`; return abrir() } act.limpiar()
};
app.whenReady().then(() => {
  act = require('./actualizar.js')({ base: __dirname, datos: app.getPath('userData'), pedir: (u, o) => net.fetch(u, o), repo: REPO });
  Menu.setApplicationMenu(null); traer(); notaSon();
  w = new BrowserWindow({ width: 1366, height: 800, minWidth: 1180, minHeight: 640, backgroundColor: '#0e2529', title: 'Rift Manager', icon: path.join(__dirname, 'icon.png'), webPreferences: { autoplayPolicy: 'no-user-gesture-required', preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  w.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' } }); w.webContents.on('will-navigate', e => e.preventDefault());
  if (process.env.RM_TEST) w.webContents.on('did-finish-load', () => setTimeout(async () => { console.log('RM', await w.webContents.executeJavaScript('JSON.stringify([!!window.rm, typeof newWorld, document.querySelector("h1").textContent, document.fonts.check("20px Saira")])')); app.quit() }, 1500));
  abrir();
});
app.on('window-all-closed', () => app.quit());
ipcMain.on('full', (_, b) => w.setFullScreen(!!b));
ipcMain.on('size', (_, s) => { w.setFullScreen(false); const m = /^(\d{3,4})x(\d{3,4})$/.exec(String(s)); if (m) { w.unmaximize(); w.setContentSize(+m[1], +m[2]); w.center() } else w.maximize() });
ipcMain.handle('images', () => { const o = [], go = (d, n) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory() && n < 3) go(p, n + 1); else if (IMGX.test(e.name) && o.length < 3000 && fs.statSync(p).size < 2e7) o.push({ name: e.name, data: fs.readFileSync(p), m: fs.statSync(p).mtimeMs }) } }; try { go(dir(), 0) } catch { } return o });
ipcMain.handle('sonidos', () => { const o = []; try { for (const e of fs.readdirSync(SON(), { withFileTypes: true })) { const p = path.join(SON(), e.name); if (e.isFile() && SONX.test(e.name) && o.length < 60 && fs.statSync(p).size < 4e7) o.push({ name: e.name, data: fs.readFileSync(p) }) } } catch { } return o });
ipcMain.on('carpson', () => { notaSon(); shell.openPath(SON()) });
ipcMain.handle('donde', () => ({ dir: dir(), junto: dir() === JUNTO() }));
ipcMain.handle('guardar', (_, n, u) => { try { const m = /^data:image\/(png|webp|jpeg);base64,([A-Za-z0-9+/=]+)$/.exec(String(u)); n = String(n); if (!m || !NOMBRE.test(n) || u.length > 2e7) return null; const f = n + EXT[m[1]], p = path.join(dir(), f); fs.mkdirSync(dir(), { recursive: true }); fs.writeFileSync(p, Buffer.from(m[2], 'base64')); for (const x of Object.values(EXT)) if (n + x !== f) fs.rmSync(path.join(dir(), n + x), { force: true }); const s = fs.statSync(p); return { name: f, m: s.mtimeMs, n: s.size } } catch { return null } });
ipcMain.handle('quitar', async (_, n) => { n = String(n); if (NOMBRE.test(n)) for (const x of Object.values(EXT)) { const p = path.join(dir(), n + x); if (fs.existsSync(p)) try { await shell.trashItem(p) } catch { } } });
const seguro = f => async e => { try { return await f(e) } catch (x) { return { error: x.claro ? x.message : 'No se ha podido actualizar. Sigues con la versión que tenías.' } } };
ipcMain.handle('version', () => { const a = aviso; aviso = ''; return { version: act.actual().version, aviso: a } });
ipcMain.handle('buscar', seguro(() => act.buscar()));
ipcMain.handle('bajar', seguro(async e => ({ version: await act.bajar(n => { if (!e.sender.isDestroyed()) e.sender.send('progreso', n) }) })));
ipcMain.on('salir', () => app.quit());
ipcMain.on('carpeta', () => { try { fs.mkdirSync(dir(), { recursive: true }) } catch { } shell.openPath(dir()) });
ipcMain.on('reabrir', () => abrir());
ipcMain.on('descargas', () => shell.openExternal(`https://github.com/${REPO}/releases/latest`));
