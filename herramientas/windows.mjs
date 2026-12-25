// Crea build/Rift Manager (programa de Windows) a partir de build/app
import fs from 'fs'; import crypto from 'crypto'; import * as R from 'resedit'; import extract from 'extract-zip';
const V = JSON.parse(fs.readFileSync('package.json')).config.electron, name = `electron-v${V}-win32-x64.zip`, base = `https://github.com/electron/electron/releases/download/v${V}/`, zip = 'build/' + name, out = 'build/Rift Manager';
const get = async u => { const r = await fetch(u); if (!r.ok) throw new Error(`${r.status} al descargar ${u}`); return Buffer.from(await r.arrayBuffer()) };
if (!fs.existsSync(zip)) { console.log('Descargando Electron', V); fs.writeFileSync(zip, await get(base + name)) }
const sum = (await get(base + 'SHASUMS256.txt')).toString().split('\n').find(l => l.endsWith(name))?.split(' ')[0]; if (crypto.createHash('sha256').update(fs.readFileSync(zip)).digest('hex') !== sum) { fs.rmSync(zip); throw new Error('La descarga de Electron no coincide. Vuelve a intentarlo.') }
fs.rmSync(out, { recursive: true, force: true }); await extract(zip, { dir: process.cwd() + '/' + out }); fs.rmSync(out + '/resources/default_app.asar', { force: true }); fs.cpSync('build/app', out + '/resources/app', { recursive: true });
for (const f of fs.readdirSync(out + '/locales')) if (!['es.pak', 'en-US.pak'].includes(f)) fs.rmSync(`${out}/locales/${f}`);
const exe = R.NtExecutable.from(fs.readFileSync(out + '/electron.exe'), { ignoreCert: true }), res = R.NtExecutableResource.from(exe), ico = R.Data.IconFile.from(fs.readFileSync('escritorio/icon.ico'));
for (const g of R.Resource.IconGroupEntry.fromEntries(res.entries)) R.Resource.IconGroupEntry.replaceIconsForResource(res.entries, g.id, g.lang, ico.icons.map(i => i.data));
const v = R.Resource.VersionInfo.fromEntries(res.entries)[0]; for (const l of v.getAllLanguagesForStringValues()) v.setStringValues(l, { ProductName: 'Rift Manager', FileDescription: 'Rift Manager', OriginalFilename: 'Rift Manager.exe', InternalName: 'Rift Manager' }); v.outputToResourceEntries(res.entries); res.outputResource(exe);
fs.writeFileSync(out + '/Rift Manager.exe', Buffer.from(exe.generate())); fs.rmSync(out + '/electron.exe'); fs.copyFileSync('escritorio/LEEME.txt', out + '/LEEME.txt'); console.log('Listo:', out);
