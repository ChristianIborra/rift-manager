// Prepara index.html para el programa: fuentes incluidas y sin conexión desde la ventana del juego
const RE = /<link rel="stylesheet" href="https:\/\/fonts[^>]*>/;
const face = (n, p, w) => w.map(x => `@font-face{font-family:'${n}';font-weight:${x};src:url(fonts/${p}${x}.woff2)}`).join('');
const CSP = `<meta http-equiv="Content-Security-Policy" content="default-src 'self' data: blob:; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'none'">`;
module.exports = s => { if (!RE.test(s)) throw new Error('No encuentro la línea de fuentes en index.html'); return s.replace(RE, () => CSP + '\n<style>' + face('Saira', 's', [400, 500, 600]) + face('Saira Condensed', 'c', [600, 800]) + '</style>') };
