// Junta juego/ y escritorio/ en build/app, con las fuentes incluidas y sin conexión a internet
import fs from 'fs'; import { createRequire } from 'module';
fs.rmSync('build/app', { recursive: true, force: true }); fs.mkdirSync('build/app', { recursive: true });
fs.cpSync('juego', 'build/app', { recursive: true });
for (const f of ['main.js', 'preload.js', 'actualizar.js', 'montar.js', 'LEEME-sonidos.txt', 'package.json', 'icon.png', 'fonts']) fs.cpSync('escritorio/' + f, 'build/app/' + f, { recursive: true });
const V = JSON.parse(fs.readFileSync('juego/version.json')).version, pj = JSON.parse(fs.readFileSync('build/app/package.json')); pj.version = V; fs.writeFileSync('build/app/package.json', JSON.stringify(pj));
const montar = createRequire(import.meta.url)('../escritorio/montar.js');
fs.writeFileSync('build/app/index.html', montar(fs.readFileSync('juego/index.html', 'utf8')));
console.log('Listo: build/app');
