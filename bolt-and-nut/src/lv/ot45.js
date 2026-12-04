// Overtime 45, Carousel. Unlocks after Shift 32. Uses: four platforms sliding front to back over a pit at different speeds, and a laser curtain on a clock at the far side.
// Hop from platform to platform as they line up, then wait on the last one for the curtain to rest.
const BW = (L, x0, x1, top, h = 10) => L.box(x0, -9.5, x1, -8, top - 6, top + h, 'backwall');
const SLIDER = (L, x0, speed) => L.mover(x0, -3.25, x0 + 3, -0.75, 0, [[0, 0, 0], [0, 0, -4.4]], speed);

export default {
  name: 'Carousel', sub: 'Overtime. Four platforms, four speeds, one way across.', theme: 8, after: 31,
  intro: ['Overtime, and someone has built a carousel. Four platforms slide back and forth over the pit, each at its own speed, and none of them will wait for you.'],
  build(L) {
    L.start(2.5, -3, 2.5, -5.5);
    L.floor(0, -8, 8, 0, 0); BW(L, 0, 46, 0);
    SLIDER(L, 9.5, 2.0);
    SLIDER(L, 14.5, 3.1);
    SLIDER(L, 19.5, 2.4);
    SLIDER(L, 24.5, 3.6);
    L.clock(36.5, -7.3, 4, 2.0, 2.0, 0);
    L.laser(29.5, -8, 29.8, 0, 0, 6, [4]);
    L.floor(29.5, -8, 46, 0, 0);
    L.exit(39, -6.5, 43.5, -1.5, 0);
    // golden cog: above the second platform's far end of travel, at the back. Nut launches Bolt up from it.
    L.cog(16, 4.2, -7.3);
    L.zone('ride', 3, -8, 8, 0);
    L.zone('end', 38, -8, 46, 0);
    L.sign(4, 2.4, -7.9, 'ALL ABOARD');
  },
  zones: {
    ride: { say: ['Four platforms, sliding front to back. Wait until the next one lines up with yours, then hop. Both of you. On the last one, wait for the green clock before you step through the curtain.'], hint: 'Stand in the middle of each platform. When the next platform is level with yours, front to back, jump across. On the last platform, hop off when the green bulb is lit.' },
    end: { say: ['Off the carousel, and nobody is dizzy. I am a bit. I watched.'] },
  },
  outro: 'Overtime done. The carousel keeps going round without you. It will be fine.',
};
