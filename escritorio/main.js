const { app, BrowserWindow, ipcMain, shell, Menu, net } = require('electron'), fs = require('fs'), path = require('path');
const REPO = 'ChristianIborra/rift-manager';
let w, act, aviso = ''; if (!app.requestSingleInstanceLock()) app.quit(); app.on('second-instance', () => { if (w) { w.restore(); w.focus() } });
const dir = () => path.join(app.getPath('documents'), 'Rift Manager', 'imagenes');
// Abre la última versión descargada; si no arranca, vuelve a la que trae el programa
const abrir = async () => {
  const a = act.actual(); let bien = false; try { await w.loadFile(path.join(a.dir, 'index.html')); bien = !a.bajada || await w.webContents.executeJavaScript("typeof newWorld === 'function' && !!document.querySelector('h1')") } catch { }
  if (!bien && a.bajada) { act.descartar(a.version); aviso = `La versión ${a.version} no arrancaba bien. He vuelto a la anterior.`; return abrir() } act.limpiar()
};
app.whenReady().then(() => {
  act = require('./actualizar.js')({ base: __dirname, datos: app.getPath('userData'), pedir: (u, o) => net.fetch(u, o), repo: REPO });
  Menu.setApplicationMenu(null); try { fs.mkdirSync(dir(), { recursive: true }) } catch { }
  w = new BrowserWindow({ width: 1366, height: 800, minWidth: 1180, minHeight: 640, backgroundColor: '#0e2529', title: 'Rift Manager', icon: path.join(__dirname, 'icon.png'), webPreferences: { autoplayPolicy: 'no-user-gesture-required', preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  w.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' } }); w.webContents.on('will-navigate', e => e.preventDefault());
  if (process.env.RM_TEST) w.webContents.on('did-finish-load', () => setTimeout(async () => { console.log('RM', await w.webContents.executeJavaScript('JSON.stringify([!!window.rm, typeof newWorld, document.querySelector("h1").textContent, document.fonts.check("20px Saira")])')); app.quit() }, 1500));
  abrir();
});
app.on('window-all-closed', () => app.quit());
ipcMain.on('full', (_, b) => w.setFullScreen(!!b));
ipcMain.on('size', (_, s) => { w.setFullScreen(false); const m = /^(\d{3,4})x(\d{3,4})$/.exec(String(s)); if (m) { w.unmaximize(); w.setContentSize(+m[1], +m[2]); w.center() } else w.maximize() });
ipcMain.handle('images', () => { const o = [], go = (d, n) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory() && n < 3) go(p, n + 1); else if (/\.(png|jpe?g|webp|svg)$/i.test(e.name) && o.length < 1500 && fs.statSync(p).size < 2e7) o.push({ name: e.name, data: fs.readFileSync(p), m: fs.statSync(p).mtimeMs }) } }; try { go(dir(), 0) } catch { } return o });
const seguro = f => async e => { try { return await f(e) } catch (x) { return { error: x.claro ? x.message : 'No se ha podido actualizar. Sigues con la versión que tenías.' } } };
ipcMain.handle('version', () => { const a = aviso; aviso = ''; return { version: act.actual().version, aviso: a } });
ipcMain.handle('buscar', seguro(() => act.buscar()));
ipcMain.handle('bajar', seguro(async e => ({ version: await act.bajar(n => { if (!e.sender.isDestroyed()) e.sender.send('progreso', n) }) })));
ipcMain.on('salir', () => app.quit());
ipcMain.on('carpeta', () => { try { fs.mkdirSync(dir(), { recursive: true }) } catch { } shell.openPath(dir()) });
ipcMain.on('reabrir', () => abrir());
ipcMain.on('descargas', () => shell.openExternal(`https://github.com/${REPO}/releases/latest`));
