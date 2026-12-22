// Två mobiler. I en Claude-artefakt används artefaktens rum, annars direktkoppling med PeerJS.
// Båda sidor skickar hela sitt läge flera gånger i sekunden, så ett tappat paket gör inget.
const PRE = 'blundainte-dk84-', ABC = 'ABCDEFGHJKLMNPRSTUVXYZ';
export const nyKod = () => Array.from({ length: 4 }, () => ABC[Math.random() * ABC.length | 0]).join('');
let room = null, roomP = null;
export function forbered() { if (window.claude && window.claude.use && !roomP) roomP = window.claude.use('room').then(r => room = r).catch(() => null); }
const lib = () => window.Peer ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/peerjs.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
const q = new URLSearchParams(location.search);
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
  let peer, conn = null, tm = null;
  const hook = c => { c.on('data', d => { if (conn === c) got(d); }); c.on('close', () => { if (conn === c) conn = null; }); c.on('error', () => {}); };
  const start = () => {
    if (n.stangd) return;
    peer = host ? new window.Peer(PRE + kod, opts()) : new window.Peer(opts());
    peer.on('open', () => { cb.status('redo'); if (!host) ring(); });
    peer.on('connection', c => { if (!host) return; if (conn && conn.open && performance.now() - n.sist < 3500) { c.on('open', () => c.close()); return; } hook(c); c.on('open', () => { conn = c; }); });
    peer.on('disconnected', () => { if (!n.stangd && !peer.destroyed) setTimeout(() => { try { peer.reconnect(); } catch (e) {} }, 1500); });
    peer.on('error', e => {
      if (e.type === 'peer-unavailable') cb.status('saknas', 'Hittar inget spel med koden ' + kod + '.');
      else if (e.type === 'unavailable-id') { if (n.sist) return; cb.status('upptagen'); }
      else if (!n.sist) cb.status('fel', 'Ingen kontakt just nu. Kolla internet och prova igen.');
    });
  };
  const ring = () => { if (n.stangd || !peer || peer.destroyed) return; const c = peer.connect(PRE + kod, { reliable: false, serialization: 'json' }); if (!c) return; hook(c); c.on('open', () => { conn = c; }); };
  start();
  if (!host) tm = setInterval(() => { if (n.sist && performance.now() - n.sist > 5000) { if (conn) { try { conn.close(); } catch (e) {} conn = null; } if (peer.disconnected && !peer.destroyed) try { peer.reconnect(); } catch (e) {} ring(); } }, 4000);
  n.skicka = d => { if (conn && conn.open) try { conn.send(d); } catch (e) {} };
  n.stang = () => { n.stangd = true; clearInterval(tm); try { peer.destroy(); } catch (e) {} };
  return n;
}
