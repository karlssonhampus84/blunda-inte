// Allt ljud skapas i webbläsaren, inga ljudfiler.
export class Ljud {
  constructor() { this.ctx = null; this.vol = 1; }
  // iPhone tystar webbljud i ljudlöst läge om sidan inte säger att den spelar upp media
  las() {
    try { if (navigator.audioSession) { navigator.audioSession.type = 'playback'; return; } } catch (e) {}
    if (this.tom || !/iPhone|iPad|iPod/.test(navigator.userAgent)) { this.tom?.play().catch(() => {}); return; }
    const n = 4000, b = new Uint8Array(44 + n).fill(128), d = new DataView(b.buffer), w = (i, t) => [...t].forEach((c, k) => b[i + k] = c.charCodeAt(0)); w(0, 'RIFF'); d.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, n, true);
    const a = this.tom = document.createElement('audio'); a.loop = true; a.setAttribute('playsinline', ''); a.src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); a.play().catch(() => {});
  }
  vack() { if (this.ctx && this.ctx.state !== 'running') { this.las(); this.ctx.resume().catch(() => {}); } }
  start() {
    this.las();
    if (this.ctx) { this.ctx.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    const c = this.ctx = new C(); c.resume();
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 12; lim.attack.value = .002; lim.release.value = .2;
    this.master = c.createGain(); this.master.gain.value = .85 * this.vol; this.master.connect(lim); lim.connect(c.destination);
    // rumsklang
    const len = c.sampleRate * 2.6, ir = c.createBuffer(2, len, c.sampleRate);
    for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2); }
    this.rev = c.createConvolver(); this.rev.buffer = ir; const rg = c.createGain(); rg.gain.value = .5; this.rev.connect(rg); rg.connect(this.master);
    const nl = c.sampleRate * 2; this.noise = c.createBuffer(1, nl, c.sampleRate); const nd = this.noise.getChannelData(0); for (let i = 0; i < nl; i++) nd[i] = Math.random() * 2 - 1;
    // dov grundton
    const dg = this.dg = c.createGain(); dg.gain.value = .0; dg.connect(this.master); dg.connect(this.rev);
    this.dos = [41.2, 43.7, 61.9, 87.8].map((f, i) => { const o = c.createOscillator(); o.type = i < 2 ? 'sawtooth' : 'sine'; o.frequency.value = f; const g = c.createGain(); g.gain.value = [.16, .13, .12, .05][i]; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 170; o.connect(lp); lp.connect(g); g.connect(dg); o.start(); return o; });
    const wn = c.createBufferSource(); wn.buffer = this.noise; wn.loop = true; const wf = this.wf = c.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 320; wf.Q.value = 5; const wg = this.wg = c.createGain(); wg.gain.value = .3; wn.connect(wf); wf.connect(wg); wg.connect(dg); wn.start();
    // gäll spänningston
    this.tg = c.createGain(); this.tg.gain.value = 0; this.tg.connect(this.rev);
    [1046, 1108, 1174, 1244].forEach(f => { const o = c.createOscillator(); o.frequency.value = f; const l = c.createOscillator(); l.frequency.value = 4 + Math.random() * 4; const lg = c.createGain(); lg.gain.value = 14; l.connect(lg); lg.connect(o.frequency); const g = c.createGain(); g.gain.value = .05; o.connect(g); g.connect(this.tg); o.start(); l.start(); });
    this.hb = 0; this.mbT = 0; this.mbI = 0;
  }
  get t() { return this.ctx.currentTime; }
  tyst(on) { if (this.ctx) this.master.gain.setTargetAtTime(on ? 0 : .85, this.t, .1); }
  ut(p, vol = 1, wet = .5) { // p=[x,y,z] i rummet, annars mitt i huvudet
    const c = this.ctx, g = c.createGain(); g.gain.value = vol; let last = g;
    if (p) { const n = c.createPanner(); n.panningModel = 'HRTF'; n.distanceModel = 'inverse'; n.refDistance = 1.4; n.rolloffFactor = 1; n.positionX ? (n.positionX.value = p[0], n.positionY.value = p[1], n.positionZ.value = p[2]) : n.setPosition(...p); g.connect(n); last = n; }
    last.connect(this.master); const w = c.createGain(); w.gain.value = wet; last.connect(w); w.connect(this.rev);
    setTimeout(() => { try { last.disconnect(); w.disconnect(); g.disconnect(); } catch (e) {} }, 9000);
    return g;
  }
  lyssna(x, y, z, yaw) { if (!this.ctx) return; const l = this.ctx.listener, fx = -Math.sin(yaw), fz = -Math.cos(yaw); if (l.positionX) { l.positionX.value = x; l.positionY.value = y; l.positionZ.value = z; l.forwardX.value = fx; l.forwardY.value = 0; l.forwardZ.value = fz; l.upY.value = 1; } else { l.setPosition(x, y, z); l.setOrientation(fx, 0, fz, 0, 1, 0); } }
  brus(out, t, dur, f, q, vol, type = 'bandpass', f2) { const c = this.ctx, s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; const b = c.createBiquadFilter(); b.type = type; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + dur); b.Q.value = q; const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.02, dur * .2)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(b); b.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + dur + .05); }
  ton(out, t, dur, f, vol, type = 'sine', f2, att = .005) { const c = this.ctx, o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05); return o; }
  spela(n, p, a) { if (this.ctx && this.ctx.state === 'running' && this[n]) this[n](p, a); }
  // --- effekter ---
  steg(p) { const o = this.ut(p, 1.5, .35), t = this.t; this.ton(o, t, .05, 1500 + Math.random() * 700, .25, 'triangle', 500); this.brus(o, t, .05, 2600, 2, .5); this.ton(o, t, .07, 170, .4, 'sine', 80); }
  knarr(p) { const o = this.ut(p, .85, .8), t = this.t; let k = t; const f = 130 + Math.random() * 120; for (let i = 0; i < 26; i++) { k += .02 + Math.random() * .035; this.ton(o, k, .03, f * (1 + i * .02) * (1 + Math.random() * .1), .22, 'sawtooth'); } }
  bank(p) { const o = this.ut(p, 1.3, .6), t = this.t; for (const d of [0, .17, .4]) { this.ton(o, t + d, .16, 130, .9, 'sine', 55); this.brus(o, t + d, .06, 700, 1, .7); } }
  duns(p) { const o = this.ut(p, 1.4, 1), t = this.t; this.ton(o, t, .6, 90, 1, 'sine', 32); this.brus(o, t, .25, 300, .7, .9, 'lowpass'); }
  fniss(p) { const o = this.ut(p, 1.0, 1.1), t = this.t; let k = t; const b = 520 + Math.random() * 90; for (let i = 0; i < 6; i++) { const f = b * (1.25 - i * .055) * (i % 2 ? 1.12 : 1); const d = .1 + Math.random() * .03; this.ton(o, k, d, f, .3, 'triangle', f * .82, .015); this.ton(o, k, d, f * 2.7, .07, 'sine', f * 2.2, .015); this.brus(o, k, d * .7, 2900, 3, .12); k += d + .045; } }
  visk(p) { const o = this.ut(p, 1.6, .5), t = this.t; let k = t; for (let i = 0; i < 7; i++) { const d = .09 + Math.random() * .16; this.brus(o, k, d, 1100 + Math.random() * 2600, 4, .5, 'bandpass', 900 + Math.random() * 2600); k += d * .9; } }
  andas(p) { const o = this.ut(p, .8, .3), t = this.t; this.brus(o, t, .9, 700, 1.5, .25, 'bandpass', 1300); this.brus(o, t + 1.1, 1.2, 1000, 1.5, .3, 'bandpass', 420); }
  klick() { const o = this.ut(null, .5, .1), t = this.t; this.brus(o, t, .025, 3200, 1.5, .8); this.ton(o, t, .04, 420, .3, 'square', 200); }
  spak(p) { const o = this.ut(p, 1, .6), t = this.t; this.brus(o, t, .3, 500, 2, .6, 'bandpass', 1400); this.ton(o, t + .24, .3, 110, .9, 'sine', 50); this.brus(o, t + .24, .1, 1800, 1, .8); }
  fel(p) { const o = this.ut(p, .9, 1), t = this.t;[98, 103.8, 146.8, 155.5].forEach(f => this.ton(o, t, 1.5, f, .25, 'sawtooth', f * .7)); this.brus(o, t, .4, 400, 1, .6); }
  ratt() { const o = this.ut(null, .5, 1.2), t = this.t;[440, 523.3, 659.3, 880].forEach((f, i) => { this.ton(o, t + i * .13, 1.8, f, .25); this.ton(o, t + i * .13, .8, f * 3.01, .05); }); }
  dorr(p) { this.knarr(p); const o = this.ut(p, 1, 1), t = this.t; this.brus(o, t, .2, 900, 1, .9); this.brus(o, t + .3, 2.4, 160, 1.4, .6, 'bandpass', 360); }
  klocka(p, i) { const o = this.ut(p, .8, .9), t = this.t, f = [523.3, 587.3, 659.3, 784, 880][i] || 600; this.ton(o, t, 2.2, f, .5); this.ton(o, t, 1.2, f * 2.76, .18); this.ton(o, t, .5, f * 5.4, .08); }
  slocknar() { const o = this.ut(null, .6, .3), t = this.t; this.brus(o, t, .03, 4000, 1, 1); this.ton(o, t, .5, 900, .14, 'sawtooth', 60); }
  smyg() { const o = this.ut(null, .5, 1), t = this.t; this.brus(o, t, 1.6, 200, 2, .5, 'bandpass', 2600);[311, 329.6, 466].forEach(f => this.ton(o, t, 1.7, f, .1, 'sawtooth', f * 1.06, 1.3)); }
  stot() { const o = this.ut(null, .9, 1), t = this.t;[622, 659, 932, 988, 1319].forEach(f => this.ton(o, t, 1.1, f, .16, 'sawtooth', f * .97)); this.ton(o, t, .8, 70, 1, 'sine', 30); this.brus(o, t, .2, 2000, .7, .5); }
  skrik() { const o = this.ut(null, .8, .7), t = this.t; for (const [f, g, d] of [[720, 1750, 0], [760, 1500, .02], [1130, 2300, .01], [370, 900, 0]]) { const x = this.ton(o, t + d, 1.5, f, .3, 'sawtooth', g, .01), l = this.ctx.createOscillator(), lg = this.ctx.createGain(); l.frequency.value = 27 + Math.random() * 12; lg.gain.value = f * .16; l.connect(lg); lg.connect(x.frequency); l.start(t); l.stop(t + 1.6); } this.brus(o, t, 1.4, 2400, .8, .9, 'bandpass', 3800); this.ton(o, t, 1, 95, 1, 'sine', 28); }
  vev(p) { const o = this.ut(p, .5, .2), t = this.t; for (let i = 0; i < 3; i++) this.brus(o, t + i * .06, .02, 2600 + i * 200, 5, .8); }
  // speldosa: egen melodi. fart 0..1, saktar in när den håller på att ta slut
  speldosa(p, fart, dt) { if (!this.ctx || fart <= 0) { this.mbT = 0; return; } this.mbT -= dt; if (this.mbT > 0) return; const m = [0, 7, 12, 11, 7, 3, 2, 7, 11, 8, 5, 2, 0, 3, 7, 8, 7, 3, 5, 2, -1, 0, null, null]; const n = m[this.mbI++ % m.length]; const f = Math.min(1, .35 + fart * 1.6); this.mbT = .34 / f; if (n == null) return; const o = this.ut(p, .5, .8), t = this.t, h = 880 * Math.pow(2, n / 12) * (fart < .25 ? .97 : 1); this.ton(o, t, 1.4, h, .35); this.ton(o, t, .5, h * 3.02, .09); this.brus(o, t, .012, 5000, 2, .3); }
  tick(dt, spanning, spelar) { if (!this.ctx) return; const t = this.t, s = Math.max(0, Math.min(1, spanning)); this.dg.gain.setTargetAtTime(spelar ? .3 + s * .35 : .28, t, .6); this.tg.gain.setTargetAtTime(spelar && s > .45 ? (s - .45) * .55 : 0, t, .7); this.wf.frequency.setTargetAtTime(280 + Math.sin(t * .23) * 120 + s * 300, t, .5);
    if (spelar && s > .3) { this.hb -= dt; if (this.hb <= 0) { this.hb = 1.05 - s * .55; const o = this.ut(null, .5 + s * .7, 0); this.ton(o, t, .13, 62, .9, 'sine', 38); this.ton(o, t + .17, .15, 52, .6, 'sine', 34); this.ton(o, t, .09, 210, .45, 'triangle', 90); this.ton(o, t + .17, .1, 170, .3, 'triangle', 80); } } }
}
