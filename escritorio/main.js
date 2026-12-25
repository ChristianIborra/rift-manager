const { app, BrowserWindow, ipcMain, shell, Menu, dialog } = require('electron'), fs = require('fs'), path = require('path');
let w; if (!app.requestSingleInstanceLock()) app.quit(); app.on('second-instance', () => { if (w) { w.restore(); w.focus() } });
const dir = () => path.join(app.getPath('documents'), 'Rift Manager', 'imagenes');
app.whenReady().then(() => {
  Menu.setApplicationMenu(null); try { fs.mkdirSync(dir(), { recursive: true }) } catch { }
  w = new BrowserWindow({ width: 1366, height: 800, minWidth: 1180, minHeight: 640, backgroundColor: '#0e2529', title: 'Rift Manager', icon: path.join(__dirname, 'icon.png'), webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  w.loadFile('index.html'); w.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' } }); w.webContents.on('will-navigate', e => e.preventDefault());
  if (process.env.RM_TEST) w.webContents.on('did-finish-load', () => setTimeout(async () => { console.log('RM', await w.webContents.executeJavaScript('JSON.stringify([!!window.rm, typeof newWorld, document.querySelector("h1").textContent, document.fonts.check("20px Saira")])')); app.quit() }, 1500));
});
app.on('window-all-closed', () => app.quit());
ipcMain.on('full', (_, b) => w.setFullScreen(!!b));
ipcMain.on('size', (_, s) => { w.setFullScreen(false); const m = /^(\d{3,4})x(\d{3,4})$/.exec(String(s)); if (m) { w.unmaximize(); w.setContentSize(+m[1], +m[2]); w.center() } else w.maximize() });
ipcMain.handle('images', () => { const o = [], go = (d, n) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory() && n < 3) go(p, n + 1); else if (/\.(png|jpe?g|webp)$/i.test(e.name) && o.length < 1500 && fs.statSync(p).size < 2e7) o.push({ name: e.name, data: fs.readFileSync(p) }) } }; try { go(dir(), 0) } catch { } return o });
