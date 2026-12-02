import { Bot } from './bot.mjs';
import level from '../src/lv/ot43.js';
const t = new Bot(level), w = t.w;
const ch = c => !!w.channels[c];
const left = (on, off, ph) => { const k = (w.t + ph) % (on + off); return k < on ? on - k : 0; }; // time left in this clock's on part
const st = () => w.t.toFixed(2) + ' ' + JSON.stringify(w.stats.zaps) + JSON.stringify(w.stats.falls);
const both = (x) => [u => u.steer(u.b, x, -3), u => u.steer(u.n, x, -5.2)];
const hold = (x, sec) => t.run(sec, ...both(x));
// each step: wait in the pocket at x0 until curtain open and (if needed) the next floor will stay long enough, then dash to x1
const dash = (x0, x1, open, safe, label) => {
  t.waitFor(u => open() && safe(), 12, ...both(x0));
  t.run(1.4, ...both(x1));
  console.log(label, t.st(), st());
};
t.both(9.4, -3, 9.4, -5.2, 4);
const g = () => left(1.6, 1.6, 0) > 0.3;
const pl = () => left(1.6, 1.6, 1.6), ol = () => left(4.8, 1.6, 0.8);
const ready = () => pl() > 0.2 && pl() < 0.55 && ol() > pl() + 1.0;
dash(9.4, 14.0, g, () => true, 'P1');
dash(14.0, 22.9, ready, () => true, 'P2+P3');
dash(22.9, 31, ready, () => true, 'P4+out');
t.both(35, -3, 35, -5, 4); t.idle(1);
const put = (p, x, y, z) => { p.pos = { x, y, z }; p.prev = { ...p.pos }; p.vel = { x: 0, y: 0, z: 0 }; };
{ const u = new Bot(level); put(u.b, 21.25, 0.56, -3.5); put(u.n, 21.25, 0.46, -2.3); u.idle(0.3); u.tick({}, { power: true }); u.idle(1.2); console.log('cog', u.w.cogs[0].got); }
// shortcut checks
{ const u = new Bot(level); put(u.b, 8.6, 0.56, -4); put(u.n, 2, 0.46, -4); u.w.t = 2.0; u.run(1.2, () => ({ mx: 1 }));
  console.log('Curtain: walk through a lit curtain (zapped should be true)', u.w.stats.zaps[0] > 0); }
{ const u = new Bot(level); put(u.b, 16.75, 0.56, -4); put(u.n, 2, 0.46, -4); u.w.t = 3.5; u.idle(2.5);
  console.log('Floor: wait in a pocket while its floor goes (fell should be true)', u.w.stats.falls[0] > 0); }
{ const u = new Bot(level); put(u.b, 9.4, 0.56, -4); put(u.n, 8.4, 0.46, -4); u.w.t = 2.0; u.idle(0.2); u.tick({}, { power: true }); u.run(1.5, () => ({ mx: 1 }));
  console.log('Curtain: Nut launches Bolt over a lit curtain (zapped should be true)', u.w.stats.zaps[0] > 0); }
console.log(t.st(), 'complete', w.complete, t.log);
