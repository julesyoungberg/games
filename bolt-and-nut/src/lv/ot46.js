// Overtime 46, Paternoster. Unlocks after Shift 32. Uses: three lifts going up and down at different speeds, and a clocked laser on the top floor.
// Ride a lift up, hop to the next as they pass each other, and step off at the top while the laser rests.
const BW = (L, x0, x1, top, h = 10) => L.box(x0, -9.5, x1, -8, top - 6, top + h, 'backwall');
const Y = 6;
const LIFT = (L, x0, speed) => L.mover(x0, -5.5, x0 + 3, -2.5, 0, [[0, 0, 0], [0, Y, 0]], speed);

export default {
  name: 'Paternoster', sub: 'Overtime. Three lifts, no buttons, no patience.', theme: 9, after: 31,
  intro: ['Overtime, and the lifts here never stop. Three of them, up and down, each at its own speed. The top floor is a long way up, and the laser up there runs on the clock.'],
  build(L) {
    L.start(2.5, -3, 2.5, -5.5);
    L.floor(0, -8, 8, 0, 0); BW(L, 0, 34, Y);
    LIFT(L, 8.5, 1.6);
    LIFT(L, 12.5, 2.3);
    LIFT(L, 16.5, 1.9);
    L.floor(20, -8, 34, 0, Y);
    L.clock(24, -7.3, 4, 2.2, 2.2, 0, Y);
    L.laser(20.2, -8, 20.5, 0, Y, Y + 4, [4]);
    L.exit(28, -6.5, 32.5, -1.5, Y);
    // golden cog: hanging in the gap between the first two lifts. Jump for it from a lift on the way up
    L.cog(12, 4.6, -4);
    L.zone('lifts', 3, -8, 8, 0);
    L.zone('end', 27, -8, 34, 0, Y - 1, 50);
    L.sign(4, 2.4, -7.9, 'GOING UP');
  },
  zones: {
    lifts: { say: ['Three lifts, three speeds, and none of them stop for long. Hop to the next one when it is level with yours, or a little below.'], hint: 'Ride the first lift. When the second one comes level, hop across, then the same to the third. At the top, wait for the green bulb before you step off past the laser.' },
    end: { say: ['Top floor. Everybody out. Mind the doors. There are no doors. Mind them anyway.'] },
  },
  outro: 'Overtime done. The lifts are still going up and down. Somebody should tell them.',
};
