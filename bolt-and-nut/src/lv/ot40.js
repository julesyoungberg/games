// Overtime 40. Unlocks after Shift 32. Uses: factory clocks driving a reversing belt, a laser and a bridge; carrying a crate.
// 1. Treadmill: the belt runs against you, except while the green clock runs, when it runs your way and the laser rests.
// 2. Bolt carries the crate over a bridge that only comes on the purple clock, onto the plate that holds the last gate open.
const BW = (L, x0, x1, top, h = 10) => L.box(x0, -9.5, x1, -8, top - 6, top + h, 'backwall');

export default {
  name: 'Time and a Half', sub: 'Overtime. The belt is against you. Mostly.', theme: 2, after: 31,
  intro: ['Overtime, at time and a half! The belt in here runs the wrong way, except when the clock says otherwise. The clock rarely says otherwise.'],
  build(L) {
    L.start(2.5, -3, 2.5, -5.5);
    L.floor(0, -8, 8, 0, 0); BW(L, 0, 52, 0);
    /* ---- 1. Treadmill: belt toward the start, reversed on the green clock; the laser rests on the same clock */
    L.clock(6.5, -7.3, 4, 2.0, 2.4, 0);
    L.conveyor(8, -8, 24, 0, 0, -4.5, 0, [4]);
    L.laser(17.5, -8, 17.8, 0, 0, 4, [4]);
    L.floor(24, -8, 34, 0, 0);
    /* ---- 2. Crate over the purple bridge onto the plate */
    L.crate(27, -4, 0);
    L.clock(32.5, -7.3, 5, 1.8, 2.2, 0);
    L.bridge(34, -8, 38.5, 0, 0, [5]);
    L.floor(38.5, -8, 52, 0, 0);
    L.plate(41.5, -6.5, 1, 0);
    L.gate(45, -8, 45.5, 0, 0, 4, [1]);
    L.exit(47.5, -6.5, 51.5, -1.5, 0);
    // golden cog: high by the back wall over the crate floor. Nut launches Bolt up to it.
    L.cog(31, 4.3, -7.2);
    L.checkpoint(24.5, -8, 30, 0, 26, -2.5, 26, -5.5);
    L.checkpoint(39, -8, 44.5, 0, 40, -2.5, 40, -4.5);
    L.zone('belt', 3, -8, 8, 0);
    L.zone('crate', 24.5, -8, 30, 0);
    L.zone('end', 46, -8, 52, 0);
    L.sign(14, 2.4, -7.9, 'WRONG WAY');
    L.sign(42, 2.4, -7.9, 'LOAD HERE');
  },
  zones: {
    belt: { say: ['The belt runs back toward you. When the green clock runs, it turns round, and the laser rests. That is your moment.'], hint: 'Wait on the belt short of the laser. When the green bulb lights, the belt turns your way and the laser goes off. Run.' },
    crate: { say: ['The last gate needs that crate on its plate. The plate is over a bridge that only comes on the purple clock. Bolt, you are on deliveries.'], hint: 'Bolt pulls the crate and carries it. Wait at the edge for the purple bulb, then carry it straight over the bridge and drop it on the plate. Nut follows on the same beat.' },
    end: { say: ['Delivered, on time and a half. Accounts will be in touch. Accounts are always in touch.'] },
  },
  outro: 'Overtime done. You have earned time and a half. Payable in narrator compliments. You are very punctual.',
};
