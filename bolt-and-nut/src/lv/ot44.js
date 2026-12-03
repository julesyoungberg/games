// Overtime 44, High Flyers. Unlocks after Shift 32. Uses: factory clocks driving two wired rings and an island that comes and goes.
// 1. Bolt rides the green ring out over the pit and drops onto the island while it is there, then reels Nut over.
// 2. The purple ring takes Bolt on to the far floor. Nut is still on the island, and the island is about to go. Reel her in fast.
const BW = (L, x0, x1, top, h = 10) => L.box(x0, -9.5, x1, -8, top - 6, top + h, 'backwall');

export default {
  name: 'High Flyers', sub: 'Overtime. Rings on the clock, an island on a break.', theme: 7, after: 31,
  intro: ['Overtime. High flyers only. Two rings that glide on the clock, one island in the middle that goes away now and then, and a long way down. Bolt flies. Nut gets reeled.'],
  build(L) {
    L.start(2.5, -3, 2.5, -5.5);
    L.floor(0, -8, 8, 0, 0); BW(L, 0, 40, 0);
    L.clock(6.5, -7.3, 4, 2.4, 2.4, 0);
    L.clock(4.5, -7.3, 3, 7.8, 1.8, 7.8); // the island: up for 7.8 s of every 9.6, from just before the green ring arrives
    L.anchor(9.5, 3.2, -6.8, { path: [[0, 0, 0], [5, 0, 0]], speed: 2.6, chs: [4] });
    L.bridge(15.5, -8, 18.5, -1.5, 0, [3]); // the island
    L.clock(17, -1.2, 2, 3.0, 1.8, 4.2);
    L.anchor(19.5, 3.2, -6.8, { path: [[0, 0, 0], [5, 0, 0]], speed: 2.6, chs: [2] });
    L.floor(25, -8, 40, 0, 0);
    L.exit(33, -6.5, 37.5, -1.5, 0);
    // golden cog: high over the back of the island. Nut launches Bolt up to it while the island is there.
    L.cog(17, 4.3, -6.2);
    L.checkpoint(26, -8, 31, 0, 27.5, -3, 27.5, -5.5);
    L.zone('fly', 3, -8, 8, 0);
    L.zone('end', 32, -8, 40, 0);
    L.sign(3, 2.4, -7.9, 'HIGH FLYERS');
  },
  zones: {
    fly: { say: ['Bolt, grab the green ring when its clock lights and ride it out. Drop onto the island while the pink clock has it up, and reel Nut over. Then the purple ring. Then reel her again, quickly. The island does not wait.'], hint: 'Grab the green ring as it starts to move and let go over the island. Reel Nut onto the island. When the purple clock lights, grab the purple ring, ride it to the far floor, and reel Nut over before the pink clock goes out.' },
    end: { say: ['High flyers, both of you. I closed my eyes for the middle bit. Do not tell anyone.'] },
  },
  outro: 'Overtime done. Nobody fell. The pit is disappointed. I am not.',
};
