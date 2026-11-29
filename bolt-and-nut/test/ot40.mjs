import { Bot } from './bot.mjs';
import level from '../src/lv/ot40.js';
const t = new Bot(level), w = t.w;
const ch = c => !!w.channels[c];
const LZ = w.lasers[0], BR = w.bridges[0], G = w.gates[0], cr = w.crates[0];
// 1. Treadmill: walk up the belt and hold short of the laser, then run when it turns
t.both(7.5, -3, 7.5, -5.5);
t.waitFor(u => !ch(4), 6);
t.run(2.2, u => u.steer(u.b, 16.3, -3), u => u.steer(u.n, 16.3, -5.5));
t.waitFor(u => ch(4), 6, u => u.steer(u.b, 16.3, -3), u => u.steer(u.n, 16.3, -5.5));
console.log('holding', t.st(), 'laser', LZ.on);
t.run(1.2, u => u.steer(u.b, 27, -2.5), u => u.steer(u.n, 27, -6.5));
t.both(29, -2.5, 25, -6.5, 3);
console.log('treadmill done', t.st(), 'zaps', JSON.stringify(w.stats.zaps));
// 2. Crate: Bolt grabs it and waits at the edge for the purple bridge
t.go(0, 29, -4, 4, 0.15); t.grab(-1, 0, 1.2);
console.log('holding crate', !!cr.pulledBy, t.pos(cr));
t.run(1.2, u => ({ power: true, ...u.steer(u.b, 32.2, -4) }), u => u.steer(u.n, 32.5, -2));
t.waitFor(u => !ch(5), 6, { power: true }); t.waitFor(u => ch(5), 6, { power: true });
t.run(2.2, u => ({ power: true, ...u.steer(u.b, 39.8, -6.5) }), u => u.steer(u.n, 39.5, -2.5));
t.run(0.6, () => ({ power: true, mx: 0.3 }));
t.idle(0.6);
console.log('delivered', t.pos(cr), 'plate', w.plates[0].pressed, 'falls', JSON.stringify(w.stats.falls), t.st());
t.waitFor(u => G.open > 0.95, 4);
t.go(0, 40, -2.5, 3); t.both(49, -2.5, 49, -4.5, 4); t.idle(1);
console.log(t.st(), 'gate', G.open.toFixed(2));
// cog: separate run of the treadmill section
{ const u = new Bot(level); const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; };
  put(u.n, 31, 0.46, -5.7); put(u.b, 31, 0.56, -6.9); u.idle(0.3); u.tick({}, { power: true }); u.run(0.6, () => ({ mz: -0.4 })); u.idle(1);
  console.log('cog', u.w.cogs[0].got); }
// shortcut checks
{ const u = new Bot(level); u.w.t = 2.1; const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; }; put(u.b, 16, 0.56, -4); u.run(1.5, () => ({ mx: 1 }));
  console.log('Treadmill: walk through while the clock rests (zapped should be true)', u.w.stats.zaps[0] > 0); }
{ const u = new Bot(level); const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; }; put(u.b, 33.5, 0.56, -4); u.w.t = 2.0; u.run(1.4, () => ({ mx: 1, jump: true }));
  console.log('Bridge: jump the gap while it is away (fell should be true)', u.w.stats.falls[0] > 0 || u.b.pos.y < -1); }
{ const u = new Bot(level); const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; }; put(u.b, 41.5, 0.56, -6.5); put(u.n, 43, 0.46, -3); u.idle(0.5); const open = u.w.gates[0].open > 0.5; u.run(2, () => ({}), () => ({ mx: 1 }));
  console.log('Gate: someone stands on the plate (gate opens, but then the plate-stander is stuck behind it)', open); }
console.log(t.st(), 'complete', w.complete, t.log);
