import { Bot } from './bot.mjs';
import level from '../src/lv/ot46.js';
const t = new Bot(level), w = t.w;
const Y = 6;
const ch = c => !!w.channels[c];
const M = w.movers, top = m => m.max.y, cx = m => (m.min.x + m.max.x) / 2;
const st = () => w.t.toFixed(2) + ' ' + JSON.stringify(w.stats.zaps) + JSON.stringify(w.stats.falls);
// both robots ride together, side by side in z
const hold = (m) => [u => u.steer(u.b, cx(m), -3.2), u => u.steer(u.n, cx(m), -4.8)];
const jumpTo = (m, sec = 1.1) => { for (let i = 0; i < sec * 60; i++) t.tick({ ...t.steer(t.b, cx(m), -3.2), jump: i < 16 }, { ...t.steer(t.n, cx(m), -4.8), jump: i < 16 }); };
t.both(7.4, -3.2, 7.4, -4.8, 4);
t.waitFor(u => top(M[0]) < 0.05 && Math.abs(M[0].delta.y) < 1e-6, 12);
jumpTo(M[0]); console.log('lift 1', t.st(), st());
for (const k of [1, 2]) {
  const a = M[k - 1], b = M[k];
  t.waitFor(u => Math.abs(top(b) - top(a)) < 0.6 && top(a) > 0.3, 15, ...hold(a));
  jumpTo(b); console.log('lift', k + 1, t.st(), st());
}
t.waitFor(u => top(M[2]) > Y - 0.2 && ch(4) && ((w.t % 4.4) < 1.2), 20, ...hold(M[2]));
t.run(1.2, u => u.steer(u.b, 23, -3.2), u => u.steer(u.n, 23, -4.8));
console.log('top', t.st(), st());
t.both(30, -3, 30, -5, 4); t.idle(1);
const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; };
{ const u = new Bot(level); put(u.b, 18, 0.56, -4); put(u.n, 16.9, 0.46, -4); u.idle(0.05); u.tick({}, { power: true }); u.run(2, () => ({ mx: 1 }));
  console.log('Top: Nut launches Bolt up from the ground (made it should be false)', u.b.pos.y > Y); }
{ const u = new Bot(level); u.w.t = 2.3; put(u.b, 19.6, Y + 0.56, -4); u.run(1, () => ({ mx: 1 }));
  console.log('Laser: step off while it is on (zapped should be true)', u.w.stats.zaps[0] > 0); }
{ let got = false; for (let tt = 0; tt < 8 && !got; tt += 0.25) { const u = new Bot(level); u.idle(0.1); const m = u.w.movers[0]; put(u.b, 10, 0.6, -4); put(u.n, 2, 0.46, -4); u.waitFor(x => m.max.y > 2.2 + (tt % 2) * 0.4 && m.delta.y > 0, 12); for (let i = 0; i < 60; i++) u.tick({ mx: 1, jump: i < 18 }, {}); if (u.w.cogs[0].got) got = true; } console.log('cog', got); }
console.log(t.st(), 'complete', w.complete, t.log);
