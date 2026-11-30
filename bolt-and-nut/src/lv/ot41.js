// Overtime 41. Unlocks after Shift 32. Uses: factory clocks driving two shuttles and a sideways belt.
// 1. Two shuttles on two clocks: the first carries you out, the second leaves just after it arrives. Change trains.
// 2. Cross traffic: a belt runs across the lane toward the drop, and only turns round on the orange clock.
const BW = (L, x0, x1, top, h = 10) => L.box(x0, -9.5, x1, -8, top - 6, top + h, 'backwall');

export default {
  name: 'Rush Job', sub: 'Overtime. Change shuttles on the move, then beat the cross traffic.', theme: 3, after: 31,
  intro: ['Overtime, and it is a rush job. Two shuttles, one change, and a belt that would very much like you to leave the building by the front.'],
  build(L) {
    L.start(2.5, -3, 2.5, -5.5);
    L.floor(0, -8, 8, 0, 0); BW(L, 0, 66, 0);
    /* ---- 1. Two shuttles on two clocks. The second leaves 0.6 s after the first arrives. */
    L.clock(6.5, -7.3, 4, 2.5, 2.5, 0);
    L.clock(28.5, -7.3, 5, 2.5, 2.5, 2.4);
    L.mover(8.2, -6.5, 11.4, -1.5, 0, [[0, 0, 0], [8, 0, 0]], 4, [4]);
    L.mover(20, -6.5, 23.2, -1.5, 0, [[0, 0, 0], [8, 0, 0]], 4, [5]);
    L.floor(31.4, -8, 40, 0, 0);
    /* ---- 2. Cross traffic: a belt across the lane, toward the front edge, reversed on the orange clock */
    L.clock(38.5, -7.3, 2, 2.4, 2.4, 0);
    L.conveyor(40, -8, 52, 0, 0, 0, 9, [2]);
    L.laser(45.85, -8, 46.15, 0, 0, 4, [2]); // the traffic light: on while the belt runs to the edge
    L.floor(52, -8, 66, 0, 0);
    L.exit(60, -6.5, 64.5, -1.5, 0);
    // golden cog: hanging over the cross traffic at the back. Nut launches Bolt to it from the belt, on the beat.
    L.cog(46, 4, -7.2);
    L.checkpoint(32, -8, 37, 0, 33.5, -3, 33.5, -5.5);
    L.checkpoint(52.5, -8, 58, 0, 54, -3, 54, -5.5);
    L.zone('shuttle', 3, -8, 8, 0);
    L.zone('belt', 33, -8, 39, 0);
    L.zone('end', 59, -8, 66, 0);
    L.sign(18, 2.4, -7.9, 'CHANGE HERE');
    L.sign(46, 2.4, -7.9, 'CROSS TRAFFIC');
  },
  zones: {
    shuttle: { say: ['Two shuttles. The green one takes you halfway. The purple one leaves for the far side a moment after the green one gets there. Change quickly.'], hint: 'Ride the green shuttle out. As soon as it stops at the far end, hop onto the purple one before it leaves. If you miss it, ride the green one home and try again.' },
    belt: { say: ['This belt runs across the lane, toward the edge. It only runs the safe way while the orange clock does, and the laser in the middle only rests then too. Do not cross on the tock.'], hint: 'Wait at the edge of the belt. When the orange bulb lights, the belt runs toward the back wall. Cross then, near the back.' },
    end: { say: ['Rush job done. On time, even. Nobody will believe it. I will write it down.'] },
  },
  outro: 'Overtime done. That was a rush job and it shows. In a good way. Mostly.',
};
