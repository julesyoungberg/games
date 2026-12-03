import { Bot } from './bot.mjs';
import level from '../src/lv/ot44.js';
const t = new Bot(level), w = t.w;
const ch = c => !!w.channels[c];
const [R1, R2] = w.anchors;
const reel = () => { t.tick({ mx: -0.3 }, {}); t.run(1.4, () => ({ power: true })); t.idle(0.3); };
const st = () => w.t.toFixed(2) + ' ' + JSON.stringify(w.stats.zaps) + JSON.stringify(w.stats.falls);
// 1. Green ring to the island
t.go(0, 8.4, -4); t.go(1, 6.8, -4);
t.waitFor(u => (w.t % 9.6) > 8, 12); t.waitFor(u => ch(4), 6);
let hung = false; for (let i = 0; i < 90 && !hung; i++) { t.tick({ mx: 0.25, mz: -0.3, power: true }, {}); hung = !!t.b.hang; }
console.log('ring 1', hung, t.st(), st());
t.waitFor(u => R1.x > 14.2, 4, { power: true });
t.tick({ mx: 1, jump: true }, {}); t.run(0.5, () => ({ mx: 1 })); t.run(0.6, u => u.steer(u.b, 17, -2.6)); t.idle(0.2);
console.log('island', t.st(), st(), 'island on', ch(3));
t.go(1, 8.0, -2.6); reel();
console.log('reeled 1', t.st(), st());
// 2. Purple ring, then reel Nut before the island goes
t.go(0, 18.5, -4.5, 2); t.go(1, 17.2, -2.6, 2);
t.waitFor(u => ch(2), 6);
hung = false; for (let i = 0; i < 90 && !hung; i++) { t.tick({ mx: 0.25, mz: -0.3, power: true }, {}); hung = !!t.b.hang; }
console.log('ring 2', hung, t.st(), st());
t.waitFor(u => R2.x > 24.2, 4, { power: true });
t.tick({ mx: 1, jump: true }, {}); t.run(0.5, () => ({ mx: 1 })); t.run(0.6, u => u.steer(u.b, 27.0, -2.6)); t.idle(0.1);
console.log('far floor', t.st(), st(), 'island on', ch(3));
reel();
console.log('reeled 2', t.st(), st());
t.both(35, -3, 35, -5, 5); t.idle(1);
const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; };
{ const u = new Bot(level); u.w.t = 3; u.idle(0.1); put(u.b, 17, 0.56, -4.1); put(u.n, 17, 0.46, -2.9); u.idle(0.3); u.tick({}, { power: true }); u.idle(1.2); console.log('cog', u.w.cogs[0].got, u.pos(u.b)); }
// shortcut checks
{ const u = new Bot(level); put(u.b, 7.6, 0.56, -4); put(u.n, 6.5, 0.46, -4); u.idle(0.2); u.tick({}, { power: true }); u.run(2, () => ({ mx: 1 }));
  console.log('Pit: Nut launches Bolt across without the ring (fell should be true)', u.w.stats.falls[0] > 0); }
{ const u = new Bot(level); u.w.t = 9.7; u.idle(0.1); put(u.b, 2, 0.56, -4); put(u.n, 17, 0.46, -3); u.idle(2.5);
  console.log('Island: wait on the island while it goes (fell should be true)', u.w.stats.falls[1] > 0); }
console.log(t.st(), 'complete', w.complete, t.log);
