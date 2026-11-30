import { Bot } from './bot.mjs';
import level from '../src/lv/ot41.js';
const t = new Bot(level), w = t.w;
const ch = c => !!w.channels[c];
const A = w.movers[0], Bm = w.movers[1];
const ax = () => A.min.x, bx = () => Bm.min.x;
// 1. Shuttles: board green at home, ride to the far end, hop onto purple
t.both(7.4, -3, 7.4, -5);
t.waitFor(u => ch(4), 6); t.waitFor(u => !ch(4) && ax() < 8.25, 8);
t.both(10.6, -3, 10.6, -5, 2);
t.waitFor(u => ch(4), 6);
t.waitFor(u => ax() > 16.1, 4, u => u.steer(u.b, ax() + 2.6, -3), u => u.steer(u.n, ax() + 2.6, -5));
console.log('green at the far end', t.st(), w.t.toFixed(2), 'purple', bx().toFixed(2));
t.run(0.45, u => u.steer(u.b, 21.2, -3), u => u.steer(u.n, 21.2, -5));
console.log('changed', t.st(), 'purple', bx().toFixed(2), 'falls', JSON.stringify(w.stats.falls));
t.waitFor(u => bx() > 27.9, 4, u => u.steer(u.b, bx() + 1.6, -3), u => u.steer(u.n, bx() + 1.6, -5));
t.both(34, -3, 34, -5, 3);
console.log('shuttles done', t.st(), 'falls', JSON.stringify(w.stats.falls));
// 2. Cross traffic: wait at the edge near the back, cross on orange
t.both(39.4, -7, 39.4, -5.8, 3);
t.waitFor(u => !ch(2), 6); t.waitFor(u => ch(2), 6);
t.run(2.3, u => u.steer(u.b, 53.5, -7), u => u.steer(u.n, 53.5, -5.8));
console.log('crossed', t.st(), 'falls', JSON.stringify(w.stats.falls));
t.both(62, -3, 62, -5, 4); t.idle(1);
// cog: Nut launches Bolt from the belt while it runs to the back
{ const u = new Bot(level); const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; };
  put(u.b, 46, 0.56, -7.4); put(u.n, 46, 0.46, -6.2); u.w.t = 0.05; u.idle(0.2); u.tick({}, { power: true }); u.run(0.6, () => ({ mz: -0.3 })); u.idle(1);
  console.log('cog', u.w.cogs[0].got); }
// shortcut checks
{ const u = new Bot(level); const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; }; put(u.b, 39.4, 0.56, -7.5); u.w.t = 2.3; u.run(3, () => ({ mx: 1, mz: -1 }));
  console.log('Cross traffic: cross while it runs to the edge (zapped or fell should be true)', u.w.stats.falls[0] + u.w.stats.zaps[0] > 0); }
{ const u = new Bot(level); const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; }; put(u.b, 7.6, 0.56, -4); put(u.n, 6.5, 0.46, -4); u.idle(0.2); u.tick({}, { power: true }); u.run(2, () => ({ mx: 1 }));
  console.log('Shuttle: launch out over the gap (fell should be true)', u.w.stats.falls[0] > 0 || u.b.pos.y < -1); }
console.log(t.st(), 'complete', w.complete, t.log);
