// Sonido generado por el propio juego: música por momentos, efectos y grada
const SET = { vol: 70, mus: 45, sfx: 70, amb: 50, full: 0, size: 'auto', scale: 100, anim: 1, speed: 2, clock: 1, auto: 1, notif: 1, big: 0, cb: 0, ai: 'propia', aiMax: 20 };
try { Object.assign(SET, JSON.parse(localStorage.getItem('riftmgr-set') || '{}')) } catch { }
const saveSet = () => { try { localStorage.setItem('riftmgr-set', JSON.stringify(SET)) } catch { } };
// Temas: compases en semicorcheas. ch: acordes en notas MIDI, mel: escala para la melodía, b: pasos del bajo, k: bombo, h: platos
const THM = {
  menu: { bpm: 72, bars: 2, ch: [[45, 57, 60, 64, 71], [41, 53, 60, 64, 67], [48, 55, 60, 64, 74], [43, 55, 59, 62, 69]], mel: [69, 72, 74, 76, 79, 81], d: .34, b: [0, 10], k: [], h: [], pad: 1, arp: [0, 3, 6, 10, 12] },
  club: { bpm: 84, bars: 2, ch: [[50, 57, 60, 65, 69], [46, 58, 62, 65, 69], [53, 57, 60, 64, 67], [48, 55, 58, 62, 64]], mel: [65, 67, 69, 72, 74, 77], d: .3, b: [0, 6, 10], k: [0, 8], h: [4, 12], pad: .75, arp: [0, 4, 7, 11, 14], soft: 1 },
  draft: { bpm: 104, bars: 2, ch: [[38, 50, 53, 57, 62], [38, 50, 55, 58, 62], [34, 46, 53, 58, 62], [36, 48, 52, 55, 61]], mel: [62, 65, 69, 70], d: .22, b: [0, 3, 6, 8, 11, 14], k: [0, 8], h: [2, 6, 10, 14], pad: .7, arp: [0, 2, 4, 6, 8, 10, 12, 14], seq: 1 },
  match: { bpm: 118, bars: 2, ch: [[40, 52, 55, 59, 64], [36, 48, 55, 60, 64], [43, 50, 55, 59, 62], [38, 50, 54, 57, 62]], mel: [64, 67, 69, 71, 74], d: .13, b: [0, 2, 4, 6, 8, 10, 12, 14], k: [0, 4, 8, 12], h: [2, 6, 10, 14], pad: .55, arp: [0, 3, 6, 8, 11, 14], seq: 1 }
};
const hz = m => 440 * 2 ** ((m - 69) / 12);
const AU = { c: null, th: null, st: 0, n: 0,
  init() {
    if (this.c) return; try {
      const c = this.c = new (window.AudioContext || window.webkitAudioContext)(), g = o => { const x = c.createGain(); x.connect(o); return x }; const lim = c.createDynamicsCompressor(); lim.threshold.value = -10; lim.connect(c.destination); this.m = g(lim); this.mu = g(this.m); this.fx = g(this.m); this.am = g(this.m);
      const n = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), d = n.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .97 + (Math.random() * 2 - 1) * .03; d[i] = l * 6 } this.nz = n; const w = c.createBuffer(1, c.sampleRate, c.sampleRate), wd = w.getChannelData(0); for (let i = 0; i < wd.length; i++) wd[i] = Math.random() * 2 - 1; this.wn = w;
      const ir = c.createBuffer(2, c.sampleRate * 2.4, c.sampleRate); for (let k = 0; k < 2; k++) { const q = ir.getChannelData(k); for (let i = 0; i < q.length; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / q.length) ** 3 } this.rv = c.createConvolver(); this.rv.buffer = ir; const rg = g(this.mu); rg.gain.value = .5; this.rv.connect(rg);
      this.dl = c.createDelay(1); this.dl.delayTime.value = .36; const fb = c.createGain(); fb.gain.value = .33; this.dl.connect(fb); fb.connect(this.dl); const dg = g(this.mu); dg.gain.value = .4; this.dl.connect(dg); this.vol(); if (this.want) this.theme(this.want); setInterval(() => this.sched(), 60)
    } catch { this.c = null }
  },
  vol() { if (!this.c) return; const t = this.c.currentTime, s = (g, v) => g.gain.setTargetAtTime(v, t, .04); s(this.m, SET.vol / 100); s(this.mu, SET.mus / 100 * 1.9); s(this.fx, SET.sfx / 100 * .34); s(this.am, SET.amb / 100 * .35) },
  note(f, t, d, g, ty = 'sine', out = this.fx) { const c = this.c, o = c.createOscillator(), a = c.createGain(); o.type = ty; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + Math.min(.02, d / 4)); a.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(a); a.connect(out); o.start(t); o.stop(t + d + .05) },
  // ---------- Música ----------
  theme(k) { this.want = k; if (!this.c || this.th?.k === k) return; const c = this.c, t = c.currentTime, old = this.th; if (old) { old.g.gain.cancelScheduledValues(t); old.g.gain.setTargetAtTime(0, t, .5); setTimeout(() => old.g.disconnect(), 6000) } const g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(1, t + (old ? .5 : 0), .9); g.connect(this.mu); const s = c.createGain(); s.connect(this.rv); s.connect(this.dl); g.connect(s); s.gain.value = .5; this.th = { k, g, T: THM[k], sd: Math.random() * 1e4 | 0 }; this.st = 0; this.n = t + (old ? .7 : .15) },
  sched() { const c = this.c, H = this.th; if (!H || c.state !== 'running') return; if (!SET.mus || !SET.vol || document.hidden) { this.n = c.currentTime + .1; return } if (this.n < c.currentTime) this.n = c.currentTime + .05; while (this.n < c.currentTime + .35) { this.step(H, this.st++, this.n); this.n += 60 / H.T.bpm / 4 } },
  step(H, s, t) {
    const T = H.T, L = T.bars * 16, i = s % 16, ci = Math.floor(s / L) % T.ch.length, C = T.ch[ci], len = 60 / T.bpm / 4, blk = Math.floor(s / (L * T.ch.length)), rn = q => { const x = Math.sin((s + q * 131 + H.sd) * 12.9898) * 43758.5453; return x - Math.floor(x) }, out = H.g, full = blk % 4 !== 3;
    if (s % L === 0) { const D = L * len; C.slice(1).forEach((m, k) => this.pad(hz(m), t, D, .05 * T.pad * (k ? 1 : 1.2), out)) }
    if (T.b.includes(i) && (full || i === 0)) this.bass(hz(C[0] + (C[0] < 38 ? 12 : 0)), t, len * (T.b.length > 5 ? 1.7 : 5), T.soft || !T.k.length ? .2 : .17, out);
    if (T.k.includes(i) && full) this.kick(t, T.soft ? .2 : .34, out); if (T.h.includes(i) && full) this.hat(t, T.soft ? .025 : .045, out);
    if (T.arp.includes(i)) { if (T.seq) this.note(hz(C[1 + (s * 3 + (s >> 3)) % (C.length - 1)] + 12), t, .24, .05 + (i % 8 ? 0 : .02), 'triangle', out); else if (rn(1) < .62) this.pluck(hz(C[1 + (rn(2) * (C.length - 1) | 0)] + 12), t, .1, out) }
    if (i % 2 === 0 && blk % 2 && rn(3) < T.d) this.pluck(hz(T.mel[rn(4) * T.mel.length | 0]), t, .12, out)
  },
  pad(f, t, d, g, out) { const c = this.c, a = c.createGain(), F = c.createBiquadFilter(); F.type = 'lowpass'; F.frequency.setValueAtTime(420, t); F.frequency.linearRampToValueAtTime(1150, t + d * .5); F.frequency.linearRampToValueAtTime(480, t + d); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + Math.min(1.4, d * .3)); a.gain.setValueAtTime(g, t + d * .8); a.gain.linearRampToValueAtTime(0, t + d + .9); F.connect(a); a.connect(out); for (const q of [-6, 6]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = q; o.connect(F); o.start(t); o.stop(t + d + 1) } },
  pluck(f, t, g, out) { this.note(f, t, 1.1, g, 'sine', out); this.note(f * 2, t, .35, g * .28, 'triangle', out) },
  bass(f, t, d, g, out) { this.note(f, t, d, g, 'sine', out); this.note(f * 2, t, d * .5, g * .22, 'triangle', out) },
  kick(t, g, out) { const c = this.c, o = c.createOscillator(), a = c.createGain(); o.frequency.setValueAtTime(115, t); o.frequency.exponentialRampToValueAtTime(42, t + .11); a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.001, t + .22); o.connect(a); a.connect(out); o.start(t); o.stop(t + .25) },
  hat(t, g, out, fr = 7000, d = .05) { const c = this.c, s = c.createBufferSource(), F = c.createBiquadFilter(), a = c.createGain(); s.buffer = this.wn; F.type = 'highpass'; F.frequency.value = fr; a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(F); F.connect(a); a.connect(out); s.start(t, Math.random() * .8, d + .02) },
  // ---------- Efectos ----------
  play(k) {
    this.last = performance.now(); if (!this.c || !SET.sfx) return; const t = this.c.currentTime, n = (f, d, g, y, s = 0) => this.note(f, t + s, d, g, y), h = (g, s = 0, f = 5000, d = .03) => this.hat(t + s, g, this.fx, f, d);
    ({
      tap() { n(660, .05, .22, 'triangle'); h(.12) }, tab() { n(520, .05, .22, 'triangle'); n(700, .07, .16, 'triangle', .035); h(.1) }, go() { n(392, .09, .32, 'triangle'); n(587, .16, .34, 'triangle', .06); h(.18) }, back() { n(480, .06, .24, 'triangle'); n(340, .1, .22, 'triangle', .045) }, save() { n(784, .1, .26, 'sine'); n(1175, .24, .24, 'sine', .08) },
      cash() { h(.3, 0, 6500, .04); n(1319, .09, .22, 'square', .03); n(1760, .26, .2, 'triangle', .09) }, sign() { h(.35, 0, 2500, .09); h(.3, .13, 2800, .12); n(523, .16, .34, 'triangle', .24); n(659, .16, .34, 'triangle', .34); n(784, .34, .36, 'triangle', .44) },
      ok() { n(523, .14, .36, 'triangle'); n(784, .22, .36, 'triangle', .09) }, bad() { n(220, .2, .32, 'sawtooth'); n(165, .3, .24, 'sawtooth', .1) }, kill() { n(180, .16, .7, 'square'); n(90, .25, .6, 'sine', .03) }, big: () => { n(196, .5, .5, 'sawtooth'); n(294, .5, .4, 'sawtooth', .08); n(392, .7, .4, 'triangle', .16); this.crowd(1.6) }, lock() { n(300, .1, .5, 'square'); n(450, .2, .4, 'triangle', .07); h(.3, 0, 1800, .08) }, win: () => { [523, 659, 784, 1047].forEach((f, i) => n(f, .5, .45, 'triangle', i * .13)); this.crowd(3) }
    })[k]?.()
  },
  // Suena al pulsar un botón, solo si la propia acción no ha hecho ya otro sonido
  click(b) { const a = b.dataset.a || '', t = performance.now(), k = /^(close|back|mback|nout|quit|exit|ivx|dbx|tend)$/.test(a) ? 'back' : /^(nav|sub|ptab|mkr|drf|ngm|sort|tgo|tnx)$/.test(a) ? 'tab' : b.classList.contains('hot') || /^(play|adv|ff|draft|kick|start|load|next|fin)$/.test(a) ? 'go' : 'tap'; setTimeout(() => { if (!(this.last >= t)) this.play(k) }, 25) },
  crowd(d) { if (!this.nz || !SET.amb) return; const c = this.c, s = c.createBufferSource(), g = c.createGain(), t = c.currentTime; s.buffer = this.nz; s.loop = true; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.9, t + .3); g.gain.linearRampToValueAtTime(0, t + d); s.connect(g); g.connect(this.am); s.start(); s.stop(t + d) },
  bed(on) { if (!this.nz) return; if (on && !this.b) { const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = this.nz; s.loop = true; g.gain.value = .16; s.connect(g); g.connect(this.am); s.start(); this.b = s } else if (!on && this.b) { try { this.b.stop() } catch { } this.b = null } } };
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { AU.init(); if (AU.c?.state === 'suspended') AU.c.resume() }, { passive: true });
