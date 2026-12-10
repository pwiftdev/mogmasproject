// Position inside the 16x16 wall sprite sheet (src/assets/wall.png), as CSS variables.
export const wpos = (k) => ({ '--x': k % 16, '--y': Math.floor(k / 16) });
export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
