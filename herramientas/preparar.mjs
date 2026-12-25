// Junta juego/ y escritorio/ en build/app, con las fuentes incluidas y sin conexión a internet
import fs from 'fs';
fs.rmSync('build/app', { recursive: true, force: true }); fs.mkdirSync('build/app', { recursive: true });
fs.cpSync('juego', 'build/app', { recursive: true });
for (const f of ['main.js', 'preload.js', 'package.json', 'icon.png', 'fonts']) fs.cpSync('escritorio/' + f, 'build/app/' + f, { recursive: true });
const face = (n, p, w) => w.map(x => `@font-face{font-family:'${n}';font-weight:${x};src:url(fonts/${p}${x}.woff2)}`).join('');
const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'self' data: blob:; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'none'">`;
const re = /<link rel="stylesheet" href="https:\/\/fonts[^>]*>/, s = fs.readFileSync('juego/index.html', 'utf8'); if (!re.test(s)) throw new Error('No encuentro la línea de fuentes en juego/index.html');
fs.writeFileSync('build/app/index.html', s.replace(re, () => csp + '\n<style>' + face('Saira', 's', [400, 500, 600]) + face('Saira Condensed', 'c', [600, 800]) + '</style>'));
console.log('Listo: build/app');
