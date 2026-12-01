// Overtime 42. Unlocks after Shift 32. Uses: factory clocks driving fans over a pit, with a laser net under each fan while it rests.
// 1. Fan relay: three fans over the pit, on two clocks that take turns. Ride one up, drift to the next as it starts. Never be in a resting fan.
// 2. Up a floor: the same, faster, and the last fan has to lift you onto a higher floor.
const BW = (L, x0, x1, top, h = 10) => L.box(x0, -9.5, x1, -8, top - 6, top + h, 'backwall');
const Y = 3; // the upper floor at the end
const FAN = (L, x0, x1, top, ch) => { L.fan(x0, -6, x1, -2, -9, top + 9, [ch]); L.laser(x0, -6, x1, -2, -6, -5.4, [ch]); };

export default {
  name: 'Graveyard Shift', sub: 'Overtime. The fans take turns. So do you.', theme: 5, after: 31,
  intro: ['Overtime, the graveyard shift. The fans over the pit run on the factory clock, one after another, and the laser net underneath only rests while its fan runs. Keep moving.'],
  build(L) {
    L.start(2.5, -3, 2.5, -5.5);
    L.floor(0, -8, 8, 0, 0); BW(L, 0, 66, 0);
    /* ---- 1. Fan relay: green, purple, green. Each runs 2.4 s, then rests 2.4 s. */
    L.clock(6.5, -7.3, 4, 2.4, 2.4, 0);
    L.clock(4.5, -7.3, 5, 2.4, 2.4, 2.4);
    FAN(L, 10, 13.5, 3, 4);
    FAN(L, 17.5, 21, 3, 5);
    FAN(L, 25, 28.5, 3, 4);
    L.floor(30, -8, 40, 0, 0);
    /* ---- 2. Up a floor: orange then pink, faster, and the pink one lifts you up to the top floor */
    L.clock(38.5, -7.3, 2, 1.9, 1.9, 0);
    L.clock(36.5, -7.3, 3, 2.6, 1.2, 2.2); // starts a moment before the orange one stops, and runs longer
    FAN(L, 42, 45.5, 3, 2);
    FAN(L, 49.5, 53, Y + 2.5, 3);
    L.floor(55.5, -8, 66, 0, Y);
    L.exit(60, -6.5, 64.5, -1.5, Y);
    // golden cog: high at the back over the middle fan of the relay. Drift to the back wall at the top of its lift.
    L.cog(19.25, 4.1, -6.6);
    L.checkpoint(31, -8, 39, 0, 33, -3, 33, -5.5);
    L.zone('relay', 3, -8, 8, 0);
    L.zone('up', 31, -8, 39, 0);
    L.zone('end', 58, -8, 66, 0, Y - 1, 50);
    L.sign(4, 2.4, -7.9, 'FANS TAKE TURNS');
    L.sign(34, 2.4, -7.9, 'MIND THE NET');
  },
  zones: {
    relay: { say: ['Three fans, two clocks. When the green clock rests, the purple one runs, and the other way round. The laser net under a fan is only off while that fan blows.'], hint: 'Jump into the first fan while the green bulb is lit. Near the end of its turn, drift right toward the middle fan, which starts as the first one stops. Then the same again to the last fan, and off onto the floor.' },
    up: { say: ['Same again, faster, and the last fan goes up a floor. Ride it to the top before you step off.'], hint: 'Jump into the orange fan while it runs. As it slows, drift to the pink one. Ride the pink fan to the top, then step right onto the high floor.' },
    end: { say: ['Graveyard shift done. Nobody fell into the pit. I had a little speech ready. I will save it.'] },
  },
  outro: 'Overtime done. The fans have stopped taking turns. They are resting. So should you.',
};
