import * as T from './three.min.js';
import { byggRum, slang, ninni, kompis, lampaU, H, material } from './varld.js?v=3';
import { Ljud } from './ljud.js?v=3';
import { Vard, SALAR, stann } from './regler.js?v=3';
import { koppla, nyKod, forbered } from './natverk.js?v=3';
const $ = i => document.getElementById(i), visa = (e, v) => { e = typeof e === 'string' ? $(e) : e; if (e.hidden === v) e.hidden = !v; }, kl = (x, a, b) => Math.max(a, Math.min(b, x)), vink = a => Math.atan2(Math.sin(a), Math.cos(a));
const Q = new URLSearchParams(location.search), TEST = Q.has('test');
const spar = (() => { try { return JSON.parse(localStorage.getItem('blundainte') || '{}'); } catch (e) { return {}; } })(), spara = () => { try { localStorage.setItem('blundainte', JSON.stringify(spar)); } catch (e) {} };
spar.max = kl(spar.max | 0, 0, 4); spar.niva = spar.niva === undefined ? 1 : kl(spar.niva | 0, 0, 2); spar.ljus = +spar.ljus || 1.2;
const ljud = new Ljud(); forbered();

/* ---------- scen ---------- */
const duk = $('duk'), ren = new T.WebGLRenderer({ canvas: duk, antialias: !TEST, powerPreference: 'high-performance' });
ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFShadowMap; ren.toneMapping = T.ACESFilmicToneMapping; ren.setClearColor(0x030202); ren.toneMappingExposure = 1.4;
const sc = new T.Scene(); sc.fog = new T.FogExp2(0x050403, .055); const cam = new T.PerspectiveCamera(70, 1, .05, 30); cam.rotation.order = 'YXZ'; sc.add(cam);
const kaka = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), q = g.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, 1], [.2, .92], [.42, .7], [.5, .78], [.56, .6], [.8, .26], [.93, .1], [1, 0]].forEach(([a, v]) => q.addColorStop(a, `rgb(${v * 255 | 0},${v * 250 | 0},${v * 240 | 0})`)); g.fillStyle = q; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 14; i++) { g.fillStyle = 'rgba(0,0,0,.07)'; g.beginPath(); g.arc(60 + Math.random() * 136, 60 + Math.random() * 136, 4 + Math.random() * 18, 0, 7); g.fill(); } const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();
const lampa = new T.SpotLight(0xffe6bd, 27, 14, .5, .45, 1.2); lampa.map = kaka; lampa.castShadow = true; lampa.shadow.mapSize.set(TEST ? 512 : 1024, TEST ? 512 : 1024); lampa.shadow.bias = -.0012; lampa.shadow.normalBias = .02; lampa.shadow.camera.near = .12; lampa.shadow.camera.far = 11; sc.add(lampa, lampa.target);
const lampa2 = new T.SpotLight(0xffe6bd, 0, 12, .42, .6, 1.2); sc.add(lampa2, lampa2.target);
const him = new T.HemisphereLight(0x8a93b5, 0x3a2818, .2); sc.add(him); const nara = new T.PointLight(0xb0a088, 0, 6, 1.6); sc.add(nara);
const nin = ninni(); sc.add(nin); const kom = kompis(); kom.visible = false; sc.add(kom);
const skug = new T.Mesh(new T.CapsuleGeometry(.17, .75, 4, 10), new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .93 })); skug.visible = false; sc.add(skug);
let kvot = Math.min(devicePixelRatio || 1, 1.7), W = 1, HH = 1;
function storlek() { W = innerWidth; HH = innerHeight; ren.setPixelRatio(TEST ? +(Q.get('pr') || .6) : kvot); ren.setSize(W, HH, false); cam.aspect = W / HH; cam.fov = W > HH ? 62 : 80; cam.updateProjectionMatrix(); }
addEventListener('resize', storlek); storlek();
{ const c = $('korn'), g = c.getContext('2d'), d = g.createImageData(192, 192); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); c.style.cssText = `background:url(${c.toDataURL()});width:calc(100% + 128px);height:calc(100% + 128px)`; g.clearRect(0, 0, 192, 192); }

/* ---------- läge ---------- */
let S = null, vard = null, net = null, me = 0, R = null, rumId = '', lage = 'titel', paus = false, tappad = false, kod = '';
const jag = { y: 0, p: 0, l: 0, h: '', f: null }; let P = [{ y: 0, p: 0, l: 0, h: '' }, { y: 0, p: 0, l: 0, h: '' }];
let ko = [], aid = 0, sid = Math.random() * 1e9 | 0, gSid = 0, gAck = 0, sistEv = 0, sistFas = '', textT = 0, foB = 0, tid = 0, skugT = -1, springT = null, niP = new T.Vector3(), niSist = new T.Vector3(), stegT = 0, skak = 0, tipsN = 0, tipsT = 0, lardom = 0, mina = { vand: 0 }, skapSkak = [0, 0, 0], monterad = false, blinkT = 0, sistMin = '';
const arVit = () => S.n === 2 ? S.sal % 2 === me : !jag.l;
const text = (t, s = 4.5) => { $('text').textContent = t; $('text').style.opacity = 1; textT = s; };
const gor = k => { if (vard) vard.gor(0, k, P); else ko.push([++aid, k]); };
const fast = () => S.phase === 'trap' && S.trap === me;

/* ---------- nät ---------- */
const num = (x, a, b) => Number.isFinite(+x) ? kl(+x, a, b) : 0;
function franAndra(d) {
  if (vard) { // från gästen
    if (d.sid !== gSid) { gSid = d.sid; gAck = 0; } P[1].y = num(d.y, -1e4, 1e4); P[1].p = num(d.p, -1.5, 1.5); P[1].h = typeof d.h === 'string' ? d.h.slice(0, 8) : ''; P[1].l = 0; P[1].f = d.f ? 1 : 0;
    if (Array.isArray(d.a)) for (const a of d.a) if (Array.isArray(a) && a[0] > gAck) { gAck = a[0]; if (S === vard.S) vard.gor(1, a[1], P); }
  } else if (lage === 'spel' || lage === 'lobby') {
    if (d.lobby) { if (lage === 'lobby') $('lstat').textContent = 'Du är med! Väntar på att din kompis ska börja.'; else if (S) hem('Din kompis avslutade spelet.'); return; }
    if (d.slut) { if (S?.phase !== 'end') hem('Din kompis avslutade spelet.'); return; }
    if (!d.S || !d.S.p || !d.S.d || !(d.S.sal >= 0 && d.S.sal < 5) || !Array.isArray(d.S.ev) || (d.S.p.led && !(Array.isArray(d.S.p.led) && d.S.p.led.every(t => typeof t === 'string' && t.length < 45)))) return;
    S = structuredClone(d.S); ko = ko.filter(a => a[0] > d.ack); P[0].y = num(d.y, -1e4, 1e4); P[0].p = num(d.p, -1.5, 1.5); P[0].h = d.h; P[0].f = d.f; if (lage === 'lobby') { sistEv = S.ev.at(-1)?.[0] || 0; borja(); }
  }
}
let natT = 0;
function natTick(dt) { if (!net) return; natT -= dt; if (natT > 0) return; natT = .1; const j = { y: +jag.y.toFixed(3), p: +jag.p.toFixed(3), h: jag.h, f: jag.f ? 1 : 0, q: (natTick.q = (natTick.q | 0) + 1) }; if (vard && S) net.skicka({ ...j, ack: gAck, S }); else if (me === 0) net.skicka({ ...j, lobby: 1 }); else net.skicka({ ...j, sid, a: ko.slice(0, 12) }); }
async function skapa() {
  me = 0; kod = nyKod(); $('kod').textContent = '····'; $('lt').textContent = 'Skriv in den här koden på den andra mobilen'; $('lstat').textContent = 'Kopplar upp …'; visa('bBorja', false); byt('lobby'); lage = 'lobby';
  const k = kod; net = await koppla(true, kod, { msg: d => { if (lage === 'lobby' && $('bBorja').hidden) { visa('bBorja', true); $('lstat').textContent = 'Din kompis är med!'; ljud.spela('bank'); } franAndraVard(d); }, status: (s, t) => { if (k !== kod) return; if (s === 'redo') { $('kod').textContent = kod; if (!net?.sist) $('lstat').textContent = 'Väntar på din kompis …'; } else if (s === 'upptagen') { net?.stang(); skapa(); } else $('lstat').textContent = t; } });
  if (lage !== 'lobby') { net.stang(); net = null; }
}
const franAndraVard = d => { if (vard) franAndra(d); };
async function gaMed() {
  const k = $('kodin').value.toUpperCase().replace(/[^A-Z]/g, ''); if (k.length !== 4) { $('tvafel').textContent = 'Koden är fyra bokstäver.'; return; }
  $('tvafel').textContent = ''; $('kodin').blur(); ljud.start(); me = 1; kod = k; vard = null; S = null; ko = []; aid = 0; sid = Math.random() * 1e9 | 0; $('kod').textContent = k; $('lt').textContent = 'Går in i spelet'; $('lstat').textContent = 'Letar efter din kompis …'; visa('bBorja', false); byt('lobby'); lage = 'lobby';
  net = await koppla(false, k, { msg: franAndra, status: (s, t) => { if (s === 'saknas' || s === 'fel') { if (lage !== 'lobby' || net?.sist) return; net?.stang(); net = null; lage = 'titel'; byt('tva'); $('tvafel').textContent = t; } } });
  if (lage !== 'lobby' && lage !== 'spel') { net?.stang(); net = null; }
}

/* ---------- vyer ---------- */
const VYER = ['titel', 'tva', 'lobby', 'inst', 'kort', 'slut', 'paus', 'tappad']; const byt = v => { for (const x of VYER) visa(x, x === v); visa('hud', !v); };
let valdSal = 0;
function titelUI() { [...$('niva').children].forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === spar.niva)); const s = $('salval'); visa(s, spar.max > 0); if (spar.max > 0) { s.replaceChildren(...SALAR.slice(0, spar.max + 1).map((_, i) => { const b = document.createElement('button'); b.textContent = 'Sal ' + (i + 1); b.setAttribute('aria-pressed', i === valdSal); b.onclick = () => { valdSal = i; titelUI(); }; return b; })); } }
function hem(t) { if (net) { if (vard) for (let i = 0; i < 3; i++) net.skicka({ slut: 1, q: Math.random() }); const n = net; setTimeout(() => n.stang(), 400); net = null; } vard = null; S = null; lage = 'titel'; paus = tappad = false; jag.f = null; jag.h = ''; visa('springa', false); visa('ring', false); $('svart').style.opacity = 0; rumId = ''; titelScen(); titelUI(); byt('titel'); $('lead').textContent = t || 'Dockorna rör sig när ingen tittar.'; }
function borja() { lage = 'spel'; paus = tappad = false; sistFas = ''; rumId = ''; tipsN = 0; lardom = 0; byt(null); try { navigator.wakeLock?.request('screen').catch(() => {}); } catch (e) {} }
$('niva').onclick = e => { const v = e.target.dataset.v; if (v) { spar.niva = +v; spara(); titelUI(); } };
$('bEn').onclick = () => { ljud.start(); me = 0; net = null; vard = new Vard(1, spar.niva, valdSal); S = vard.S; sistEv = 0; borja(); };
let kodLank = true; $('bTva').onclick = () => { ljud.start(); if (!kodLank) $('kodin').value = ''; kodLank = false; $('tvafel').textContent = ''; byt('tva'); }; $('bSkapa').onclick = () => { ljud.start(); skapa(); }; $('bGa').onclick = gaMed; $('kodin').onkeydown = e => { if (e.key === 'Enter') gaMed(); };
$('bBorja').onclick = () => { vard = new Vard(2, spar.niva, valdSal); S = vard.S; gAck = 0; gSid = 0; sistEv = 0; borja(); }; $('bAvb').onclick = () => hem();
for (const t of ['touchend', 'click']) document.addEventListener(t, () => ljud.vack(), { capture: true, passive: true });
$('bLjud').onclick = () => { ljud.start(); setTimeout(() => { ljud.spela('bank'); setTimeout(() => ljud.spela('fniss'), 900); }, 150); };
$('bInst').onclick = () => byt('inst'); document.querySelectorAll('[data-till]').forEach(b => b.onclick = () => byt(b.dataset.till));
$('iLjus').value = spar.ljus; $('iLjus').oninput = e => { spar.ljus = +e.target.value; spara(); }; $('iBlink').checked = !!spar.blink; $('iBlink').onchange = e => { spar.blink = e.target.checked; spara(); };
$('bPaus').onclick = () => { paus = true; jag.h = ''; $('pt').textContent = S.n === 2 ? 'Spelet fortsätter för din kompis.' : 'Hon väntar på dig.'; byt('paus'); if (S.n === 1) ljud.tyst(true); }; $('bFort').onclick = () => { paus = false; ljud.tyst(false); byt(null); sistFas = sistFas === 'play' || sistFas === 'trap' ? sistFas : ''; }; $('bSluta').onclick = () => { ljud.tyst(false); hem(); }; $('bEnsam').onclick = () => hem(); $('bHem').onclick = () => hem();
$('bIgen').onclick = () => { if (S.phase === 'end') hem(); else { gor('igen'); $('bIgen').textContent = 'Går in igen …'; } };
$('bBak').onclick = () => { if (!svang) { svang = { a: jag.y, b: jag.y + Math.PI, t: 0 }; } };
$('bByt').onclick = () => { jag.l = jag.l ? 0 : 1; ljud.spela('klick'); if (jag.l && jag.f) lamna(); };
$('bUt').onclick = () => lamna(); $('bGor').onclick = () => { const p = jag.f && R.paneler[jag.f]; if (p?.k) gor(p.k); };
$('bBank').onclick = () => { gor('banka'); skak = .12; };
$('bTips').onclick = () => { const t = SALAR[S.sal].tips; text(t[Math.min(tipsN, t.length - 1)], 9); tipsN = (tipsN + 1) % t.length; };

/* ---------- styrning ---------- */
let svang = null, nere = null; const str = new T.Raycaster(), v2 = new T.Vector2();
const traff = (x, y) => { v2.set(x / W * 2 - 1, 1 - y / HH * 2); str.setFromCamera(v2, cam); const h = str.intersectObjects(R.akt, false); return h.map(q => q.object.userData); };
const fokusera = id => { jag.f = id; const p = R.paneler[id]; jag.fy = Math.atan2(p.n[0], p.n[2]); jag.y = jag.y + vink(jag.fy - jag.y); jag.p = 0; foB = 0; svang = null; ljud.spela('klick'); };
function lamna() { if (jag.f) { jag.f = null; jag.p = 0; } }
const spelar = () => lage === 'spel' && S && R && !paus && !tappad && S.phase === 'play';
duk.addEventListener('pointerdown', e => {
  if (nere) return; e.preventDefault(); nere = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), drag: false, hall: null }; try { duk.setPointerCapture(e.pointerId); } catch (_) {}
  if (lage === 'spel' && S && !jag.f && !fast() && (S.phase === 'play' || S.phase === 'trap')) { const h = traff(e.clientX, e.clientY).find(d => d.hall); const a = h?.hall; if (a && (S.phase === 'trap' ? /^skap/.test(a) : /^vev|^hjul/.test(a))) nere.hall = a; }
});
duk.addEventListener('pointermove', e => {
  if (!nere || e.pointerId !== nere.id) return; const dx = e.clientX - nere.x, dy = e.clientY - nere.y; nere.x = e.clientX; nere.y = e.clientY; if (Math.hypot(nere.x - nere.sx, nere.y - nere.sy) > (nere.hall ? 46 : 9)) { nere.drag = true; nere.hall = null; }
  if (nere.hall || !nere.drag || lage !== 'spel' || svang) return; const k = cam.fov * Math.PI / 180 / HH * (jag.f ? .35 : 1.45); jag.y += dx * k; jag.p = kl(jag.p + dy * k, -1.3, 1.45); if (jag.f) { jag.y = kl(jag.y, jag.fy - .22, jag.fy + .22); jag.p = kl(jag.p, -.15, .15); } mina.vand += Math.abs(dx);
});
const slapp = e => {
  if (!nere || e.pointerId !== nere.id) return; const n = nere; nere = null; if (e.type === 'pointercancel' || n.drag || !spelar() || fast()) return; if (n.hall && performance.now() - n.t > 260) return;
  const h = traff(n.x, n.y); if (jag.f) { const q = h.find(d => d.panel === jag.f && d.k); if (q) gor(q.k); return; }
  const d = h[0]; if (!d) return; if (d.hall) { text(/^skap/.test(d.hall) ? 'Skåpet är låst. Något andas där inne.' : d.hall === 'vev' ? 'Håll kvar fingret för att veva.' : S.p.ner?.length === 4 ? (S.n === 2 ? 'Håll kvar. Ni måste veva på var sin sida samtidigt.' : 'Håll kvar fingret.') : 'Hjulet sitter fast. Alla fyra spakar måste ner först.', 3); return; }
  if (!arVit()) { text(S.n === 2 ? 'Det går inte i blått ljus. Det måste din kompis göra.' : 'Du ser för dåligt i blått ljus. Byt till vit lampa.', 3); return; } fokusera(d.panel);
};
duk.addEventListener('pointerup', slapp); duk.addEventListener('pointercancel', slapp); duk.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('keydown', e => { if (lage !== 'spel' || e.target.tagName === 'INPUT') return; const k = e.key.toLowerCase(); if (k === 'q' || k === 'l') { if (!$('bByt').hidden) $('bByt').click(); } else if (k === ' ' || k === 's') { e.preventDefault(); if (!e.repeat) (jag.f ? $('bUt') : $('bBak')).click(); } else if (k === 'arrowleft') jag.y += .12; else if (k === 'arrowright') jag.y -= .12; else if (k === 'escape' && jag.f) lamna(); });
document.addEventListener('visibilitychange', () => { ljud.tyst(document.hidden || (paus && S?.n === 1)); if (!document.hidden && ljud.ctx) ljud.ctx.resume(); });

/* ---------- händelser från värden ---------- */
function handelse([id, n, a]) {
  const d = S.d, bak = [Math.sin(jag.y) * 1.2, 1.4, Math.cos(jag.y) * 1.2], sk = k => [-H + .4, 1.2, [-1.7, 0, 1.7][k] ?? 0], sl = [(a - 1) * 2.4, 1.2, 3];
  if (n === 'klick') ljud.spela('klick'); if (n === 'klocka') { ljud.spela('klocka', [H - .2, 1.6, (a - 2) * .4], a); if (R.klockor) R.klockor[a].userData.sv = 1; }
  if (n === 'spak') ljud.spela('spak', a === 9 ? [1.5, 1.3, -H] : [[-2.2, 1.3, -H], [2.3, 1.3, -H], [H, 1.3, .6], [-1.7, 1.3, H]][a]);
  if (n === 'fel') { ljud.spela('fel'); setTimeout(() => ljud.spela('fniss', [d.x, 1, d.z]), 700); for (const h of R.huv) h.userData.ryck = 1; text(['Fel kod. Hon hörde dig.', 'Dockorna skriker utan ljud. Fel ögon.', 'Fel klocka. Speldosan stannar.', 'Inte hon. Alla vänder sig mot dig.', 'Fel spak. Alla åker upp igen.'][S.sal], 3.5); if (S.sal === 3) lamna(); }
  if (n === 'bort') { ljud.spela('slocknar'); setTimeout(() => ljud.spela('fniss', [S.d.x, 1, S.d.z]), 650); }
  if (n === 'fniss') ljud.spela('fniss', a === 9 ? null : sl); if (n === 'visk') ljud.spela('visk', bak); if (n === 'knarr') ljud.spela('knarr', sl);
  if (n === 'bank') { ljud.spela('bank', sk(a)); skapSkak[a] = .55; } if (n === 'tomt') { ljud.spela('knarr', sk(a)); ljud.spela('fniss', sk(a)); text('Tomt. Fel skåp!', 2); }
  if (n === 'spring') springT = { t: 0, a: Math.random() * 6, n: 0 }; if (n === 'skugga') { skugT = 0; ljud.spela('smyg'); } if (n === 'slackt') { ljud.spela('slocknar'); setTimeout(() => ljud.spela('andas', bak), 500); }
  if (n === 'tagen') { ljud.spela('skrik'); lamna(); jag.h = ''; if (a === me) { try { navigator.vibrate?.([80, 40, 400]); } catch (e) {} } }
  if (n === 'fri') { ljud.spela('dorr', sk(a)); text(S.n === 2 ? 'Fri! Fortsätt innan hon kommer tillbaka.' : 'Du tog dig ut. Nästa gång går det inte.', 4); }
  if (n === 'klar') { ljud.spela('ratt'); lamna(); setTimeout(() => ljud.spela('dorr', [0, 1.2, -H]), 700); jag.h = ''; } if (n === 'fyra') { ljud.spela('ratt'); lamna(); text(S.n === 2 ? 'Dörren! Håll på var sitt rött hjul samtidigt.' : 'Dörren! Håll på det röda hjulet.', 5); }
}
/* ---------- rum ---------- */
function laddaRum(s) { if (R) { sc.remove(R.gr); slang(R.gr); } R = byggRum(s.sal, s); sc.add(R.gr); him.intensity = .2; }
function titelScen() { laddaRum({ sal: 0, seed: 5, p: { ord: ['måne', 'sol', 'droppe', 'hjärta'], dig: {}, set: [0, 0, 0, 0] } }); }
function nyFas() {
  const f = S.phase;
  if (f === 'intro') { jag.l = 0; jag.f = null; jag.y = 0; jag.p = 0; jag.h = ''; tipsN = 0; const k = $('kort'), q = SALAR[S.sal]; k.querySelector('.nr').textContent = `Sal ${S.sal + 1} av 5`; k.querySelector('h2').textContent = q.namn; k.querySelector('.om').textContent = q.om; const lj = k.querySelector('.lj'); lj.className = 'lj' + (S.n === 2 && !arVit() ? ' b' : ''); lj.textContent = S.n === 1 ? (S.sal === 0 ? 'Vitt ljus får henne att stå still. Blått ljus visar det dolda, men stoppar henne inte.' : 'Glöm inte att titta bakom dig.') : arVit() ? 'Du har den vita lampan. Hon står still när du lyser på henne, och bara du kan röra låsen.' : 'Du har den blå lampan. Bara du ser det som är skrivet på väggarna. Berätta vad du ser.'; byt('kort'); if (S.sal > spar.max) { spar.max = S.sal; spara(); } valdSal = S.sal; ljud.spela('duns'); }
  if (f === 'play') { byt(null); if (sistFas === 'intro') { lardom = S.sal === 0 ? 1 : 0; tipsT = 0; ljud.spela('dorr', [0, 1, 3]); if (S.sal === 2) text('Speldosan spelar än. Lyssna när den saktar in.', 5); if (S.sal === 4) text('Sista salen. Hon är arg nu.', 4); } }
  if (f === 'trap') { byt(null); if (S.trap === me) { ljud.spela('duns'); text(S.n === 2 ? 'Du är inlåst i ett skåp. Banka så att din kompis hör vilket!' : 'Du är inlåst! Banka upp dörren!', 5); } else text('Hon tog din kompis! Lyssna efter bankandet och håll på rätt skåp.', 6); }
  if (f === 'over') { $('slut').querySelector('h2').textContent = 'Nu är du en av dem'; if (S.n === 2) $('slut').querySelector('h2').textContent = 'Nu är ni två av dem'; $('slut').querySelector('p').textContent = S.n === 2 ? 'Två nya dockor sitter på hyllan. De liknar er.' : 'En ny docka sitter på hyllan. Den liknar dig.'; $('bIgen').textContent = 'Försök igen'; visa('bIgen', true); visa('bHem', true); $('slut').style.cssText = 'justify-content:center'; $('slut').classList.add('mork'); byt('slut'); ljud.spela('smyg'); }
  if (f === 'end') { slutT = 0; $('slut').style.cssText = 'justify-content:center'; byt(null); visa('hud', false); }
  sistFas = f;
}
let slutT = -1;

/* ---------- bildruta ---------- */
const fram = new T.Vector3(), kp = new T.Vector3(0, 1.5, .1), kq = new T.Vector3(); let ky = 0, kpi = 0, fok = 0, sist = 0, segt = 0, rutor = 0, lj = 1;
function ruta(dt) {
  tid += dt; lampaU.tid.value = tid; const L = lage === 'spel' && S;
  if (vard && L && !(paus && S.n === 1) && !tappad) { P[0].y = jag.y; P[0].p = jag.f ? 0 : jag.p; P[0].l = jag.l; P[0].h = jag.h; P[0].f = jag.f; let k = dt; while (k > 0) { vard.steg(Math.min(k, .05), P); k -= .05; } }
  if (L && !vard) { S.pt += dt; S.t += dt; S.tt -= dt; if (S.lam > 0) S.lam -= dt; }
  natTick(dt);
  if (L && net && S.phase !== 'end') { const t = performance.now() - net.sist > 4500; if (t !== tappad) { tappad = t; jag.h = ''; if (t) byt('tappad'); else { byt(null); sistFas = ''; } } }
  if (!L) { titelRuta(dt); return rita(dt); }
  const id = S.sal + ':' + S.seed; if (id !== rumId) { rumId = id; laddaRum(S); niP.set(S.d.x, 0, S.d.z); } if (S.phase !== sistFas && !paus && !tappad) nyFas(); for (const e of S.ev) if (e[0] > sistEv) { sistEv = e[0]; handelse(e); }
  const pos = stann(S.n), mp = pos[me], f = fast(), pa = jag.f && R.paneler[jag.f];
  jag.h = nere?.hall && performance.now() - nere.t > 130 && !paus ? nere.hall : '';
  if (svang) { svang.t += dt / .3; const k = Math.min(1, svang.t), e = k * k * (3 - 2 * k); jag.y = svang.a + (svang.b - svang.a) * e; if (k >= 1) svang = null; }
  // kamera
  const fv = cam.fov * Math.PI / 360; let my = jag.y, mpp = jag.p; kq.set(mp[0], 1.5 + Math.sin(tid * 1.3) * .008, mp[1]);
  if (pa) { const av = Math.max(pa.h / 2 / Math.tan(fv), pa.w / 2 / (Math.tan(fv) * cam.aspect)) * 1.12 + .06; kq.set(pa.p[0] + pa.n[0] * av, pa.p[1] - (W < HH ? .04 : 0), pa.p[2] + pa.n[2] * av); }
  if (f) { kq.set(-H + .7, 1.42, [-1.7, 0, 1.7][S.cab]); if (sistMin !== 'f') { jag.y = -Math.PI / 2; jag.p = 0; kp.copy(kq); } jag.y = kl(jag.y, -Math.PI / 2 - .5, -Math.PI / 2 + .5); my = jag.y; } else if (sistMin === 'f') { kp.copy(kq); jag.y = -Math.PI / 2; my = jag.y; } sistMin = f ? 'f' : '';
  const min = S.phase === 'scare' && S.trap === me; const sn = 1 - Math.exp(-dt * 9); kp.lerp(kq, sn); ky += vink(my - ky) * (jag.f ? sn : 1 - Math.exp(-dt * 24)); kpi += (mpp - kpi) * (1 - Math.exp(-dt * 20)); fok += ((pa ? 1 : 0) - fok) * sn;
  if (S.phase === 'open') { const k = kl((S.pt - 1.6) / 2.6, 0, 1); jag.y += vink(0 - jag.y) * dt * 4; jag.p *= Math.max(0, 1 - dt * 3); kp.x += (0 - kp.x) * dt * 2.5; kp.z = kp.z + (-H + .5 - kp.z) * dt * k * 2.6; $('svart').style.opacity = kl((S.pt - 3.4) / 1.2, 0, 1); R.dorr.rotation.y = Math.min(1.75, Math.max(0, S.pt - .7) * 1.1); } else $('svart').style.opacity = S.phase === 'scare' && !min ? .0 : S.phase === 'scare' ? kl((S.pt - 1.5) / .4, 0, 1) : S.phase === 'over' || S.phase === 'intro' ? 1 : S.phase === 'end' ? $('svart').style.opacity : Math.max(0, $('svart').style.opacity - dt * 1.4);
  if (min) kpi *= Math.max(0, 1 - dt * 14); skak = Math.max(0, skak - dt); const sk = min ? .035 : skak > 0 ? .02 : 0; cam.position.set(kp.x + (Math.random() - .5) * sk, kp.y + (Math.random() - .5) * sk, kp.z + (Math.random() - .5) * sk); cam.rotation.set(kpi, ky, min ? Math.sin(tid * 37) * .04 : 0);
  // lampor
  const bla = S.n === 2 ? !arVit() : !!jag.l, av = S.lam > 0 || f || (S.phase === 'scare' && !min); let mal = av ? 0 : 1; if (!av && S.d.pr > .72 && S.phase === 'play' && !spar.blink) mal = .75 + .25 * Math.sin(tid * 9) * Math.sin(tid * 3.1); lj += (mal - lj) * Math.min(1, dt * 18); lampa.angle = (W > HH ? .64 : .5) + fok * .2; satLampa(lampa, cam.position, ky, kpi, bla, lj * (1 - fok * (bla ? 0 : .72))); lampaU.on.value = bla && !av ? 1 : 0; cam.getWorldDirection(fram); lampaU.lp.value.copy(cam.position); lampaU.ld.value.copy(fram);
  him.intensity = .2 * spar.ljus * spar.ljus * (S.lam > 0 ? .3 : 1); nara.intensity = 0; kom.visible = false; lampa2.intensity = 0;
  if (S.n === 2) { const o = 1 - me, op = pos[o], q = P[o]; q.vy = (q.vy ?? q.y) + vink(q.y - (q.vy ?? q.y)) * Math.min(1, dt * 12); q.vp = (q.vp || 0) + (q.p - (q.vp || 0)) * Math.min(1, dt * 12); const borta = (S.phase === 'trap' || S.phase === 'scare') && S.trap === o; if (!borta && !f) { kom.visible = S.phase === 'play' || S.phase === 'trap'; kom.position.set(op[0], 0, op[1]); kom.rotation.y = q.vy; const ov = S.sal % 2 === o; kq.set(op[0] - Math.sin(q.vy) * .3, 1.15, op[1] - Math.cos(q.vy) * .3); satLampa(lampa2, kq, q.vy, q.vp, !ov, S.lam > 0 ? 0 : .55); } $('bByt').hidden = true; } else visa('bByt', !f && !jag.f && S.phase === 'play');
  // Ninni
  const u = nin.userData, d = S.d; nin.visible = S.phase === 'play' && !(S.lam > 0 && S.lam < .5 && d.pr < .01);
  if (S.phase === 'play') { niP.x += (d.x - niP.x) * Math.min(1, dt * 14); niP.z += (d.z - niP.z) * Math.min(1, dt * 14); if (Math.hypot(d.x - niP.x, d.z - niP.z) > 1.2) niP.set(d.x, 0, d.z); const mv = Math.hypot(niP.x - niSist.x, niP.z - niSist.z); const mt = pos[d.mal] || pos[0]; nin.position.set(niP.x, 0, niP.z); nin.rotation.y = Math.atan2(mt[0] - niP.x, mt[1] - niP.z); u.min(d.pr > .5 ? 'grin' : 'ninni'); if (u.sp !== d.po) { u.sp = d.po; u.pose(d.po, d.pr); }
    if (mv > .0006 && mv < .5) { stegT -= dt; const k = Math.floor(tid * 11) / 11; u.ben[0].rotation.x = Math.sin(k * 21) * .55; u.ben[1].rotation.x = -Math.sin(k * 21) * .55; u.huvud.rotation.z = Math.sin(k * 33) * .35; if (stegT <= 0) { stegT = .17 + Math.random() * .3; ljud.spela('steg', [niP.x, .1, niP.z]); } u.gick = 1; } else if (u.gick) { u.gick = 0; u.pose(d.po, d.pr); } niSist.copy(niP); const sc2 = 1 + Math.max(0, d.pr - .6) * .35; nin.scale.setScalar(sc2);
    if (S.st > 1.2) u.huvud.rotation.z += Math.sin(tid * 60) * .03 * (S.st - 1); }
  if (min) { if (!u.fang) { u.fang = 1; u.min('gap'); u.pose(3); u.k.rotation.x = 0; textT = .01; kpi = 0; jag.p = 0; u.sp = -1; nin.scale.setScalar(1.12); ky = my = jag.y; } nin.visible = true; const k = Math.min(1, S.pt / .28), av2 = 1.5 - 1.13 * k * k + Math.sin(tid * 41) * .015; nin.rotation.y = ky; nin.position.set(cam.position.x - Math.sin(ky) * av2, cam.position.y - 1.3 - (1 - k) * .25, cam.position.z - Math.cos(ky) * av2); u.huvud.rotation.set(-.1, 0, Math.sin(tid * 29) * .16); nara.position.set(cam.position.x - Math.sin(ky) * .15, cam.position.y - .42, cam.position.z - Math.cos(ky) * .15); nara.color.set(0xffd9b0); nara.intensity = 1.5; lampa.intensity *= .12; } else u.fang = 0;
  if (f) { nin.visible = true; u.min('grin'); if (u.sp !== 9) { u.sp = 9; u.pose(2); nin.scale.setScalar(1.15); } const z = [-1.7, 0, 1.7][S.cab]; nin.position.set(-1.35 - Math.min(.5, S.pt * .02), 0, z + Math.sin(tid * .4) * .3); nin.rotation.y = -Math.PI / 2; nara.position.set(-2.3, .7, z + .4); nara.color.set(0x8fa4d8); nara.intensity = 1.1 * spar.ljus; }
  visa('springa', f);
  // dockhuvuden vrider sig mot dig när du tittar bort
  for (const h of R.huv) { const wx = h.position.x - cam.position.x, wz = h.position.z - cam.position.z, c = (wx * fram.x + wz * fram.z) / Math.hypot(wx, wz), til = vink(Math.atan2(-wx, -wz) - h.userData.y0), m = kl(til, -1.25, 1.25); if (h.userData.ryck) { h.userData.ryck = 0; h.userData.nu = m; } if (c < .45 && S.t > 6) { if (Math.random() < dt * .5) h.userData.nu = m; h.rotation.y = h.userData.y0 + (h.userData.nu ?? 0); h.rotation.z = h.userData.nu ? .12 : 0; } else if (h.userData.nu !== undefined && Math.abs(vink(h.rotation.y - h.userData.y0) - h.userData.nu) > .3) h.rotation.y += (h.userData.y0 + h.userData.nu - h.rotation.y) * Math.min(1, dt * 7); }
  for (let k = 0; k < 3; k++) { skapSkak[k] = Math.max(0, skapSkak[k] - dt); R.skap[k].rotation.z = skapSkak[k] > 0 ? Math.sin(tid * 70) * .022 * skapSkak[k] * 2 : 0; }
  if (skugT >= 0) { skugT += dt; const k = skugT / .55; skug.visible = k < 1; const rx = Math.cos(ky), rz = -Math.sin(ky), s = (k - .5) * 5.2; skug.position.set(mp[0] - Math.sin(ky) * 2.3 + rx * s, .75, mp[1] - Math.cos(ky) * 2.3 + rz * s); if (k >= 1) skugT = -1; } if (S.phase !== 'play') { skug.visible = false; skugT = -1; }
  if (springT) { springT.t += dt; if (springT.t > springT.n * .11) { springT.n++; const a = springT.a + springT.n * .28; ljud.spela('steg', [Math.sin(a) * 2.4, .1, Math.cos(a) * 2.4]); if (springT.n > 15) { springT = null; if (Math.random() > .5) ljud.spela('fniss', [Math.sin(a) * 1.2, 1, Math.cos(a) * 1.2]); } } }
  for (const q of R.upd) q(S, dt, tid); if (S.sal === 2) { if (S.phase === 'play' && S.p.sl > 0) ljud.speldosa(R.dosa, kl(S.p.sl / 5, 0, 1), dt); if (jag.h === 'vev' && (stegT -= dt) < 0) { stegT = .2; ljud.spela('vev', R.dosa); } }
  ljud.lyssna(cam.position.x, 1.5, cam.position.z, ky); ljud.tick(dt, S.phase === 'play' ? (S.sal === 2 && S.p.sl > 0 ? d.pr * .5 : d.pr) : S.phase === 'trap' ? .8 : 0, S.phase === 'play' || S.phase === 'trap');
  hud(dt, f, bla, pa);
  if (S.phase === 'end') slutScen(dt);
  rita(dt);
}
function satLampa(l, p, y, pi, bla, k) { l.position.set(p.x + Math.cos(y) * .1, p.y - .1, p.z - Math.sin(y) * .1); l.target.position.set(p.x - Math.sin(y) * Math.cos(pi) * 4, p.y + Math.sin(pi) * 4, p.z - Math.cos(y) * Math.cos(pi) * 4); l.target.updateMatrixWorld(); l.color.setHex(bla ? 0x2a30ff : 0xffe6bd); l.intensity = (bla ? 46 : 27) * k * spar.ljus; }
function hud(dt, f, bla, pa) {
  const la = $('lampa'), t = bla ? 'Blå lampa' : 'Vit lampa'; if (la.textContent !== t) { la.textContent = t; la.className = bla ? 'bla' : ''; } la.style.visibility = f ? 'hidden' : '';
  $('hud').style.opacity = S.phase === 'scare' ? 0 : 1; const s = S.phase === 'play'; visa('bBak', !f && !pa && (s || S.phase === 'trap')); visa('bUt', !!pa && s); visa('bBank', f); visa('bGor', !!pa?.knapp && s); if (pa?.knapp && $('bGor').textContent !== pa.knapp) $('bGor').textContent = pa.knapp;
  const kk = S.phase === 'trap'; visa('klocka', kk); if (kk) $('klocka').textContent = Math.max(0, Math.ceil(S.tt));
  if (textT > 0) { textT -= dt; if (textT <= 0) $('text').style.opacity = 0; }
  let v = -1; if (jag.h === 'vev') v = S.p.sl / 12; else if (/^hjul/.test(jag.h)) v = S.p.ner.length === 4 ? S.p.h : -1; else if (/^skap/.test(jag.h) && kk) v = S.rr; visa('ring', v >= 0 && !!nere); if (v >= 0 && nere) { const r = $('ring'); r.style.left = nere.x + 'px'; r.style.top = nere.y + 'px'; r.style.setProperty('--v', v * 100); }
  if (lardom && s) { tipsT += dt; const en = S.n === 1; if (lardom === 1 && tipsT > .6) { text('Svep med fingret för att se dig om.', 6); lardom = 2; tipsT = 0; } else if (lardom === 2 && (tipsT > 6 || (tipsT > 2.5 && mina.vand > 250))) { text(en ? 'Tryck på Byt lampa och lys på de tomma tavlorna.' : bla ? 'Lys på de tomma tavlorna och säg högt vad du ser.' : 'Tryck på kodlåset till höger om dörren.', 7); lardom = 3; tipsT = 0; } else if (lardom === 3 && tipsT > 9) { text(en ? 'Hon står bakom dig. Byt till vitt ljus och stirra tills hon försvinner.' : bla ? 'Ser du henne röra sig? Säg till din kompis.' : 'Hon står bakom dig. Stirra på henne tills hon försvinner.', 7); lardom = 0; } }
}
/* titelbild: Ninni i lampans sken, lite närmare varje gång ljuset går */
let tP = 0, tN = 0; function titelRuta(dt) {
  const u = nin.userData, liggande = W > HH; nin.visible = true; kom.visible = skug.visible = false; tP -= dt; if (tP < 0) { tP = 5 + Math.random() * 4; tN = (tN + 1) % 5; u.pose([0, 2, 5, 1, 0][tN]); u.min(tN > 2 ? 'grin' : 'ninni'); u.sp = -1; nin.scale.setScalar(1); if (ljud.ctx) ljud.spela('slocknar'); }
  const slackt = tP < .35; const av = [2.35, 2.1, 1.85, 1.6, 1.35][tN]; cam.position.set(.35 + Math.sin(tid * .3) * .03, 1.2, 1.2); cam.rotation.set(liggande ? 0 : -.1, Math.PI - .04, 0); nin.position.set(.35 + (liggande ? -.62 : 0), 0, 1.2 + av - (liggande ? .2 : 0)); nin.rotation.y = Math.PI - (liggande ? .3 : 0); satLampa(lampa, cam.position, Math.PI - .04 - (liggande ? .3 : 0), -.12, false, slackt ? 0 : .5 + .05 * Math.sin(tid * 7)); lampa2.intensity = 0; nara.intensity = 0; lampaU.on.value = 0; him.intensity = .12; if (R) for (const q of R.upd) if (R.i !== 0) q({}, dt, tid); ljud.tick(dt, 0, false);
}
function slutScen(dt) { slutT += dt; const u = nin.userData; lampa.intensity = 0; lampaU.on.value = 0; kom.visible = false; him.intensity = 0; $('svart').style.opacity = slutT < 4.6 ? 1 : 0; nin.visible = slutT > 4.6; R.gr.visible = false;
  if (slutT > .3 && slutT - dt <= .3) { $('slut').querySelector('h2').textContent = S.n === 2 ? 'Ni är ute' : 'Du är ute'; $('slut').querySelector('p').textContent = 'Luften är kall och det snöar. Bakom dig slocknar museet, fönster för fönster.'; visa('bIgen', false); visa('bHem', false); byt('slut'); $('slut').classList.remove('mork'); }
  if (slutT > 4.6) { if (slutT - dt <= 4.6) { byt(null); visa('hud', false); ljud.spela('stot'); u.pose(2); u.min('grin'); u.sp = -1; nin.scale.setScalar(1.1); } nin.position.set(cam.position.x - Math.sin(ky) * .72, cam.position.y - 1.27, cam.position.z - Math.cos(ky) * .72); nin.rotation.y = ky; nara.position.set(cam.position.x - Math.sin(ky) * .25 + .3, cam.position.y - .25, cam.position.z - Math.cos(ky) * .25); nara.color.set(0x9db4e8); nara.intensity = 1.0 * Math.min(1, slutT - 4.5); }
  if (slutT > 8 && slutT - dt <= 8) { const m = Math.floor(S.tid / 60), s = Math.floor(S.tid % 60); $('slut').querySelector('h2').textContent = 'Hon följde med'; $('slut').querySelector('p').textContent = `Tid ${m} min ${s} s. ${S.tagna === 0 ? 'Hon tog er aldrig.'.replace('er', S.n === 2 ? 'er' : 'dig') : `Hon tog ${S.n === 2 ? 'er' : 'dig'} ${S.tagna} ${S.tagna === 1 ? 'gång' : 'gånger'}.`}`; $('bIgen').textContent = 'Spela igen'; visa('bIgen', true); visa('bHem', false); $('slut').classList.add('mork'); $('slut').style.background = 'linear-gradient(transparent,rgba(3,2,1,.9) 62%)'; $('slut').style.justifyContent = 'flex-end'; byt('slut'); valdSal = 0; }
}
function rita(dt) { ren.render(sc, cam); if (!TEST) { rutor++; segt += dt; if (rutor === 50) { const m = segt / 50; if (m > .03 && kvot > .85) { kvot = Math.max(.8, kvot * .82); storlek(); } rutor = 0; segt = 0; } } $('korn').style.transform = `translate(${Math.random() * 60 | 0}px,${Math.random() * 60 | 0}px)`; }
function slinga(t) { requestAnimationFrame(slinga); const dt = Math.min(.1, (t - sist) / 1000 || .016); sist = t; ruta(dt); }

/* ---------- start ---------- */
(async () => {
  const F = document.fonts; if (F) await Promise.race([Promise.all(['64px "IM Fell DW Pica SC"', '64px "Reenie Beanie"', '64px "Alegreya Sans"'].map(f => F.load(f, 'ÅÄÖabc123').catch(() => {}))), new Promise(o => setTimeout(o, 3500))]);
  await new Promise(o => setTimeout(o, 30)); titelScen(); titelUI(); $('tval').hidden = false; $('lead').textContent = 'Dockorna rör sig när ingen tittar.';
  const h = location.hash.slice(1).toUpperCase(); if (/^[A-Z]{4}$/.test(h)) { $('kodin').value = h; }
  if (TEST) window.BI = { get S() { return S; }, get R() { return R; }, get vard() { return vard; }, get net() { return net; }, get P() { return P; }, jag, gor, fokusera, lamna, ruta, spar, cam, nin, sc, ren, T, ljud, traff, set nere(v) { nere = v; }, storlek, kp };
  if (!Q.has('stilla')) requestAnimationFrame(slinga);
})();
