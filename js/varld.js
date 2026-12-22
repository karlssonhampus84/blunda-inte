// Rum, dockor, rekvisita och dolda ledtrådar. Allt byggs i kod.
import * as T from './three.min.js';
export const H = 3.6, TAK = 3.1;
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const blanda = (a, r) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- texturer ---------- */
const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
const tex = (c, rx = 0, ry = 0, srgb = true) => { const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } t.anisotropy = 4; return t; };
const R0 = rng(77);
const smuts = (g, w, h, n, a) => { for (let i = 0; i < n; i++) { const x = R0() * w, y = R0() * h, r = 10 + R0() * w * .18, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(12,8,4,${a * R0()})`); q.addColorStop(1, 'rgba(12,8,4,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } };
function tapet(bas, mon, typ) {
  return cv(512, 512, (g, w, h) => {
    g.fillStyle = bas; g.fillRect(0, 0, w, h); g.fillStyle = g.strokeStyle = mon;
    if (typ === 'rand') for (let x = 0; x < w; x += 64) { g.globalAlpha = .75; g.fillRect(x, 0, 30, h); g.globalAlpha = .5; g.fillRect(x + 38, 0, 3, h); }
    if (typ === 'blom') for (let y = 0; y < 8; y++) for (let x = 0; x < 6; x++) { const X = x * 86 + (y % 2) * 43 + 20, Y = y * 64 + 30; g.globalAlpha = .7; for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(X + Math.cos(k * 1.047) * 9, Y + Math.sin(k * 1.047) * 9, 8, 5, k * 1.047, 0, 7); g.fill(); } g.lineWidth = 3; g.beginPath(); g.moveTo(X, Y + 12); g.quadraticCurveTo(X + 16, Y + 28, X + 2, Y + 44); g.stroke(); }
    if (typ === 'ruta') for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.globalAlpha = (x + y) % 2 ? .55 : .12; g.beginPath(); g.moveTo(x * 64 + 32, y * 64); g.lineTo(x * 64 + 64, y * 64 + 32); g.lineTo(x * 64 + 32, y * 64 + 64); g.lineTo(x * 64, y * 64 + 32); g.fill(); }
    if (typ === 'plat') { g.lineWidth = 4; g.globalAlpha = .8; for (let x = 0; x <= w; x += 128) { g.strokeRect(x, -5, 128, h + 10); for (let y = 16; y < h; y += 48) { g.beginPath(); g.arc(x + 12, y, 4, 0, 7); g.fill(); } } }
    g.globalAlpha = 1; smuts(g, w, h, 34, .55);
    for (let i = 0; i < 26; i++) { const x = R0() * w, l = 60 + R0() * 260, q = g.createLinearGradient(0, 0, 0, l); q.addColorStop(0, 'rgba(15,10,5,.4)'); q.addColorStop(1, 'rgba(15,10,5,0)'); g.fillStyle = q; g.fillRect(x, 0, 3 + R0() * 16, l); }
    for (let i = 0; i < 3; i++) { const x = 70 + R0() * 370, y = 70 + R0() * 370, r = 20 + R0() * 26, n = 40; g.beginPath(); for (let k = 0; k < n; k++) { const a = k / n * 6.283, q = r * (.82 + Math.sin(a * 3 + i) * .16 + R0() * .16); g.lineTo(x + Math.cos(a) * q * .8, y + Math.sin(a) * q * 1.3); } g.closePath(); g.fillStyle = 'rgba(28,22,16,.62)'; g.fill(); g.strokeStyle = 'rgba(200,184,150,.12)'; g.lineWidth = 3; g.stroke(); }
  });
}
const golvC = () => cv(1024, 1024, (g, w, h) => { for (let i = 0; i < 8; i++) { let y = -R0() * 500; while (y < h) { const l = 300 + R0() * 400, v = 34 + R0() * 26; g.fillStyle = `rgb(${v * 1.5 | 0},${v * 1.02 | 0},${v * .66 | 0})`; g.fillRect(i * 128, y, 128, l); for (let k = 0; k < 26; k++) { g.strokeStyle = `rgba(0,0,0,${R0() * .22})`; g.beginPath(); const x = i * 128 + R0() * 128; g.moveTo(x, y); g.bezierCurveTo(x + 8 * R0(), y + l * .3, x - 8 * R0(), y + l * .6, x + 3, y + l); g.stroke(); } g.strokeStyle = 'rgba(0,0,0,.85)'; g.lineWidth = 4; g.strokeRect(i * 128, y, 128, l); g.lineWidth = 1; y += l; } } smuts(g, w, h, 40, .6); });
const traC = () => cv(256, 256, (g, w, h) => { g.fillStyle = '#cfcfcf'; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { const v = 90 + R0() * 150 | 0; g.strokeStyle = `rgba(${v},${v},${v},.35)`; g.lineWidth = 1 + R0() * 3; const x = R0() * w; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 14 * R0(), 80, x - 14 * R0(), 170, x + 4, h); g.stroke(); } smuts(g, w, h, 8, .4); });
const tygC = () => cv(256, 256, (g, w, h) => { g.fillStyle = '#ddd'; g.fillRect(0, 0, w, h); for (let i = 0; i < 256; i += 3) { g.fillStyle = `rgba(0,0,0,${.04 + R0() * .08})`; g.fillRect(i, 0, 1, h); g.fillRect(0, i, w, 1); } smuts(g, w, h, 16, .5); });

/* ---------- symboler ---------- */
export const FORM = ['måne', 'stjärna', 'sol', 'hjärta', 'droppe'];
export function ritaForm(g, f, x, y, r) {
  g.beginPath();
  if (f === 'måne') { g.arc(x, y, r, .9, 5.38); g.quadraticCurveTo(x - r * .35, y, x + r * .62, y + r * .78); }
  else if (f === 'stjärna') for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .42 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); }
  else if (f === 'sol') { g.arc(x, y, r * .5, 0, 7); g.fill(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(x + Math.cos(a - .2) * r * .62, y + Math.sin(a - .2) * r * .62); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.lineTo(x + Math.cos(a + .2) * r * .62, y + Math.sin(a + .2) * r * .62); g.fill(); } return; }
  else if (f === 'hjärta') { g.moveTo(x, y + r * .9); g.bezierCurveTo(x - r * 1.5, y - r * .1, x - r * .7, y - r * 1.1, x, y - r * .35); g.bezierCurveTo(x + r * .7, y - r * 1.1, x + r * 1.5, y - r * .1, x, y + r * .9); }
  else { g.moveTo(x, y - r); g.bezierCurveTo(x + r * .3, y - r * .3, x + r * .75, y, x + r * .7, y + r * .35); g.arc(x, y + r * .33, r * .7, 0, Math.PI); g.bezierCurveTo(x - r * .75, y, x - r * .3, y - r * .3, x, y - r); }
  g.closePath(); g.fill();
}

/* ---------- material ---------- */
let M; const envU = { lp: { value: new T.Vector3() }, ld: { value: new T.Vector3(0, 0, -1) }, on: { value: 0 }, tid: { value: 0 } };
export const lampaU = envU;
export function material() {
  if (M) return M; const tra = tex(traC(), 1, 1), tyg = tex(tygC(), 2, 2), s = (o) => new T.MeshStandardMaterial({ vertexColors: true, ...o });
  return M = { tra: s({ map: tra, bumpMap: tra, bumpScale: 1.5, roughness: .75 }), tyg: s({ map: tyg, roughness: .95, side: T.DoubleSide }), pors: s({ roughness: .28 }), metall: s({ roughness: .42, metalness: .75, map: tyg }), matt: s({ roughness: .9 }), har: s({ roughness: .5, map: tra }) };
}
/* samlar statisk geometri per material så att mobilen slipper hundratals ritanrop */
const tmpC = new T.Color();
export function farga(g, hex) { if (g.index) g = g.toNonIndexed(); const n = g.attributes.position.count, a = new Float32Array(n * 3); tmpC.set(hex); for (let i = 0; i < n; i++) { a[i * 3] = tmpC.r; a[i * 3 + 1] = tmpC.g; a[i * 3 + 2] = tmpC.b; } g.setAttribute('color', new T.BufferAttribute(a, 3)); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color'].includes(k)) g.deleteAttribute(k); return g; }
const mtx = (p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => new T.Matrix4().compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), new T.Vector3(...(typeof s === 'number' ? [s, s, s] : s)));
class Hog {
  constructor() { this.b = {}; this.m = new T.Matrix4(); }
  vid(m, f) { const o = this.m; this.m = o.clone().multiply(m); f(); this.m = o; }
  add(mat, geo, hex, p, r, s) { const g = farga(geo, hex); g.applyMatrix4(mtx(p, r, s)); g.applyMatrix4(this.m); (this.b[mat] ||= []).push(g); }
  lada(mat, hex, w, h, d, x, y, z, r) { this.add(mat, new T.BoxGeometry(w, h, d), hex, [x, y, z], r); }
  cyl(mat, hex, r1, r2, h, x, y, z, r, n = 14) { this.add(mat, new T.CylinderGeometry(r1, r2, h, n), hex, [x, y, z], r); }
  klot(mat, hex, r, x, y, z, s) { this.add(mat, new T.SphereGeometry(r, 16, 12), hex, [x, y, z], [0, 0, 0], s); }
  ut(gr, skugga = true) { material(); for (const k in this.b) { const m = new T.Mesh(T.mergeGeometries(this.b[k]), M[k]); m.castShadow = skugga; m.receiveShadow = true; gr.add(m); } this.b = {}; return gr; }
}

/* ---------- dockor ---------- */
const ansC = {};
function ansikte(typ) {
  if (ansC[typ]) return ansC[typ];
  const c = cv(1024, 512, (g, w, h) => {
    const ninni = typ !== 'snall'; g.fillStyle = ninni ? '#d8cdbd' : '#e6d3c1'; g.fillRect(0, 0, w, h); smuts(g, w, h, ninni ? 26 : 9, ninni ? .34 : .2);
    const X = 256, Y = 262, bl = (x, y, r, col) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
    for (const s of [-1, 1]) { bl(X + s * 78, Y + 46, 48, ninni ? 'rgba(150,60,50,.42)' : 'rgba(205,90,80,.5)'); bl(X + s * 48, Y - 8, ninni ? 56 : 34, ninni ? 'rgba(18,8,10,.95)' : 'rgba(70,40,35,.55)'); g.strokeStyle = ninni ? '#1c1210' : '#4a3020'; g.lineWidth = ninni ? 5 : 4; g.beginPath(); ninni ? (g.moveTo(X + s * 18, Y - 44), g.quadraticCurveTo(X + s * 50, Y - 66, X + s * 86, Y - 52)) : g.arc(X + s * 48, Y - 6, 50, s > 0 ? -2.2 : -2.0, s > 0 ? -1.1 : -.95); g.stroke(); for (let k = 0; k < 6; k++) { g.lineWidth = 2; g.beginPath(); const a = -2.5 + k * .37; g.moveTo(X + s * 48 + Math.cos(a) * 26, Y - 8 + Math.sin(a) * 24); g.lineTo(X + s * 48 + Math.cos(a) * 36, Y - 8 + Math.sin(a) * 35); g.stroke(); } }
    const my = Y + 84;
    if (typ === 'grin' || typ === 'gap') { const op = typ === 'gap' ? 58 : 17; g.fillStyle = '#0a0304'; g.beginPath(); g.moveTo(X - 72, my - 24); g.quadraticCurveTo(X, my + (typ === 'gap' ? -8 : 14), X + 72, my - 24); g.quadraticCurveTo(X + 34, my + op, X, my + op + 4); g.quadraticCurveTo(X - 34, my + op, X - 72, my - 24); g.fill(); g.save(); g.clip(); g.fillStyle = '#d9cfb0'; for (let i = -6; i < 7; i++) { const ty = my - 18 + 24 * (1 - (i / 6.5) ** 2) * (typ === 'gap' ? .5 : .95); g.beginPath(); g.moveTo(X + i * 10.5 - 5, ty - 14); g.lineTo(X + i * 10.5 + 5, ty - 14); g.lineTo(X + i * 10.5 + 3, ty + 11); g.lineTo(X + i * 10.5 - 3, ty + 11); g.fill(); if (typ === 'gap') { g.beginPath(); g.moveTo(X + i * 10 - 4, my + 62); g.lineTo(X + i * 10 + 4, my + 62); g.lineTo(X + i * 10, my + 34); g.fill(); } } g.restore(); g.strokeStyle = '#5c1a1c'; g.lineWidth = 5; g.stroke(); }
    else { g.fillStyle = ninni ? '#5e1c20' : '#a8393c'; g.beginPath(); g.moveTo(X - 25, my - 3); g.quadraticCurveTo(X - 10, my - 16, X, my - 8); g.quadraticCurveTo(X + 10, my - 16, X + 25, my - 3); g.quadraticCurveTo(X, my + 17, X - 25, my - 3); g.fill(); if (ninni) { g.strokeStyle = '#3a1012'; g.lineWidth = 3; g.beginPath(); g.moveTo(X - 46, my - 14); g.quadraticCurveTo(X, my + 10, X + 46, my - 14); g.stroke(); } }
    const spr = (x, y, a, l, d) => { if (!d || l < 9) return; let px = x, py = y; g.strokeStyle = 'rgba(20,12,10,.85)'; g.lineWidth = d * .8; g.beginPath(); g.moveTo(x, y); for (let i = 0; i < 4; i++) { a += (R0() - .5) * .8; px += Math.cos(a) * l / 4; py += Math.sin(a) * l / 4; g.lineTo(px, py); if (R0() > .55) spr(px, py, a + (R0() > .5 ? .8 : -.8), l * .5, d - 1); g.moveTo(px, py); } g.stroke(); };
    if (ninni) { spr(X + 60, Y - 150, 1.75, 180, 4); spr(X + 62, Y + 10, 1.3, 120, 4); spr(X - 130, Y - 60, .7, 90, 3); spr(X - 10, Y + 160, -1.2, 70, 2); g.fillStyle = 'rgba(12,6,6,.92)'; g.beginPath(); g.moveTo(X + 74, Y - 108); g.lineTo(X + 104, Y - 88); g.lineTo(X + 98, Y - 56); g.lineTo(X + 70, Y - 72); g.fill(); } else if (R0() > .3) spr(X + 90, Y - 120, 1.6, 90, 2);
  });
  return ansC[typ] = new T.MeshStandardMaterial({ map: tex(c), roughness: .3, side: T.FrontSide });
}
export const OGON = { bla: 0x2f7fe0, gron: 0x35a04a, brun: 0x7a431c, rod: 0xd0241c, gul: 0xf0c020 };
let ogonGeo;
export function ogonklot(r, hex, stirr = false) { // glasöga som tittar mot +z
  const g = new T.Group(), b = new T.Mesh(ogonGeo ||= new T.SphereGeometry(1, 20, 16), new T.MeshStandardMaterial({ color: stirr ? 0x0a0606 : 0xe9e2d2, roughness: .08 })); b.scale.setScalar(r); g.add(b);
  const iris = new T.Mesh(new T.CircleGeometry(r * (stirr ? .2 : .56), 20), new T.MeshStandardMaterial({ color: hex, roughness: .15, emissive: hex, emissiveIntensity: stirr ? 1.3 : .12 })); iris.position.z = r * (stirr ? 1.0 : .86); g.add(iris);
  if (!stirr) { b.scale.z *= .93; const p = new T.Mesh(new T.CircleGeometry(r * .25, 16), new T.MeshBasicMaterial({ color: 0 })); p.position.z = r * .95; g.add(p); iris.position.z = r * .935; }
  g.userData = { vit: b, iris }; return g;
}
export function huvud({ r = .125, har = 0x1a110c, typ = 'snall', oga = 0x3f6fae, hatt = 0, rosett = 0, lockar = true, stirr = false, ogon = true, skalle = true }) {
  const g = new T.Group(), f = new T.Mesh(new T.SphereGeometry(r, 36, 26), ansikte(typ)); f.scale.set(.93, 1.07, .94); g.add(f); g.userData.ansikte = f;
  const h = new Hog(); h.klot('pors', typ === 'snall' ? 0xe6d3c1 : 0xd8cdbd, r * .1, 0, -r * .18, r * .95, [1, .9, 1]);
  if (skalle) {
    h.add('har', new T.SphereGeometry(r * 1.15, 30, 18, 0, 6.2832, 0, 1.5), har, [0, r * .1, -r * .06], [-.36, 0, 0]); h.klot('har', har, r * 1.02, 0, r * .02, -r * .22, [1, 1.05, .95]);
    if (lockar) for (const s of [-1, 1]) for (let k = 0; k < 3; k++) for (let i = 0; i < 5; i++) h.klot('har', har, r * (.25 - i * .024), s * r * (1.0 - k * .16 + Math.sin(i * 1.7 + k) * .06), -r * (.0 + i * .29), r * (.32 - k * .42) + Math.cos(i * 1.7) * r * .06, [1, .85, 1]);
    else for (const s of [-1, 1]) { h.add('har', new T.CapsuleGeometry(r * .3, r * 1.9, 4, 10), har, [s * r * .88, -r * .75, r * .06], [0, 0, s * .06]); h.add('har', new T.CapsuleGeometry(r * .36, r * 1.9, 4, 10), har, [s * r * .5, -r * .8, -r * .72]); }
  }
  if (hatt) { h.cyl('tyg', hatt, r * 1.75, r * 1.75, r * .07, 0, r * .86, -r * .1, [-.14, 0, 0], 28); h.cyl('tyg', hatt, r * .8, r * .95, r * .75, 0, r * 1.2, -r * .15, [-.14, 0, 0], 20); h.cyl('tyg', 0x15100e, r * .97, r * .98, r * .16, 0, r * .96, -r * .12, [-.14, 0, 0], 20); }
  if (rosett) { for (const s of [-1, 1]) h.add('tyg', new T.ConeGeometry(r * .36, r * .72, 10), rosett, [s * r * .36, r * 1.12, r * .1], [0, 0, s * Math.PI / 2], [1, 1, .45]); h.klot('tyg', rosett, r * .16, 0, r * 1.12, r * .12); }
  h.ut(g); g.userData.ogon = [];
  if (ogon) for (const s of [-1, 1]) { const o = ogonklot(r * .2, oga, stirr); o.position.set(s * r * .335, r * .06, r * .765); o.rotation.y = s * .16; g.add(o); g.userData.ogon.push(o); }
  return g;
}
const kjol = (hog, hex, y0, y1, r0, r1, vagor = 9) => { const pts = []; for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push(new T.Vector2(r1 + (r0 - r1) * Math.pow(1 - k, 1.5), y0 + (y1 - y0) * k)); } const g = new T.LatheGeometry(pts, 36), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 - (p.getY(i) - y0) / (y1 - y0), q = 1 + Math.sin(a * vagor) * .09 * k; p.setX(i, x * q); p.setZ(i, z * q); } g.computeVertexNormals(); hog.add('tyg', g, hex); };
// sittande eller stående docka, kroppen läggs i högen och huvudet blir eget så det kan vrida sig
export function docka(hog, gr, m4, o) {
  const s = o.sitt;
  hog.vid(m4, () => {
    const sk = 0xe0cdbb, kl = o.klanning;
    if (s) { kjol(hog, kl, 0, .3, .27, .075); for (const q of [-1, 1]) { hog.cyl('pors', 0xe8e0d2, .035, .032, .27, q * .075, .045, .24, [Math.PI / 2, 0, 0]); hog.add('matt', new T.SphereGeometry(.045, 12, 10), 0x1a1210, [q * .075, .05, .39], [0, 0, 0], [.9, 1.2, .8]); } }
    else { kjol(hog, kl, .22, .56, .23, .075); for (const q of [-1, 1]) { hog.cyl('pors', 0xe8e0d2, .035, .03, .3, q * .07, .17, 0); hog.klot('matt', 0x1a1210, .045, q * .07, .035, .025, [.9, .75, 1.4]); } }
    const y = s ? .26 : .52; hog.add('tyg', new T.CapsuleGeometry(.08, .13, 4, 14), kl, [0, y + .09, 0], [0, 0, 0], [1, 1, .8]); hog.add('tyg', new T.TorusGeometry(.066, .022, 8, 22), 0xe9e2d0, [0, y + .185, 0], [Math.PI / 2, 0, 0], [1, 1, .8]); hog.cyl('pors', sk, .035, .04, .08, 0, y + .22, 0);
    for (const q of [-1, 1]) { const a = s ? .75 : .16; hog.add('tyg', new T.SphereGeometry(.052, 12, 10), kl, [q * .092, y + .135, 0]); hog.cyl('pors', sk, .021, .025, .2, q * (.105 + .02), y + .05, s ? .06 : .01, [-a, 0, q * .16]); hog.klot('pors', sk, .03, q * .145, y - .05 + (s ? .03 : 0), s ? .125 : .03); }
  });
  const h = huvud(o); h.position.copy(new T.Vector3(0, (s ? .26 : .52) + .345, 0).applyMatrix4(m4)); const sc = new T.Vector3().setFromMatrixScale(m4).x; h.scale.setScalar(sc); const e = new T.Euler().setFromRotationMatrix(new T.Matrix4().extractRotation(m4), 'YXZ'); h.rotation.set(0, e.y, 0); h.userData.y0 = e.y; h.userData.dy = 0; gr.add(h); return h;
}
/* Ninni: ledad, större, svart hår och vita ögonprickar */
export function ninni() {
  const g = new T.Group(), k = new T.Group(); g.add(k); const h = new Hog(), kl = 0xb9ae98;
  kjol(h, kl, .3, .74, .27, .085, 11); kjol(h, 0x8f8470, .26, .5, .25, .2, 11); h.add('tyg', new T.CapsuleGeometry(.092, .16, 4, 14), kl, [0, .84, 0], [0, 0, 0], [1, 1, .78]); h.add('tyg', new T.TorusGeometry(.08, .028, 8, 24), 0xcfc5ae, [0, .955, 0], [Math.PI / 2, 0, 0], [1, 1, .8]); h.cyl('pors', 0xcabfae, .035, .04, .1, 0, 1.0, 0); h.add('tyg', new T.CylinderGeometry(.098, .1, .05, 24), 0x6a1a1c, [0, .75, 0], [0, 0, 0], [1, 1, .95]); h.ut(k);
  const lem = (x, y, l, r, fot) => { const p = new T.Group(); p.position.set(x, y, 0); const q = new Hog(); if (!fot) q.klot('tyg', kl, .066, 0, 0, 0); q.cyl('pors', 0xcabfae, r, r * .85, l * .5, 0, -l * .25, 0); q.klot('pors', 0x9c9182, r * 1.15, 0, -l * .5, 0); q.cyl('pors', 0xcabfae, r * .85, r * .75, l * .5, 0, -l * .75, 0); if (fot) q.klot('matt', 0x120c0b, .05, 0, -l, .03, [.9, .75, 1.5]); else { q.klot('pors', 0xcabfae, .032, 0, -l, 0); for (let i = -1.5; i < 2; i++) q.cyl('pors', 0xcabfae, .0075, .004, .1, i * .015, -l - .06, .006, [.12, 0, i * .12]); } q.ut(p); k.add(p); return p; };
  const u = g.userData; u.k = k; u.ben = [lem(-.08, .4, .37, .034, 1), lem(.08, .4, .37, .034, 1)]; u.arm = [lem(-.125, .91, .46, .026), lem(.125, .91, .46, .026)];
  const hv = u.huvud = huvud({ r: .15, har: 0x15100f, typ: 'ninni', lockar: false, stirr: true, oga: 0xfff4d8 }); hv.position.y = 1.16; k.add(hv); g.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
  u.min = t => { hv.userData.ansikte.material = ansikte(t); };
  u.pose = (n, near = 0) => { const [a, b] = u.arm, [c, d] = u.ben; k.position.set(0, 0, 0); k.rotation.set(0, 0, 0); hv.rotation.set(0, 0, 0); c.rotation.set(0, 0, 0); d.rotation.set(0, 0, 0); a.rotation.set(0, 0, -.12); b.rotation.set(0, 0, .12);
    if (n === 1) { b.rotation.set(-1.5, 0, .1); c.rotation.x = -.35; d.rotation.x = .3; k.rotation.x = .1; } if (n === 2) { hv.rotation.z = .62; a.rotation.set(-.2, 0, -.3); } if (n === 3) { a.rotation.set(-1.65, .2, 0); b.rotation.set(-1.45, -.2, 0); c.rotation.x = .4; d.rotation.x = -.45; k.rotation.x = .2; } if (n === 4) { k.rotation.x = 1.12; k.position.set(0, -.22, -.35); a.rotation.x = -1.5; b.rotation.x = -.8; c.rotation.x = -.2; d.rotation.x = .5; hv.rotation.x = -.95; } if (n === 5) { hv.rotation.z = -.4; a.rotation.set(-2.6, 0, -.3); } hv.rotation.z += near * .2; };
  u.pose(0); return g;
}
/* medspelaren: ett barn i regnjacka med lampa */
export function kompis() { const g = new T.Group(), h = new Hog(); kjol(h, 0x8a6a1e, .5, 1.12, .27, .12, 7); h.cyl('matt', 0x15191f, .07, .06, .5, -.09, .25, 0); h.cyl('matt', 0x15191f, .07, .06, .5, .09, .25, 0); h.add('matt', new T.CapsuleGeometry(.055, .36, 4, 8), 0x8a6a1e, [-.2, .92, .06], [-.3, 0, -.2]); h.add('matt', new T.CapsuleGeometry(.055, .3, 4, 8), 0x8a6a1e, [.18, .98, -.14], [1.2, 0, .1]); h.klot('matt', 0x8a6a1e, .165, 0, 1.31, .02, [1, 1.08, 1]); h.klot('matt', 0x050404, .13, 0, 1.3, -.055, [.9, 1, .9]); h.cyl('metall', 0x444444, .03, .04, .16, .19, 1.0, -.36, [Math.PI / 2, 0, 0]); h.ut(g); return g; }

/* ---------- dolda ledtrådar, syns bara i blått ljus ---------- */
const lm = (map) => new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, uniforms: { map: { value: map }, ...envU }, vertexShader: 'varying vec2 u;varying vec3 w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}', fragmentShader: 'uniform sampler2D map;uniform vec3 lp,ld;uniform float on,tid;varying vec2 u;varying vec3 w;void main(){float c=dot(normalize(w-lp),ld);float a=smoothstep(.885,.955,c)*on*texture2D(map,u).a;a*=.86+.14*sin(tid*7.+u.x*9.);gl_FragColor=vec4(vec3(.42,.86,1.)*a*1.5,a);}' });
const hand = s => `${s}px "Reenie Beanie","Caveat","Comic Sans MS",cursive`;
export function ledtrad(rita, w = .9, h = .6) { const c = cv(512, 512 * h / w | 0, (g, W, HH) => { g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#fff'; g.shadowBlur = 7; rita(g, W, HH); }); const m = new T.Mesh(new T.PlaneGeometry(w, h), lm(tex(c, 0, 0, false))); m.renderOrder = 5; return m; }
export const skrift = (txt, s = 96) => (g, W, HH) => { g.font = hand(s); const ord = txt.split(' '), rad = []; let r = ''; for (const o of ord) { if (g.measureText(r + ' ' + o).width > W * .94 && r) { rad.push(r); r = o; } else r = r ? r + ' ' + o : o; } rad.push(r); g.lineWidth = 3.5; g.strokeStyle = '#fff'; rad.forEach((t, i) => { const y = HH / 2 + (i - (rad.length - 1) / 2) * s * .82; g.fillText(t, W / 2, y); g.strokeText(t, W / 2, y); }); };

/* ---------- rumsskal ---------- */
export const VAGG = { N: [0, -H, 0], S: [0, H, Math.PI], E: [H, 0, -Math.PI / 2], W: [-H, 0, Math.PI / 2] };
export const pa = (v, u, y, ut = 0) => { const [x, z, r] = VAGG[v]; return { p: [x + Math.cos(r) * u + Math.sin(r) * ut, y, z - Math.sin(r) * u + Math.cos(r) * ut], r }; };
const TEMA = [
  { b: '#5b2f2c', m: '#7d4a35', t: 'rand' }, { b: '#4a5046', m: '#2f342d', t: 'ruta' }, { b: '#5d6f73', m: '#8c7f78', t: 'blom' }, { b: '#54502f', m: '#7e7440', t: 'blom' }, { b: '#3b332d', m: '#1a1512', t: 'plat' }];
let golvT, takT; const tapT = [];
const etikett = (txt, w, h, fs = 60, bg = '#c9b98f', fg = '#2a1a10') => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshStandardMaterial({ map: tex(cv(512, 512 * h / w | 0, (g, W, HH) => { g.fillStyle = bg; g.fillRect(0, 0, W, HH); smuts(g, W, HH, 7, .5); g.strokeStyle = fg; g.lineWidth = 6; g.strokeRect(10, 10, W - 20, HH - 20); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${fs}px "IM Fell DW Pica SC","Times New Roman",serif`; txt.split('\n').forEach((t, i, a) => g.fillText(t, W / 2, HH / 2 + (i - (a.length - 1) / 2) * fs * 1.05)); })), roughness: .9 })); m.receiveShadow = true; return m; };
const formplatta = (f, w, bg = '#8d7338', fg = '#1c120a') => new T.Mesh(new T.PlaneGeometry(w, w), new T.MeshStandardMaterial({ map: tex(cv(256, 256, (g) => { g.fillStyle = bg; g.fillRect(0, 0, 256, 256); smuts(g, 256, 256, 5, .5); g.fillStyle = fg; ritaForm(g, f, 128, 128, 88); })), roughness: .6, metalness: .3 }));
const osynlig = new T.MeshBasicMaterial({ visible: false });
export const DJUR = ['HÄSTEN', 'SVANEN', 'BJÖRNEN', 'KATTEN'];
export const OGA = ['bla', 'gron', 'brun', 'rod', 'gul'];
export const OGATXT = { bla: 'som havet', gron: 'som mossan', brun: 'som jorden', rod: 'som elden', gul: 'som solrosen' };
export const NAMN = ['AGNES', 'BLENDA', 'CORA'];

export function byggRum(i, S) {
  material(); const gr = new T.Group(), hog = new Hog(), r = rng(S.seed + i * 991), R = { gr, i, led: [], akt: [], paneler: {}, huv: [], skap: [], upd: [] }, tm = TEMA[i];
  golvT ||= tex(golvC(), 1.6, 1.6); takT ||= tex(cv(512, 512, (g, w, h) => { g.fillStyle = '#4a443b'; g.fillRect(0, 0, w, h); smuts(g, w, h, 50, .7); }), 2, 2); tapT[i] ||= tex(tapet(tm.b, tm.m, tm.t), 2.4, 1);
  const wm = new T.MeshStandardMaterial({ map: tapT[i], bumpMap: tapT[i], bumpScale: 1.2, roughness: .88 });
  const plan = (w, h, m, p, rot) => { const q = new T.Mesh(new T.PlaneGeometry(w, h), m); q.position.set(...p); q.rotation.set(...rot); q.receiveShadow = true; gr.add(q); return q; };
  plan(2 * H, 2 * H, new T.MeshStandardMaterial({ map: golvT, bumpMap: golvT, bumpScale: 2, roughness: .62 }), [0, 0, 0], [-Math.PI / 2, 0, 0]); plan(2 * H, 2 * H, new T.MeshStandardMaterial({ map: takT, roughness: 1 }), [0, TAK, 0], [Math.PI / 2, 0, 0]);
  for (const v in VAGG) { const q = pa(v, 0, TAK / 2); plan(2 * H, TAK, wm, q.p, [0, q.r, 0]); hog.vid(mtx(pa(v, 0, 0).p, [0, q.r, 0]), () => { hog.lada('tra', 0x2a1a11, 2 * H, .22, .05, 0, .11, .02); hog.lada('tra', 0x2a1a11, 2 * H, .06, .06, 0, i === 4 ? 1.5 : 1.02, .02); hog.lada('tra', 0x2a1a11, 2 * H, .12, .1, 0, TAK - .06, .03); if (i !== 4) for (let x = -3; x <= 3; x += 1) hog.lada('tra', 0x322015, .07, .84, .035, x, .6, .015); }); }
  const mot = (v, u, y, ut, f) => { const q = pa(v, u, y, ut); hog.vid(mtx(q.p, [0, q.r, 0]), f); };
  const satt = (m, v, u, y, ut = .02) => { const q = pa(v, u, y, ut); m.position.set(...q.p); m.rotation.y = q.r; gr.add(m); return m; };
  const tryck = (w, h, d, v, u, y, ut, data) => { const m = satt(new T.Mesh(new T.BoxGeometry(w, h, d), osynlig), v, u, y, ut); m.userData = data; R.akt.push(m); return m; };
  const panel = (id, v, u, y, w, h, o = {}) => { const q = pa(v, u, y, .06); R.paneler[id] = { id, p: q.p, n: [Math.sin(q.r), 0, Math.cos(q.r)], w, h, ...o }; };
  const ram = (v, u, y, w, h) => mot(v, u, y, .025, () => { for (const s of [-1, 1]) { hog.lada('tra', 0x5a4322, w + .14, .08, .05, 0, s * (h / 2 + .03), 0); hog.lada('tra', 0x5a4322, .08, h + .14, .05, s * (w / 2 + .03), 0, 0); } hog.lada('matt', 0x1b1612, w, h, .01, 0, 0, -.01); });
  const led = (rita, v, u, y, w = .86, h = .6, utanram) => { const m = ledtrad(rita, w, h); if (v === 'T') { m.position.set(u, TAK - .02, y); m.rotation.set(Math.PI / 2, 0, 0); gr.add(m); } else { if (!utanram) ram(v, u, y, w, h); satt(m, v, u, y, .035); } R.led.push(m); return m; };
  const doc = (p, ry, s, o) => { const h = docka(hog, gr, mtx(p, [0, ry, 0], s), o); R.huv.push(h); return h; };
  const slump = (o = {}) => ({ klanning: [0x5a2328, 0x2f4238, 0x6b5a38, 0x2f3650, 0x7a6a62][r() * 5 | 0], har: [0x1a110c, 0x4a2c16, 0xa8884e, 0x5e2712][r() * 4 | 0], oga: [0x3f6fae, 0x3a7a46, 0x6a431f][r() * 3 | 0], rosett: r() > .5 ? 0x6b1d22 : 0, hatt: 0, lockar: r() > .35, ...o });
  const hylla = (v, u, y, w) => mot(v, u, y, .16, () => { hog.lada('tra', 0x3c2617, w, .035, .3, 0, 0, 0); for (const s of [-1, 1]) hog.lada('tra', 0x3c2617, .03, .18, .24, s * (w / 2 - .1), -.1, -.02); });

  // dörr ut, alltid mot norr
  const dv = new T.Group(); dv.position.set(-.5, 0, -H + .05); gr.add(dv); R.dorr = dv; { const d = new Hog(); d.lada('tra', 0x2c1a10, 1, 2.1, .06, .5, 1.05, 0); for (const y of [.55, 1.5]) for (const x of [.27, .73]) { d.lada('tra', 0x3d2718, .34, .74, .03, x, y, .035); d.lada('tra', 0x22130b, .24, .62, .035, x, y, .038); } d.klot('metall', 0xa8883a, .04, .9, 1.02, .09); d.ut(dv); }
  mot('N', 0, 0, .04, () => { hog.lada('tra', 0x1f130b, .12, 2.2, .12, -.57, 1.1, 0); hog.lada('tra', 0x1f130b, .12, 2.2, .12, .57, 1.1, 0); hog.lada('tra', 0x1f130b, 1.3, .14, .14, 0, 2.2, 0); });
  R.ljus = plan(1, 2.1, new T.MeshBasicMaterial({ color: 0x000000 }), [0, 1.05, -H + .02], [0, 0, 0]);
  const sk = etikett(i === 4 ? 'UTGÅNG' : 'NÄSTA SAL', .8, .18, 68, '#1c1210', '#b58f45'); satt(sk, 'N', 0, 2.42, .03);

  // tre dockskåp mot väster, där tar Ninni sina fångar
  for (let k = 0; k < 3; k++) { const z = [-1.7, 0, 1.7][k], g = new T.Group(), h = new Hog(); g.position.set(-H + .32, 0, z); g.rotation.y = Math.PI / 2; h.lada('tra', 0x2b190f, .95, 2.05, .5, 0, 1.03, -.04); h.lada('tra', 0x3a2415, 1.05, .1, .62, 0, 2.1, 0); h.lada('tra', 0x3a2415, 1.05, .12, .62, 0, .06, 0); h.lada('tra', 0x45301c, .82, 1.8, .04, 0, 1.03, .24); h.lada('matt', 0x050303, .34, .42, .03, 0, 1.45, .256); for (let j = -1; j < 2; j++) h.lada('metall', 0x6a5a36, .018, .42, .02, j * .1, 1.45, .28); h.klot('metall', 0xa8883a, .035, .32, 1.02, .29); h.ut(g); const et = etikett(['I', 'II', 'III'][k], .2, .14, 200); et.position.set(0, 1.86, .27); g.add(et); gr.add(g); R.skap.push(g); const b = new T.Mesh(new T.BoxGeometry(1, 2.1, .6), osynlig); b.position.y = 1.05; b.userData = { hall: 'skap' + k }; g.add(b); R.akt.push(b); }

  // damm i luften
  { const n = 160, a = new Float32Array(n * 3); for (let k = 0; k < n; k++) { const v = r() * 6.283, q = 1.7 + r() * 1.8; a[k * 3] = Math.cos(v) * q; a[k * 3 + 1] = r() * 3; a[k * 3 + 2] = Math.sin(v) * q; } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); const m = new T.Points(g, new T.PointsMaterial({ size: .011, color: 0x9a8c74, transparent: true, opacity: .35, depthWrite: false })); gr.add(m); R.upd.push((s, dt, t) => { m.position.y = Math.sin(t * .2) * .12; m.rotation.y = t * .01; }); }

  [rum1, rum2, rum3, rum4, rum5][i]();
  hog.ut(gr); return R;

  /* 1. ENTRÉN: kodlås med fyra siffror */
  function rum1() {
    const ord = S.p.ord;
    mot('N', 1.55, 1.35, .06, () => { hog.lada('metall', 0x5a4a2c, .98, .66, .1, 0, 0, 0); hog.lada('metall', 0x2c2418, .9, .3, .03, 0, -.04, .05); });
    panel('las', 'N', 1.55, 1.35, 1.02, .72, { knapp: 'Dra i spaken', k: 'dra' });
    const sif = [], st = Array.from({ length: 10 }, (_, n) => tex(cv(128, 192, (g) => { const q = g.createLinearGradient(0, 0, 0, 192); q.addColorStop(0, '#3a3022'); q.addColorStop(.5, '#e3d6b4'); q.addColorStop(1, '#3a3022'); g.fillStyle = q; g.fillRect(0, 0, 128, 192); g.fillStyle = '#1a0f08'; g.font = '130px "IM Fell DW Pica SC",serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, 64, 100); })));
    for (let k = 0; k < 4; k++) { const u = 1.55 + (k - 1.5) * .22; satt(formplatta(ord[k], .15), 'N', u, 1.57, .115); const m = satt(new T.Mesh(new T.PlaneGeometry(.17, .25), new T.MeshStandardMaterial({ map: st[0], roughness: .5 })), 'N', u, 1.31, .135); sif.push(m); tryck(.21, .16, .06, 'N', u, 1.39, .16, { panel: 'las', k: 'upp' + k }); tryck(.21, .16, .06, 'N', u, 1.22, .16, { panel: 'las', k: 'ned' + k }); }
    R.upd.push(s => sif.forEach((m, k) => { const t = st[s.p.set[k]]; if (m.material.map !== t) m.material.map = t; }));
    const pl = blanda([['E', -2.2, 1.75], ['S', -2.4, 1.85], ['E', 2.55, 1.8], ['N', -1.9, 1.75], ['T', .9, 1.3], ['S', .1, 2.1]], r); ord.forEach((f, k) => { const [v, u, y] = pl[k]; led((g, W, HH) => { ritaForm(g, f, W * .28, HH / 2, HH * .27); g.font = hand(250); g.fillText(S.p.dig[f], W * .72, HH * .52); }, v, u, y, .8, .56); }); pl.slice(4).forEach(([v, u, y]) => { if (v !== 'T') ram(v, u, y, .8, .56); });
    mot('S', 1.6, 0, .8, () => { hog.lada('tra', 0x3a2416, 2.4, 1.0, .5, 0, .5, 0); hog.lada('tra', 0x55371f, 2.55, .06, .62, 0, 1.02, 0); hog.lada('metall', 0x6b5526, .42, .3, .32, -.6, 1.2, 0); hog.lada('metall', 0x8a7034, .36, .14, .04, -.6, 1.42, -.05, [-.3, 0, 0]); });
    satt(etikett('MADAME ROSAS\nDOCKMUSEUM', 1.5, .62, 58, '#7c2a22', '#e3cd95'), 'N', 0, 2.78, .06).scale.set(.95, .8, 1); satt(etikett('STÄNGT\nFÖR ALLTID', .5, .66, 104), 'E', -.85, 1.8, .02).rotation.z = .07; satt(etikett('Rör ej\ndockorna.\nDe minns.', .5, .6, 96), 'S', 2.7, 1.9, .02).rotation.z = -.05;
    mot('E', .9, 0, .3, () => { hog.lada('tra', 0x2f1d12, 1.7, .7, .5, 0, .35, 0); }); for (let k = 0; k < 4; k++) doc([H - .3, .7, .3 + k * .4], -Math.PI / 2 + (r() - .5) * .3, .78, slump({ sitt: true, hatt: k === 2 ? 0x3a2a22 : 0 }));
    hog.cyl('metall', 0x7a6430, .02, .02, .7, 0, TAK - .35, 0); hog.add('metall', new T.TorusGeometry(.45, .025, 8, 30), 0x7a6430, [0, 2.4, 0], [Math.PI / 2, 0, 0]); for (let k = 0; k < 6; k++) hog.cyl('pors', 0xd8ceb0, .02, .022, .13, Math.cos(k) * .45, 2.47, Math.sin(k) * .45);
    doc([-2.9, 0, -3.15], .5, 1.25, slump({ sitt: false })); 
  }
  /* 2. VERKSTADEN: ge tre dockor rätt ögon */
  function rum2() {
   
    mot('E', 0, 0, .45, () => { hog.lada('tra', 0x4a3019, 3, .08, .85, 0, .95, 0); for (const x of [-1.4, 1.4]) for (const z of [-.35, .35]) hog.lada('tra', 0x382312, .09, .95, .09, x, .47, z); hog.lada('tra', 0x382312, 2.9, .04, .7, 0, .3, 0); hog.cyl('metall', 0x77705f, .02, .02, .34, 1.2, 1.01, .22, [0, 0, 1.57]); hog.lada('tra', 0x6d4323, .1, .06, .22, -1.2, 1.02, .2, [0, .5, 0]); });
    panel('ogon', 'E', 0, 1.33, 1.75, .92, { knapp: 'Väck dem', k: 'vack', ut: .45 }); R.paneler.ogon.p[0] -= .42; const par = [];
    for (let k = 0; k < 3; k++) { const u = (k - 1) * .56, h = huvud({ r: .19, har: [0x1a110c, 0xa8884e, 0x5e2712][k], ogon: false, rosett: [0, 0x6b1d22, 0x2f4238][k] }), q = pa('E', u, 1.3, .52); h.position.set(...q.p); h.rotation.y = q.r; gr.add(h); mot('E', u, 1.03, .52, () => { hog.cyl('tra', 0x2d1b0f, .05, .13, .1, 0, 0, 0); }); const hal = []; for (const s of [-1, 1]) { const o = ogonklot(.043, 0xffffff); o.position.set(s * .064, .012, .146); h.add(o); const v = new T.Mesh(new T.CircleGeometry(.04, 18), new T.MeshBasicMaterial({ color: 0x020101 })); v.position.set(s * .064, .012, .174); v.rotation.y = s * .3; h.add(v); hal.push([o, v]); } par.push([hal, h]); satt(etikett(NAMN[k], .34, .11, 92), 'E', u, .955, .9); tryck(.5, .62, .4, 'E', u, 1.32, .55, { panel: 'ogon', k: 'oga' + k }); }
    R.upd.push((s, dt, t) => par.forEach(([hal, h], k) => { const v = s.p.set[k]; hal.forEach(([o, hl]) => { o.visible = v > 0; hl.visible = v === 0; if (v) { const c = OGON[OGA[v - 1]]; o.userData.iris.material.color.set(c); o.userData.iris.material.emissive.set(c); o.userData.iris.material.emissiveIntensity = s.phase === 'open' ? 1.6 : .15; } }); h.rotation.z = s.phase === 'open' ? Math.sin(t * 30) * .06 : 0; }));
    const pl = blanda([['N', -1.9, 1.75], ['N', 1.9, 1.75], ['S', -1.1, 1.9], ['S', 1.5, 1.85], ['T', .5, -1.4], ['E', -2.75, 1.9]], r); NAMN.forEach((n, k) => { const [v, u, y] = pl[k]; led(skrift(n[0] + n.slice(1).toLowerCase() + (n.endsWith('S') ? '' : 's') + ' ögon är ' + OGATXT[OGA[S.p.sol[k]]], 118), v, u, y, .95, .62); }); pl.slice(3).forEach(([v, u, y]) => { if (v !== 'T') ram(v, u, y, .8, .56); });
    hylla('E', 0, 2.15, 2.6); for (let k = 0; k < 5; k++) { const h = huvud({ ...slump(), r: .12, ogon: k % 2 === 0, skalle: k !== 3 }), q = pa('E', (k - 2) * .5, 2.31, .18); h.position.set(...q.p); h.userData.y0 = q.r; h.userData.dy = 0; h.rotation.y = q.r; gr.add(h); R.huv.push(h); }
    for (let k = 0; k < 9; k++) { const x = -1.8 + r() * 3.8, z = -2 + r() * 4, l = .3 + r() * .4; if (Math.abs(x) < 1 && Math.abs(z) < .5) continue; hog.cyl('matt', 0x8a7f6a, .004, .004, l, x, TAK - l / 2, z); const arm = k % 2; hog.cyl('pors', 0xd6c4b1, .035, .026, .26, x, TAK - l - .13, z); hog.klot('pors', 0xd6c4b1, .04, x, TAK - l - .28, z + (arm ? 0 : .03), [1, 1, arm ? 1 : 1.7]); }
    mot('S', .4, 0, .4, () => { hog.lada('tra', 0x35210f, 1.6, .75, .6, 1.8, .37, 0); hog.lada('tra', 0x35210f, 1.2, .5, .6, -2.4, .25, 0); }); doc([-1.95, .75, 3.1], Math.PI - .2, .9, slump({ sitt: true })); doc([-2.5, .75, 3.15], Math.PI, .8, slump({ sitt: true, hatt: 0x2a2030 }));
    satt(etikett('LAGNING\n& NYA ÖGON', .8, .44, 66, '#23302a', '#c4b27c'), 'S', .2, 2.55, .03);
  }
  /* 3. BARNKAMMAREN: speldosan söver, klockorna ska ringa i rätt ordning */
  function rum3() {
   
    const kl = []; mot('E', 0, 1.35, .1, () => { hog.lada('tra', 0x4a3019, 2.2, .1, .14, 0, .5, .05); hog.lada('tra', 0x4a3019, 2.2, .06, .3, 0, -.5, .1); });
    panel('klockor', 'E', 0, 1.35, 2.15, 1.05, {}); const ordn = S.p.lay;
    for (let k = 0; k < 5; k++) { const u = (k - 2) * .4, g = new T.Group(), h = new Hog(), q = pa('E', u, 1.8, .16); g.position.set(...q.p); g.rotation.y = q.r; h.cyl('metall', 0x8a7034, .006, .006, .16, 0, -.08, 0); h.add('metall', new T.LatheGeometry([[0, 0], [.05, -.01], [.07, -.06], [.08, -.14], [.12, -.2], [.125, -.22]].map(a => new T.Vector2(...a)), 22), 0xb8923c, [0, -.14, 0]); h.klot('metall', 0x3a2c18, .028, 0, -.37, 0); h.ut(g); gr.add(g); g.traverse(o => o.isMesh && (o.material.side = T.DoubleSide)); kl.push(g); satt(formplatta(ordn[k], .24), 'E', u, 1.08, .14); tryck(.38, .95, .2, 'E', u, 1.4, .2, { panel: 'klockor', k: 'kl' + k }); }
    R.klockor = kl; R.upd.push((s, dt, t) => kl.forEach((g, k) => { g.userData.sv = Math.max(0, (g.userData.sv || 0) - dt * .7); g.rotation.z = Math.sin(t * 9) * .35 * g.userData.sv; }));
    // speldosa på pelare
    const sx = -1.75, sz = -2.75; R.dosa = [sx, 1.15, sz]; hog.cyl('tra', 0x3a2415, .16, .24, .9, sx, .45, sz); hog.lada('tra', 0x5a1f22, .44, .26, .34, sx, 1.04, sz, [0, .5, 0]); hog.lada('metall', 0xa8883a, .47, .02, .37, sx, 1.18, sz, [0, .5, 0]);
    const ball = new T.Group(); { const h = new Hog(); kjol(h, 0xb58a90, .1, .22, .1, .03, 8); h.cyl('pors', 0xe0cdbb, .008, .008, .1, 0, .05, 0); h.klot('pors', 0xe0cdbb, .032, 0, .27, 0); h.klot('har', 0x2a160c, .034, 0, .282, -.008); h.ut(ball); } ball.position.set(sx, 1.19, sz); gr.add(ball); const vev = new T.Group(); { const h = new Hog(); h.cyl('metall', 0xb8923c, .012, .012, .12, 0, .06, 0); h.cyl('metall', 0xb8923c, .012, .012, .12, .06, .12, 0, [0, 0, 1.57]); h.klot('matt', 0x201008, .028, .12, .15, 0); h.ut(vev); } vev.position.set(sx + .22, 1.04, sz + .1); vev.rotation.z = -1.57; const vh = new T.Group(); gr.add(vh); vh.add(vev);
    const b = new T.Mesh(new T.BoxGeometry(.75, .8, .7), osynlig); b.position.set(sx, 1.2, sz); b.userData = { hall: 'vev' }; gr.add(b); R.akt.push(b); R.upd.push((s, dt) => { const f = Math.min(1, s.p.sl / 4); ball.rotation.y += dt * 3 * f; if (s.p.vev) vev.rotation.x += dt * 9; });
    const pl = blanda([['N', 1.75, 1.75], ['N', 2.95, 1.75], ['S', -2.6, 1.95], ['S', 0, 2.1], ['S', 2.6, 1.95], ['T', 0, .9], ['T', 1.6, -1.5], ['E', -2.5, 1.8], ['E', 2.4, 1.8]], r); S.p.ord.forEach((f, k) => { const [v, u, y] = pl[k]; led((g, W, HH) => { g.font = hand(230); g.fillText((k + 1) + '.', W * .27, HH * .52); ritaForm(g, f, W * .68, HH / 2, HH * .3); }, v, u, y, .74, .54); });
    for (const x of [-2.5, -1.25, 1.25, 2.5]) { hog.lada('tra', 0x4d4436, .85, .3, 1.5, x, .25, H - .8); hog.lada('tyg', 0xa89f8c, .8, .14, 1.4, x, .46, H - .8); hog.lada('tra', 0x4d4436, .85, .9, .06, x, .5, H - .05); hog.add('tyg', new T.SphereGeometry(.25, 14, 10), 0xbdb49e, [x, .58, H - .35], [0, 0, 0], [1.2, .4, .7]); doc([x, .52, H - .62], Math.PI + (r() - .5) * .5, .95, slump({ sitt: true, klanning: [0x8f8878, 0x8a9296, 0x94807c][r() * 3 | 0] })); }
    const mob = new T.Group(); { const h = new Hog(); h.lada('tra', 0x5a4322, .9, .02, .02, 0, 0, 0); h.lada('tra', 0x5a4322, .02, .02, .9, 0, 0, 0); for (const [x, z] of [[.44, 0], [-.44, 0], [0, .44], [0, -.44]]) { h.cyl('matt', 0x888070, .003, .003, .3, x, -.15, z); h.klot('tyg', 0x9a8c58, .07, x, -.35, z, [1, 1.2, .5]); } h.ut(mob); } mob.position.set(0, TAK - .4, 0); gr.add(mob); R.upd.push((s, dt) => { mob.rotation.y += dt * .3; });
    doc([2.6, 0, -2.9], -.7, 1.2, slump({}));
  }
  /* 4. TEBJUDNINGEN: vilken docka har nyckeln */
  function rum4() {
   
    const ra = 1.75, bord = new T.RingGeometry(ra - .22, ra + .24, 40, 1, .28, Math.PI - .56); bord.rotateX(-Math.PI / 2); hog.add('tyg', bord, 0xb8ae98, [0, .78, 0]); const kant = new T.CylinderGeometry(ra - .22, ra - .22, .4, 40, 1, true, Math.PI / 2 + .28, Math.PI - .56); hog.add('tyg', kant, 0x9d937e, [0, .58, 0]);
    const HK = [0x7d1a1e, 0x24542f, 0xb08a1e], AN = [-68, -41, -14, 14, 41, 68]; R.gaster = [];
    S.p.g.forEach((d, k) => { const a = AN[k] * Math.PI / 180, x = Math.sin(a) * 2.35, z = -Math.cos(a) * 2.35, ry = -a; hog.vid(mtx([x, 0, z], [0, ry, 0]), () => { hog.lada('tra', 0x33200f, .5, .06, .48, 0, .55, 0); hog.lada('tra', 0x33200f, .5, .75, .05, 0, .95, -.24); for (const sx of [-.2, .2]) for (const sz of [-.2, .2]) hog.lada('tra', 0x33200f, .05, .55, .05, sx, .27, sz); }); const h = docka(hog, gr, mtx([x, .58, z], [0, ry, 0], 1.2), { sitt: true, klanning: HK[d.k], har: d.h ? 0xc9a85c : 0x140c09, hatt: d.t ? 0x4a3b52 : 0, lockar: true, oga: 0x4a5a6a }); h.userData.gast = k; R.huv.push(h); R.gaster.push(h);
      const c = [Math.sin(a) * ra, .8, -Math.cos(a) * ra]; hog.cyl('pors', 0xddd5c4, .085, .06, .015, c[0], c[1], c[2]); hog.cyl('pors', 0xddd5c4, .05, .032, .06, c[0], c[1] + .04, c[2]);
      const n = [-Math.sin(a), 0, Math.cos(a)]; R.paneler['gast' + k] = { id: 'gast' + k, p: [x + n[0] * .1, 1.26, z + n[2] * .1], n, w: .55, h: .95, knapp: 'Ta nyckeln från henne', k: 'ta' + k }; const b = new T.Mesh(new T.BoxGeometry(.6, 1.2, .5), osynlig); b.position.set(x, 1.1, z); b.rotation.y = ry; b.userData = { panel: 'gast' + k, k: null }; gr.add(b); R.akt.push(b); });
    const pl = blanda([['S', -2.2, 1.85], ['S', 0, 1.95], ['S', 2.3, 1.85], ['E', 1.9, 1.8], ['T', -1.2, .5], ['T', 1.3, .7]], r); S.p.led.forEach((t, k) => { const [v, u, y] = pl[k]; led(skrift(t, 112), v, u, y, 1.05, .68); }); pl.slice(S.p.led.length).forEach(([v, u, y]) => { if (v !== 'T') ram(v, u, y, .8, .56); });
    hog.cyl('metall', 0x7a6430, .02, .02, .6, 0, TAK - .3, -1.7); for (let k = 0; k < 8; k++) { const a = k * .785; hog.cyl('metall', 0x7a6430, .012, .012, .5, Math.cos(a) * .25, 2.48, -1.7 + Math.sin(a) * .25, [Math.sin(a) * 1.4, 0, -Math.cos(a) * 1.4]); hog.cyl('pors', 0xd8ceb0, .018, .02, .14, Math.cos(a) * .5, 2.6, -1.7 + Math.sin(a) * .5); }
    mot('S', 0, 0, .3, () => { hog.lada('tra', 0x35210f, 2.4, .95, .45, 0, .47, 0); for (let k = 0; k < 5; k++) hog.cyl('pors', 0xcfc6b2, .1, .07, .02 + k * .01, -.9 + k * .45, .97, 0); });
  }
  /* 5. MASKINRUMMET: fyra spakar och till sist dörren */
  function rum5() {
   
    const sp = [], pos = [['N', -2.2], ['N', 2.3], ['E', .6], ['S', 1.7]]; pos.forEach(([v, u], k) => { mot(v, u, 1.3, .06, () => { hog.lada('metall', 0x3c3a38, .46, .7, .1, 0, 0, 0); hog.lada('matt', 0x080606, .07, .46, .02, 0, .04, .055); }); satt(etikett(DJUR[k], .44, .14, 96), v, u, 1.76, .07); const g = new T.Group(), h = new Hog(); h.cyl('metall', 0x8a8478, .018, .018, .34, 0, .17, 0); h.klot('matt', 0x8a1a18, .05, 0, .36, 0); h.ut(g); const q = pa(v, u, 1.32, .1); g.position.set(...q.p); g.rotation.order = 'YXZ'; g.rotation.y = q.r; g.rotation.x = .5; gr.add(g); sp.push(g); panel('spak' + k, v, u, 1.36, .75, 1.0, { knapp: 'Dra ner spaken', k: 'sp' + k }); tryck(.6, 1.1, .4, v, u, 1.4, .15, { panel: 'spak' + k, k: 'sp' + k }); });
    R.upd.push((s, dt) => sp.forEach((g, k) => { const m = s.p.ner.includes(k) ? 2.4 : .5; g.rotation.x += (m - g.rotation.x) * Math.min(1, dt * 10); }));
    // handtagen vid dörren
    const hj = []; [-1.1, 1.1].forEach((u, k) => { const g = new T.Group(), h = new Hog(); h.add('metall', new T.TorusGeometry(.2, .024, 8, 28), 0xa02a22); for (let a = 0; a < 3; a++) h.cyl('metall', 0x9a2820, .016, .016, .4, 0, 0, 0, [0, 0, a * 1.047]); h.klot('metall', 0x55504a, .045, 0, 0, .02); h.ut(g); satt(g, 'N', u, 1.2, .16); hog.add('metall', new T.CylinderGeometry(.05, .05, .16, 12), 0x55504a, [u, 1.2, -H + .08], [1.57, 0, 0]); hj.push(g); tryck(.6, .7, .4, 'N', u, 1.2, .2, { hall: 'hjul' + k }); const l = new T.Mesh(new T.SphereGeometry(.035, 12, 10), new T.MeshBasicMaterial({ color: 0x200504 })); satt(l, 'N', u, 1.52, .06); hj[k].userData.l = l; });
    R.upd.push((s, dt) => hj.forEach((g, k) => { g.rotation.z = s.p.h * 9 * (k ? -1 : 1); g.userData.l.material.color.set(s.p.ner.length === 4 ? 0x35c04a : 0x3a0705); }));
    const kugg = (x, y, z, rad, n, ax, v) => { const g = new T.Group(), h = new Hog(); h.cyl('metall', 0x5c5348, rad, rad, .08, 0, 0, 0, [1.57, 0, 0], 28); h.cyl('metall', 0x2b2622, rad * .7, rad * .7, .1, 0, 0, 0, [1.57, 0, 0], 28); h.cyl('metall', 0x7a6a50, rad * .2, rad * .2, .16, 0, 0, 0, [1.57, 0, 0]); for (let k = 0; k < n; k++) { const a = k / n * 6.283; h.lada('metall', 0x5c5348, rad * .16, rad * .2, .08, Math.cos(a) * rad * 1.05, Math.sin(a) * rad * 1.05, 0, [0, 0, a - 1.57]); } h.ut(g); const o = new T.Group(); o.position.set(x, y, z); o.rotation.y = ax; o.add(g); gr.add(o); R.upd.push((s, dt) => { g.rotation.z += v * dt * (1 - s.p.ner.length * .22); }); };
    kugg(H - .12, 2.25, -1.4, .62, 16, -1.57, .5); kugg(H - .14, 1.35, -2.1, .42, 11, -1.57, -.73); kugg(-1.05, 2.4, H - .12, .55, 14, Math.PI, .55); kugg(H - .12, 2.35, 2.6, .5, 13, -1.57, .6);
    for (const z of [-2.8, 2.4]) hog.cyl('metall', 0x4a3f34, .07, .07, 7.2, 0, 2.85, z, [0, 0, 1.57]); hog.cyl('metall', 0x4a3f34, .055, .055, 3.1, 3.3, 1.5, -3.2);
    const pl = blanda([['S', -2.4, 1.9], ['N', 0, 2.72], ['E', 2.5, 1.35], ['T', 0, .2], ['T', 1.7, 1.4], ['E', -.7, 1.3], ['S', .4, 1.2]], r); S.p.led.forEach((t, k) => { const [v, u, y] = pl[k]; led(skrift(t, 104), v, u, y, 1.05, v === 'N' ? .5 : .66, v === 'N'); });
    for (const [x, z, q] of [[-1.7, 3.2, 3.3], [.7, 3.25, 3], [2.9, -.6, -1.5]]) doc([x, 0, z], q, 1.15, slump({ sitt: r() > .5 }));
    for (let k = 0; k < 7; k++) { const x = -2 + r() * 4.4, z = -2.4 + r() * 5; if (Math.hypot(x, z) < 1.4) continue; const l = .5 + r() * .5; for (let j = 0; j < l * 12; j++) hog.add('metall', new T.TorusGeometry(.028, .008, 5, 10), 0x554b40, [x, TAK - j * .08, z], [0, j % 2 * 1.57, 0], [.7, 1.3, 1]); }
  }
}
export function slang(gr) { gr.traverse(o => { if (o.geometry && o.geometry !== ogonGeo) o.geometry.dispose(); if (o.material && !Object.values(M).includes(o.material) && !Object.values(ansC).includes(o.material)) { if (o.material.map && o.material.map !== golvT && o.material.map !== takT && !tapT.includes(o.material.map)) o.material.map.dispose(); if (o.material.uniforms) o.material.uniforms.map.value.dispose(); if (o.material !== osynlig) o.material.dispose(); } }); }
