import { Bot } from './bot.mjs';
import level from '../src/lv/ot45.js';
const t = new Bot(level), w = t.w;
const ch = c => !!w.channels[c];
const M = w.movers;
const cz = m => (m.min.z + m.max.z) / 2, cx = m => (m.min.x + m.max.x) / 2;
const st = () => w.t.toFixed(2) + ' ' + JSON.stringify(w.stats.zaps) + JSON.stringify(w.stats.falls);
// one robot at a time: from (current) to mover k. who 0 Bolt, 1 Nut
const hop = (who, fromZ, k, label) => {
  const p = who ? t.n : t.b, m = M[k];
  const rideIdle = () => (who ? [{}, u => (fromZ ? u.steer(u.n, cx(fromZ), cz(fromZ)) : {})] : [u => (fromZ ? u.steer(u.b, cx(fromZ), cz(fromZ)) : {}), {}]);
  const [fa, fb] = rideIdle();
  const here = () => fromZ ? cz(fromZ) : p.pos.z;
  t.waitFor(u => Math.abs(cz(m) - here()) < 0.5 && Math.abs(m.delta.z) > 0 && Math.abs(cz(m) - p.pos.z) < 0.6, 15, fa, fb);
  for (let i = 0; i < 70; i++) { const s = t.steer(p, cx(m), cz(m)); const inp = { ...s, jump: i < 18 }; who ? t.tick({}, inp) : t.tick(inp, {}); if (i > 10 && p.grounded) break; }
  for (let i = 0; i < 6; i++) { const s = t.steer(p, cx(m), cz(m)); who ? t.tick({}, s) : t.tick(s, {}); }
  console.log(label, who ? 'Nut' : 'Bolt', t.st(), st(), 'on', p.ground === m);
};
// Bolt goes first, then Nut, each the whole way
const cross = (who) => {
  const p = who ? t.n : t.b;
  t.go(who, 7.4, -2, 4);
  hop(who, null, 0, 'm1'); hop(who, M[0], 1, 'm2'); hop(who, M[1], 2, 'm3'); hop(who, M[2], 3, 'm4');
  // off onto the far floor when the curtain rests
  t.waitFor(u => ch(4) && ((w.t % 4) < 1.0), 8, ...(who ? [{}, u => u.steer(u.n, cx(M[3]), cz(M[3]))] : [u => u.steer(u.b, cx(M[3]), cz(M[3])), {}]));
  for (let i = 0; i < 60; i++) { const inp = { mx: 1, mz: 0, jump: i >= 10 && i < 28 }; who ? t.tick({}, inp) : t.tick(inp, {}); }
  t.go(who, 33 + who, -4, 3);
  console.log('across', who ? 'Nut' : 'Bolt', t.st(), st());
};
cross(0); cross(1);
t.both(41, -3, 41, -5, 5); t.idle(1);
const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; };
{ let got = false; for (const tt of [0, 0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 2.8]) { const u = new Bot(level); u.idle(tt); const m = u.w.movers[1]; const z = (m.min.z + m.max.z) / 2; put(u.b, 16, 0.56, z - 0.55); put(u.n, 16, 0.46, z + 0.65); u.idle(0.1); u.tick({}, { power: true }); u.idle(1.2); if (u.w.cogs[0].got) { got = true; break; } } console.log('cog', got); }
{ const u = new Bot(level); u.w.t = 2.2; put(u.b, 31, 0.56, -4); put(u.n, 2, 0.46, -4); u.idle(0.05); put(u.b, 28.8, 0.56, -4); u.run(1, () => ({ mx: 1 }));
  console.log('Curtain: walk off the last platform while the curtain is lit (zapped should be true)', u.w.stats.zaps[0] > 0); }
{ const u = new Bot(level); put(u.b, 8.6, 0.56, -4); put(u.n, 7.4, 0.46, -4); u.idle(0.2); u.tick({}, { power: true }); u.run(3.5, () => ({ mx: 1 }));
  console.log('Pit: Nut launches Bolt into the pit (fell or landed on m1 should be true)', u.w.stats.falls[0] > 0 || u.b.ground === u.w.movers[0], u.pos(u.b)); }
console.log(t.st(), 'complete', w.complete, t.log);
