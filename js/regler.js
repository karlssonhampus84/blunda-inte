// Spelets regler. Körs på en telefon (värden), den andra får bara resultatet.
import { rng, blanda, FORM, DJUR, H } from './varld.js?v=3';
export const SALAR = [
  { namn: 'Entrén', om: 'Dörren har ett kodlås. Siffrorna står på väggarna, men inte i vanligt ljus.', tid: 44, tips: ['Lys med blå lampa på de tomma tavlorna. Glöm inte taket.', 'Varje siffra hör till en symbol. Samma symboler sitter ovanför hjulen på låset.', 'Tryck högt på ett sifferhjul för att gå uppåt och lågt för att gå nedåt. Dra sedan i spaken.'] },
  { namn: 'Verkstaden', om: 'Tre dockor har inga ögon. Ge dem rätt färg och väck dem.', tid: 38, tips: ['Dockornas namn står på skyltarna framför dem.', 'I blått ljus står det vilken färg ögonen ska ha. Havet är blått, mossan grön, elden röd.', 'Tryck på ett huvud flera gånger för att byta ögon. Tryck på Väck dem när alla tre stämmer.'] },
  { namn: 'Barnkammaren', om: 'Ninni sover så länge speldosan spelar. Ring i klockorna i rätt ordning.', tid: 21, tips: ['Speldosan står till vänster om dörren. Håll fingret på den för att veva.', 'Numren i blått ljus visar vilken symbol som ska ringa först.', 'Ringer du fel klocka börjar ordningen om från ettan.'] },
  { namn: 'Tebjudningen', om: 'En av gästerna har nyckeln. Tar du den från fel gäst blir alla arga.', tid: 30, tips: ['Ledtrådarna i blått ljus handlar allihop om gästen som har nyckeln.', 'Uteslut en gäst i taget. Bara en stämmer in på allt.', 'Färger syns bara i vitt ljus. Titta på klänning, hår, hatt och var de sitter.'] },
  { namn: 'Maskinrummet', om: 'Dra de fyra spakarna i rätt ordning. Sedan ska dörren vevas upp.', tid: 27, tips: ['Orden i blått ljus säger vilken spak som kommer före vilken.', 'Drar du fel hoppar alla spakar tillbaka. Då börjar ni om med den första.', 'När alla fyra är nere lyser det grönt vid de röda hjulen på båda sidor om dörren. Håll fingret på dem.'] }];
export const stann = n => n === 2 ? [[-.7, .42], [.7, -.32]] : [[0, .1]];
const pick = (a, r) => a[r() * a.length | 0];
const perm = a => a.length < 2 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const F = d => d[0] + d.slice(1).toLowerCase();
export function nyGata(sal, r) {
  if (sal === 0) { const ord = blanda(FORM, r).slice(0, 4), s = blanda([1, 2, 3, 4, 5, 6, 7, 8, 9], r), dig = {}; ord.forEach((f, i) => dig[f] = s[i]); return { ord, dig, set: [0, 0, 0, 0] }; }
  if (sal === 1) return { sol: blanda([0, 1, 2, 3, 4], r).slice(0, 3), set: [0, 0, 0] };
  if (sal === 2) return { ord: blanda(FORM, r), lay: blanda(FORM, r), got: 0, sl: 9, vev: false };
  if (sal === 3) for (;;) {
    const g = Array.from({ length: 6 }, () => ({ k: r() * 3 | 0, h: +(r() > .5), t: +(r() > .5) })), key = r() * 6 | 0, K = ['röd', 'grön', 'gul'], q = [];
    for (const [i, n] of K.entries()) q.push([x => g[x].k === i, `Hennes klänning är ${n}`], [x => g[x].k !== i, `Hennes klänning är inte ${n}`]);
    q.push([x => g[x].h, 'Hon har ljust hår'], [x => !g[x].h, 'Hon har mörkt hår'], [x => g[x].t, 'Hon har hatt'], [x => !g[x].t, 'Hon har ingen hatt'], [x => x === 0 || x === 5, 'Hon sitter längst ut'], [x => x > 0 && x < 5, 'Hon sitter mellan två andra'], [x => g[x - 1]?.t || g[x + 1]?.t, 'Någon bredvid henne har hatt']);
    const sant = blanda(q.filter(z => z[0](key)), r).slice(0, 3), kvar = l => [0, 1, 2, 3, 4, 5].filter(x => l.every(z => z[0](x))).length;
    if (kvar(sant) === 1 && sant.every((_, i) => kvar(sant.filter((_, j) => j !== i)) > 1)) return { g, key, led: sant.map(z => z[1]) };
  }
  const al = perm([0, 1, 2, 3]);
  for (;;) {
    const ord = pick(al, r), q = [], ix = (o, a) => o.indexOf(a);
    for (let a = 0; a < 4; a++) { q.push([o => o[0] !== a, `${F(DJUR[a])} är inte först`], [o => o[3] !== a, `${F(DJUR[a])} är inte sist`]); for (let b = 0; b < 4; b++) if (a !== b) q.push([o => ix(o, a) < ix(o, b), `${F(DJUR[a])} före ${F(DJUR[b]).toLowerCase()}`], [o => ix(o, a) + 1 === ix(o, b), `${F(DJUR[b])} direkt efter ${F(DJUR[a]).toLowerCase()}`]); }
    const s = blanda(q.filter(z => z[0](ord)), r).slice(0, 3), kvar = l => al.filter(o => l.every(z => z[0](o))).length;
    if (kvar(s) === 1 && s.every((_, i) => kvar(s.filter((_, j) => j !== i)) > 1)) return { ord, led: s.map(z => z[1]), ner: [], h: 0 };
  }
}
const START = [[[.6, 3.0], [3, 2.6], [-.1, 3.1]], [[0, 3.1], [-1.2, 3.0], [2.7, 2.9]], [[0, 3.1], [.6, 3.0], [-.4, 3.0]], [[0, 2.8], [2.8, 2.7], [-1.8, 3.0]], [[0, 3.1], [2.7, 2.6], [-2.2, 2.6], [2.9, -2.4]]];
export class Vard {
  constructor(n, niva, sal) { this.S = { n, niva, sal, seed: 1, phase: 'intro', pt: 0, t: 0, q: 0, trap: -1, cab: 0, tt: 0, rr: 0, rk: -1, sp: 0, ev: [], ack: 0, tagna: 0, tid: 0, lam: 0, p: {}, d: {} }; this.evId = 0; this.ladda(sal); }
  ladda(sal) { const S = this.S; S.sal = sal; S.seed = Math.random() * 1e9 | 0; S.p = nyGata(sal, rng(S.seed)); S.phase = 'intro'; S.pt = 0; S.t = 0; S.trap = -1; S.anv = false; S.st = 0; S.lam = 0; this.amb = 15; this.nad = 11; this.spel = []; this.nyStart(true); }
  nyStart(forst) { const S = this.S, l = START[S.sal], s = forst ? l[0] : pick(l, Math.random); S.d = { pr: 0, x: s[0], z: s[1], sx: s[0], sz: s[1], po: forst ? 0 : pick([0, 2, 5], Math.random), mal: S.n === 2 ? Math.random() * 2 | 0 : 0 }; }
  ev(n, a = 0) { this.S.ev.push([++this.evId, n, a]); if (this.S.ev.length > 8) this.S.ev.shift(); }
  vit(i, P) { return this.S.n === 2 ? this.S.sal % 2 === i : !P[i].l; }
  ser(i, P) { const S = this.S, p = stann(S.n)[i], c = P[i], dx = S.d.x - p[0], dz = S.d.z - p[1], dy = .85 - 1.5, L = Math.hypot(dx, dy, dz), cp = Math.cos(c.p); return (-Math.sin(c.y) * cp * dx + Math.sin(c.p) * dy - Math.cos(c.y) * cp * dz) / L > .925; }
  steg(dt, P) {
    const S = this.S; S.pt += dt; if (S.phase !== 'end' && S.phase !== 'over') S.tid += dt; if (S.lam > 0) S.lam -= dt;
    if (S.phase === 'intro') { if (S.pt > 7) { S.phase = 'play'; S.pt = 0; } return; }
    if (S.phase === 'open') { if (S.pt > 4.8) { if (S.sal >= 4) { S.phase = 'end'; S.pt = 0; } else this.ladda(S.sal + 1); } return; }
    if (S.phase === 'scare') { if (S.pt > 2.2) { if (S.n === 2 || !S.anv) { S.phase = 'trap'; S.pt = 0; S.cab = Math.random() * 3 | 0; S.tt = S.n === 2 ? [40, 32, 25][S.niva] : [11, 9, 8][S.niva]; S.rr = 0; S.rk = -1; S.sp = 0; S.anv = true; } else { S.phase = 'over'; S.pt = 0; } } return; }
    if (S.phase === 'trap') {
      S.tt -= dt; if (S.n === 2) { const q = P[1 - S.trap], m = /^skap([012])$/.exec(q.h || ''); if (m && !this.slapp) { if (+m[1] !== S.rk) { S.rk = +m[1]; S.rr = 0; } S.rr += dt / 2.2; if (S.rr >= 1) { if (S.rk === S.cab) this.fri(); else { this.ev('tomt', S.rk); S.tt -= 5; S.rr = 0; this.slapp = true; } } } else { S.rr = 0; S.rk = -1; if (!m) this.slapp = false; } }
      if (S.phase === 'trap' && S.tt <= 0) { S.phase = 'over'; S.pt = 0; this.ev('fniss', 9); } return;
    }
    if (S.phase !== 'play') return;
    S.t += dt; const d = S.d, p = S.p, sp = stann(S.n); if (this.nad > 0) this.nad -= dt;
    if (S.sal === 2) { p.vev = P.some(c => c.h === 'vev'); if (p.vev) p.sl = Math.min(12, p.sl + dt * 3.8); else p.sl = Math.max(0, p.sl - dt); }
    if (S.sal === 4 && p.ner.length === 4) { const h = new Set(P.map(c => c.h).filter(x => /^hjul/.test(x || ''))).size; if (h >= S.n) { p.h += dt / 7; if (p.h >= 1) { this.klar(); return; } } else p.h = Math.max(0, p.h - dt * .06); }
    const sedd = S.lam <= 0 && P.some((c, i) => i < S.n && this.vit(i, P) && this.ser(i, P)), sover = S.sal === 2 && p.sl > 0;
    if (sedd) { S.st += dt; this.osedd = 0; if (S.st > 2.4 && d.pr > .04) { const pr = d.pr; this.ev('bort'); this.nyStart(); S.d.pr = Math.max(0, pr - .55); S.lam = .55; S.st = 0; this.flytta(); } }
    else { S.st = 0; if (this.nad <= 0 && !sover) { if (!this.osedd) d.po = pick(d.pr > .45 ? [1, 3, 4, 5] : [0, 1, 2, 3, 4], Math.random); this.osedd = 1; d.pr += dt / (SALAR[S.sal].tid * [1.55, 1, .68][S.niva] * (S.n === 1 ? 1.2 : 1)); if (S.sal === 4 && p.ner.length === 4) d.pr += dt / 60; this.flytta(); if (d.pr >= 1) { S.phase = 'scare'; S.pt = 0; S.trap = d.mal; S.tagna++; this.ev('tagen', d.mal); this.slapp = true; return; } } }
    this.amb -= dt; if (this.amb < 0) { this.amb = 12 + Math.random() * 13; let l = ['fniss', 'visk', 'knarr', 'bank', 'spring', 'skugga']; if (S.niva > 0 && d.pr < .7 && S.t - (this.sl || -99) > 45) l.push('slackt', 'slackt'); const e = pick(l.filter(x => x !== this.sistE), Math.random); this.sistE = e; if (e === 'slackt') { this.sl = S.t; S.lam = 2.4; } this.ev(e, Math.random() * 3 | 0); }
  }
  flytta() { const S = this.S, d = S.d, m = stann(S.n)[d.mal], dx = d.sx - m[0], dz = d.sz - m[1], L = Math.hypot(dx, dz), k = Math.min(1, d.pr), r = L + (.72 - L) * k, a = Math.atan2(dx, dz) + Math.sin(k * 7) * .1 * (1 - k); d.x = m[0] + Math.sin(a) * r; d.z = m[1] + Math.cos(a) * r; d.x = Math.max(-3.05, Math.min(3.05, d.x)); }
  fri() { const S = this.S; S.phase = 'play'; S.pt = 0; S.trap = -1; this.nyStart(); this.nad = 8; this.ev('fri', S.cab); }
  klar() { const S = this.S; S.phase = 'open'; S.pt = 0; this.ev('klar'); }
  fel() { const S = this.S; S.d.pr = Math.min(.88, S.d.pr + .2); this.nad = 0; this.flytta(); this.ev('fel'); }
  gor(i, k, P) {
    const S = this.S, p = S.p; let m; if (typeof k !== 'string') return;
    if (k === 'igen') { if (S.phase === 'over') this.ladda(S.sal); return; }
    if (k === 'banka') { if (S.phase === 'trap' && S.trap === i) { this.ev('bank', S.cab); if (S.n === 1 && ++S.sp >= 14) this.fri(); } return; }
    if (S.phase !== 'play' || !this.vit(i, P)) return;
    if (S.sal === 0) { if (m = /^(upp|ned)([0-3])$/.exec(k)) { p.set[m[2]] = (p.set[m[2]] + (m[1] === 'upp' ? 1 : 9)) % 10; this.ev('klick'); } else if (k === 'dra') { this.ev('spak', 9); p.ord.every((f, j) => p.dig[f] === p.set[j]) ? this.klar() : this.fel(); } }
    if (S.sal === 1) { if (m = /^oga([0-2])$/.exec(k)) { p.set[m[1]] = p.set[m[1]] % 5 + 1; this.ev('klick'); } else if (k === 'vack') p.sol.every((c, j) => c === p.set[j] - 1) ? this.klar() : this.fel(); }
    if (S.sal === 2 && (m = /^kl([0-4])$/.exec(k))) { const f = p.lay[m[1]]; this.ev('klocka', +m[1]); if (f === p.ord[p.got]) { if (++p.got === 5) this.klar(); } else { p.got = f === p.ord[0] ? 1 : 0; if (!p.got) { p.sl = Math.min(p.sl, 1.5); this.fel(); } } }
    if (S.sal === 3 && (m = /^ta([0-5])$/.exec(k))) +m[1] === p.key ? this.klar() : this.fel();
    if (S.sal === 4 && (m = /^sp([0-3])$/.exec(k)) && !p.ner.includes(+m[1])) { p.ner.push(+m[1]); this.ev('spak', +m[1]); if (p.ord[p.ner.length - 1] !== +m[1]) { p.ner = []; this.fel(); } else if (p.ner.length === 4) this.ev('fyra'); }
  }
}
