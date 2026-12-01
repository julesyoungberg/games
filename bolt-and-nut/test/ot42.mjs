import { Bot } from './bot.mjs';
import level from '../src/lv/ot42.js';
const t = new Bot(level), w = t.w;
const ch = c => !!w.channels[c];
const tin = (on, ph) => ((w.t + ph) % (2 * on)); // time into this clock's cycle
const zaps = () => JSON.stringify(w.stats.zaps) + JSON.stringify(w.stats.falls);
const both = (xb, xn) => [u => u.steer(u.b, xb, -3.2), u => u.steer(u.n, xn, -4.8)];
// 1. Fan relay. Board the green fan as it starts.
t.both(7.6, -3.2, 7.6, -4.8, 4);
t.waitFor(u => ch(4), 6); t.waitFor(u => !ch(4), 6); t.waitFor(u => ch(4), 6);
t.run(1.9, ...both(11.75, 11.75));
console.log('in green fan', t.st(), zaps());
t.run(0.9, ...both(19.25, 19.25));
console.log('in purple fan', t.st(), 'ch5', ch(5), zaps());
t.waitFor(u => tin(2.4, 2.4) > 1.9, 3, ...both(19.25, 19.25));
t.run(0.9, ...both(26.75, 26.75));
console.log('in last green fan', t.st(), zaps());
t.waitFor(u => tin(2.4, 0) > 1.0, 3, ...both(26.75, 26.75));
t.run(1.4, ...both(33, 33));
console.log('relay done', t.st(), zaps());
// 2. Up a floor
t.both(39.6, -3.2, 39.6, -4.8, 3);
t.waitFor(u => !ch(2), 6); t.waitFor(u => ch(2), 6);
t.run(1.0, ...both(43.75, 43.75));
t.waitFor(u => tin(1.9, 0) > 1.5, 3, ...both(45.2, 45.2));
console.log('in orange fan', t.st(), w.t.toFixed(2), zaps());
t.run(0.9, ...both(51.25, 51.25));
console.log('to pink', t.st(), w.t.toFixed(2), 'ch3', ch(3), zaps());
t.waitFor(u => ((w.t + 2.2) % 3.8) > 2.2, 3, ...both(51.25, 51.25));
console.log('top of pink fan', t.st(), zaps());
t.run(1.2, ...both(58, 58));
console.log('up', t.st(), zaps());
t.both(62, -3, 62, -5, 4); t.idle(1);
console.log(t.st(), 'complete', w.complete, t.log);
const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; };
// cog: ride the purple fan to the top at the back
{ const u = new Bot(level); put(u.b, 19.25, 0, -4); put(u.n, 2, 0.46, -4); u.w.t = 2.45; u.run(1.0, () => ({})); u.run(0.8, x => x.steer(x.b, 19.25, -6.8)); u.idle(0.5);
  console.log('cog', u.w.cogs[0].got, u.pos(u.b)); }
// shortcut checks
{ const u = new Bot(level); put(u.b, 11.75, 2, -4); put(u.n, 2, 0.46, -4); u.w.t = 2.5; u.idle(1.5);
  console.log('Relay: sit in a resting fan (zapped should be true)', u.w.stats.zaps[0] > 0); }
{ const u = new Bot(level); put(u.b, 7.6, 0.56, -4); put(u.n, 6.5, 0.46, -4); u.w.t = 2.5; u.run(2, () => ({ mx: 1, jump: true }));
  console.log('Relay: jump in while the green fan rests (zapped or fell should be true)', u.w.stats.zaps[0] + u.w.stats.falls[0] > 0); }
{ const u = new Bot(level); put(u.b, 51.25, 2, -4); put(u.n, 2, 0.46, -4); u.w.t = 3.0 - 2.2 + 3.8 * 2; u.idle(2);
  console.log('Up: ride the pink fan after it stops (zapped should be true)', u.w.stats.zaps[0] > 0); }
console.log('complete', w.complete);
