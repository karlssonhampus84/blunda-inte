// Två mobiler. I en Claude-artefakt används artefaktens rum, annars direktkoppling med PeerJS.
// Båda sidor skickar hela sitt läge flera gånger i sekunden, så ett tappat paket gör inget.
const PRE = 'blundainte-dk84-', ABC = 'ABCDEFGHJKLMNPRSTUVXYZ';
export const nyKod = () => Array.from({ length: 4 }, () => ABC[Math.random() * ABC.length | 0]).join('');
const q = new URLSearchParams(location.search);
let room = null, roomP = null;

/* Reservväg: om telefonerna inte når varandra direkt går spelläget via en öppen meddelandetjänst (MQTT), krypterat med en nyckel från koden. */
const TJANST = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
const enc = new TextEncoder(), dec = new TextDecoder(), hash = async t => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(t)));
const paket = (typ, ...d) => { const n = d.reduce((a, b) => a + b.length, 0), l = []; let x = n; do { l.push((x % 128) | (x > 127 ? 128 : 0)); x = x >> 7; } while (x); const u = new Uint8Array(1 + l.length + n); u[0] = typ; u.set(l, 1); let i = 1 + l.length; for (const b of d) { u.set(b, i); i += b.length; } return u; };
const str = t => { const b = enc.encode(t); return new Uint8Array([b.length >> 8, b.length & 255, ...b]); };
function mqtt(url, amne, in_) {
  let ws = null, uppe = false, stangd = false, buf = new Uint8Array(0), ping = 0, om = 0, sista = 0;
  const ny = () => { clearTimeout(om); if (stangd) return; if (document.hidden) { om = setTimeout(ny, 1000); return; } try { ws = new WebSocket(url, 'mqtt'); } catch (e) { om = setTimeout(ny, 4000); return; } const w = ws; w.binaryType = 'arraybuffer'; buf = new Uint8Array(0); sista = performance.now();
    w.onopen = () => w.send(paket(0x10, str('MQTT'), [4, 2, 0, 40], str('bi' + Math.random().toString(36).slice(2, 14))));
    w.onmessage = e => { if (w !== ws) return; sista = performance.now(); const d = new Uint8Array(e.data), b = new Uint8Array(buf.length + d.length); b.set(buf); b.set(d, buf.length); buf = b; for (;;) { let i = 1, n = 0, m = 1, c; if (buf.length < 2) return; do { if (i >= buf.length) return; c = buf[i++]; n += (c & 127) * m; m *= 128; } while (c & 128); if (n > 60000) { w.close(); return; } if (buf.length < i + n) return; const typ = buf[0] >> 4, k = buf.slice(i, i + n); buf = buf.slice(i + n); if (typ === 2) { if (k[1] === 0) w.send(paket(0x82, [0, 1], str(amne), [0])); else w.close(); } else if (typ === 9) uppe = true; else if (typ === 3) in_(k.slice(2 + (k[0] << 8 | k[1]))); } };
    w.onclose = () => { if (w !== ws) return; uppe = false; if (!stangd) om = setTimeout(ny, 2000); }; w.onerror = () => {}; };
  ping = setInterval(() => { if (uppe && performance.now() - sista > 45000) ws.close(); else if (uppe) try { ws.send(new Uint8Array([0xc0, 0])); } catch (e) {} }, 15000); ny();
  return { get uppe() { return uppe && ws.readyState === 1; }, ut(till, d) { if (uppe && ws.readyState === 1 && ws.bufferedAmount < 20000) ws.send(paket(0x30, str(till), d)); }, om() { uppe = false; const w = ws; ws = null; try { w?.close(); } catch (e) {} ny(); }, stang() { stangd = true; clearTimeout(om); clearInterval(ping); try { ws?.close(); } catch (e) {} } };
}
async function reserv(host, kod, in_) {
  const h = await hash('blundainte amne ' + kod), bas = 'bi-dk84/' + [...h.slice(0, 12)].map(b => b.toString(16).padStart(2, '0')).join(''), key = await crypto.subtle.importKey('raw', await hash('blundainte nyckel ' + kod), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const min = bas + (host ? '/h' : '/g'), din = bas + (host ? '/g' : '/h'); let sen = 0, nar = 0;
  const las = async b => { try { const t = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12)); const d = JSON.parse(dec.decode(t)); const nu = performance.now(); if (d.ts < sen - 1500 && nu - nar < 5000) return; sen = d.ts; nar = nu; in_(d.d); } catch (e) {} };
  const l = (q.get('mq') ? ['ws://localhost:' + q.get('mq')] : TJANST).map(u => mqtt(u, min, las)); let f = 0;
  return { get uppe() { return l.some(m => m.uppe); }, async ut(d) { const t = performance.now(); if (t < f) return; f = t + 170; const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify({ ts: Date.now(), d })))), u = new Uint8Array(12 + c.length); u.set(iv); u.set(c, 12); for (const m of l) m.ut(din, u); }, om() { l.forEach(m => m.om()); }, stang() { l.forEach(m => m.stang()); } };
}
export function forbered() { if (window.claude && window.claude.use && !roomP) roomP = window.claude.use('room').then(r => room = r).catch(() => null); }
const lib = () => window.Peer ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/peerjs.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
const opts = () => q.get('peer') ? { host: 'localhost', port: +q.get('peer'), path: '/', secure: false, debug: 1 } : { debug: 0 };

export async function koppla(host, kod, cb) { // cb: {msg, status}
  const n = { host, kod, sist: 0, stangd: false, skicka() {}, stang() {} };
  const got = d => { if (d && typeof d === 'object') { n.sist = performance.now(); cb.msg(d); } };
  if (roomP) {
    const r = room || await Promise.race([roomP, new Promise(o => setTimeout(o, 20000))]);
    if (!r) { cb.status('fel', 'Kunde inte koppla upp. Prova att ladda om sidan.'); return n; }
    let j; try { j = await r.join('bi-' + kod.toLowerCase()); } catch (e) { cb.status('fel', 'Kunde inte öppna rummet. Prova igen.'); return n; }
    const me = host ? 'h' : 'g';
    j.presence({ r: me });
    let last = null;
    j.onPeers(ch => { const o = ch.peers.find(p => !p.sameTab && p.presence.r === (host ? 'g' : 'h')); if (o && o.presence.g && o.presence.g !== last) { last = o.presence.g; got(last); } }, () => cb.status('fel', 'Anslutningen bröts.'));
    n.skicka = d => { j.presence({ r: me, g: d }).catch(() => {}); };
    n.stang = () => { n.stangd = true; j.leave().catch(() => {}); };
    cb.status('redo'); if (!host) setTimeout(() => { if (!n.sist && !n.stangd) cb.status('saknas', 'Hittar inget spel med koden ' + kod + '.'); }, 9000);
    return n;
  }
  try { await lib(); } catch (e) { cb.status('fel', 'Kunde inte ladda anslutningen. Har du internet?'); return n; }
  let res = null, sistR = 0, sistP = 0, vem = 0; try { res = await reserv(host, kod, d => { if (n.stangd || !d) return; if (host && d.sid !== vem && vem && performance.now() - n.sist < 4500) return; if (host) vem = d.sid; sistR = performance.now(); got(d); }); } catch (e) {}
  // Mobiler tappar lätt kontakten när man byter app. Därför försöker båda sidor om och om igen.
  let peer = null, conn = null, vantar = null, oppnad = false, klart = false, ringT = 0, dold = 0, omT = 0; const t0 = performance.now(), nu = () => performance.now();
  const lever = () => conn && conn.open && nu() - sistP < 2500;
  const hook = c => { c.on('data', d => { if (conn === c) { sistP = nu(); if (d && d.sid) vem = d.sid; got(d); } }); const bort = () => { if (conn === c) conn = null; if (vantar === c) { vantar = null; ringT = nu() + 1200; } }; c.on('close', bort); c.on('error', bort); };
  const redo = () => { if (!klart) { klart = true; cb.status('redo'); } };
  const start = () => {
    if (n.stangd) return; const p = peer = host ? new window.Peer(PRE + kod, opts()) : new window.Peer(opts());
    p.on('open', () => { oppnad = true; redo(); ringT = 0; });
    p.on('connection', c => { if (!host || p !== peer) return; hook(c); c.on('open', () => { if (conn !== c && lever()) { c.close(); return; } conn = c; sistP = nu(); }); });
    p.on('error', e => {
      if (p !== peer || n.stangd) return;
      if (e.type === 'peer-unavailable') { vantar = null; ringT = nu() + 2000; }
      else if (e.type === 'unavailable-id' && !oppnad && !n.sist) cb.status('upptagen');
    });
  };
  const ring = () => { if (vantar) try { vantar.close(); } catch (e) {} const c = vantar = peer.connect(PRE + kod, { reliable: false, serialization: 'json' }); ringT = nu() + 9000; if (!c) { vantar = null; return; } hook(c); c.on('open', () => { if (vantar === c) vantar = null; conn = c; sistP = nu(); ringT = nu() + 5000; }); };
  const vakt = () => {
    if (n.stangd || document.hidden) return;
    if (!klart) { if (res?.uppe && nu() - t0 > 3000) redo(); else if (nu() - t0 > 15000) { cb.status('fel', 'Ingen kontakt just nu. Kolla internet och prova igen.'); return; } }
    if (!host && !n.sist && nu() - t0 > 22000) { cb.status('saknas', 'Hittar inget spel med koden ' + kod + '. Spelet måste vara öppet på den andra mobilen.'); return; }
    if (!peer || peer.destroyed) { if (nu() > omT) { omT = nu() + 2500; start(); } return; }
    if (peer.disconnected) { if (nu() > omT) { omT = nu() + 2500; try { peer.reconnect(); } catch (e) {} } return; }
    if (host || !peer.open) return;
    if (!lever() && nu() > ringT) ring();
  };
  // tillbaka från en annan app: anslutningen kan se levande ut fast den är död, så gör om den
  const syns = () => { if (document.hidden) { dold = nu(); return; } if (dold && nu() - dold > 800 && peer && !peer.destroyed && !n.stangd) { try { peer.disconnect(); } catch (e) {} omT = 0; ringT = 0; sistP = 0; } if (dold && nu() - dold > 800) res?.om(); dold = 0; vakt(); };
  document.addEventListener('visibilitychange', syns); start(); const tm = setInterval(vakt, 500);
  n.vag = () => lever() ? 'direkt' : sistR && nu() - sistR < 3000 ? 'reserv' : '-';
  n.skicka = d => { if (conn && conn.open) try { conn.send(d); } catch (e) {} if (!lever() && (!host || (sistR && nu() - sistR < 12000))) res?.ut(d); };
  n.stang = () => { n.stangd = true; clearInterval(tm); setTimeout(() => res?.stang(), 300); document.removeEventListener('visibilitychange', syns); try { peer.destroy(); } catch (e) {} };
  return n;
}
