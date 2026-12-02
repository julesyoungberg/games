// Overtime 43, Lights Out. Unlocks after Shift 32. Uses: factory clocks on three different beats driving laser curtains and vanishing floors.
// 1. Five laser curtains on two clocks that take turns: green curtains rest together, then purple ones.
// 2. Two of the pockets between curtains have floors on a third, slower clock. Watch it too.
const BW = (L, x0, x1, top, h = 10) => L.box(x0, -9.5, x1, -8, top - 6, top + h, 'backwall');
const CURTAIN = (L, x, ch) => L.laser(x - 0.15, -8, x + 0.15, 0, 0, 6, [ch]);

export default {
  name: 'Lights Out', sub: 'Overtime. Red light, green light, no floor.', theme: 6, after: 31,
  intro: ['Overtime, lights out. Five laser curtains on the factory clock, and two of the floors between them go out for a break on a slower clock. Nobody told the floors about the curtains.'],
  build(L) {
    L.start(2.5, -3, 2.5, -5.5);
    BW(L, 0, 40, 0);
    L.clock(6.5, -7.3, 4, 1.6, 1.6, 0);
    L.clock(4.5, -7.3, 5, 1.6, 1.6, 1.6);
    L.clock(8.5, -7.3, 2, 4.8, 1.6, 0.8);
    L.floor(0, -8, 14.5, 0, 0);
    L.bridge(14.5, -8, 19, 0, 0, [2]);
    L.floor(19, -8, 23.5, 0, 0);
    L.bridge(23.5, -8, 28, 0, 0, [2]);
    L.floor(28, -8, 40, 0, 0);
    CURTAIN(L, 10, 4); CURTAIN(L, 14.5, 5); CURTAIN(L, 19, 4); CURTAIN(L, 23.5, 5); CURTAIN(L, 28, 4);
    L.exit(33, -6.5, 37.5, -1.5, 0);
    // golden cog: high over the middle pocket. Nut launches Bolt up to it.
    L.cog(21.25, 4.3, -5.6);
    L.zone('watch', 2, -8, 9, 0);
    L.zone('end', 32, -8, 40, 0);
    L.sign(3, 2.4, -7.9, 'LIGHTS OUT');
  },
  zones: {
    watch: { say: ['Green curtains rest while the green clock runs, purple ones while the purple clock runs. The orange clock runs the two floors that come and go. Do not wait on a floor that is about to leave.'], hint: 'Go through each curtain while its clock is lit. Before stepping into a pocket with a missing floor, check the orange clock: go when it has just lit, and keep moving.' },
    end: { say: ['Lights out, and everyone made it. Nothing to report. Except you two, who were magnificent. I will report that.'] },
  },
  outro: 'Overtime done. The curtains have closed for the night. Take a bow anyway.',
};
