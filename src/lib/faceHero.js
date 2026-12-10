// The giant pixel face of Mog #0 in the hero. Eyes follow the cursor, pixels twitch,
// the mouth changes mood, the aura twinkles and bursts on tap, and the cursor leaves a gold trail.
// Returns a cleanup function.
export function startFace(hero, cv, copy, F, SKY) {
  const cx = cv.getContext('2d');
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const base = F.base.map(([x, y, c]) => ({ x, y, c: '#' + c }));
  const inBase = new Set(base.map((p) => p.x + ',' + p.y));
  const edge = base.filter((p) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => !inBase.has(p.x + a + ',' + (p.y + b))));
  const aura = F.aura.map(([x, y, c, lv], i) => ({ x, y, c: '#' + c, lv: lv ?? 1, h: ((i * 7919) % 100) / 100 }));
  const MO = {};
  for (const k in F.mouths) MO[k] = F.mouths[k].map(([x, y, c]) => ({ x, y, c: '#' + c }));
  const LENS = [{ x: 11, c: '#ff2a3a', p: '#5c000c' }, { x: 18, c: '#2ad0ff', p: '#06384d' }];

  let W = 0, H = 0, D = 1, cell = 20, ox = 0, oy = 0, cols = 0, rows = 0, mobile = false;
  const sky = document.createElement('canvas'); // Winter Sunset sky, pre-rendered on the shared pixel grid
  const size = () => {
    D = Math.min(2, window.devicePixelRatio || 1);
    W = hero.clientWidth;
    mobile = W < 900;
    if (mobile) {
      cell = Math.max(10, Math.floor(W / 23));
      hero.style.minHeight = Math.ceil(copy.offsetHeight + 31 * cell + 8) + 'px';
    } else hero.style.minHeight = '';
    H = hero.clientHeight;
    if (!mobile) cell = Math.max(12, Math.floor(H / 28.5));
    const fx = mobile
      ? W / 2
      : Math.min(W - Math.max(W * 0.04, 16) - 11 * cell,
          Math.max(W * 0.64, copy.getBoundingClientRect().right - hero.getBoundingClientRect().left + 10 * cell));
    ox = Math.round(fx - 17 * cell);
    oy = mobile ? H - 32 * cell : Math.round(-1.6 * cell);
    cols = Math.ceil(W / cell) + 2;
    rows = Math.ceil(H / cell) + 2;
    cv.width = Math.round(W * D);
    cv.height = Math.round(H * D);
    // paint the sky once per resize: rows stretch the 25 sunset rows over the hero's height,
    // columns repeat the 32-px pattern (every other copy mirrored so it never visibly tiles)
    sky.width = cv.width; sky.height = cv.height;
    const sx = sky.getContext('2d');
    const gx0 = Math.floor(-ox / cell) - 1, gy0 = Math.floor(-oy / cell) - 1;
    const nRows = Math.ceil(H / cell) + 2, nCols = Math.ceil(W / cell) + 2;
    for (let j = 0; j < nRows; j++) {
      const gy = gy0 + j;
      const r = Math.max(0, Math.min(SKY.h - 1, Math.floor((j / (nRows - 1)) * SKY.h)));
      for (let i = 0; i < nCols; i++) {
        const gx = gx0 + i, m = ((gx % 64) + 64) % 64, c = m < 32 ? m : 63 - m;
        sx.fillStyle = '#' + SKY.px[r][c];
        sx.fillRect((ox + gx * cell) * D, (oy + gy * cell) * D, Math.ceil(cell * D) + 1, Math.ceil(cell * D) + 1);
      }
    }
  };
  const ro = new ResizeObserver(size);
  ro.observe(hero);
  ro.observe(copy);
  size();

  let mx = null, my = null, lastMove = 0, speed = 0, mouth = 'Buck Teeth', mouthUntil = 0, blinkAt = 2000, burst = 0, inside = false;
  const trail = new Map(), tw = new Map();
  let band = null, nextBand = 3000, nextTw = 0;
  const timers = new Set();
  const setMouth = (m, ms) => { mouth = m; mouthUntil = performance.now() + ms; };

  const onMove = (e) => {
    const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, now = performance.now();
    if (mx !== null) speed = Math.max(speed, Math.hypot(x - mx, y - my) / Math.max(8, now - lastMove));
    mx = x; my = y; lastMove = now; inside = true;
    trail.set(Math.floor((x - ox) / cell) + ',' + Math.floor((y - oy) / cell), now);
  };
  const onLeave = () => { inside = false; setMouth('Flat', 1400); };
  const onEnter = () => setMouth('Grin', 900);
  const onDown = (e) => {
    if (e.target.closest('.btn')) return;
    burst = 1;
    setMouth('Surprised', 700);
    const t = setTimeout(() => { timers.delete(t); setMouth('Tongue Out', 1100); }, 700);
    timers.add(t);
  };
  hero.addEventListener('pointermove', onMove);
  hero.addEventListener('pointerleave', onLeave);
  hero.addEventListener('pointerenter', onEnter);
  hero.addEventListener('pointerdown', onDown);

  // light snow that never stops: mostly single snow pixels, a few little plus-shaped flakes
  const snow = Array.from({ length: 22 }, (_, i) => ({ x: Math.random(), y: Math.random(), v: 0.35 + Math.random() * 0.6, big: i < 5, a: 0.55 + Math.random() * 0.4 }));
  const px = (x, y, c, a) => {
    cx.globalAlpha = a === undefined ? 1 : a;
    cx.fillStyle = c;
    cx.fillRect((ox + x * cell) * D, (oy + y * cell) * D, Math.ceil(cell * D), Math.ceil(cell * D));
  };

  let raf = 0, visible = true;
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; });
  io.observe(hero);

  const draw = (now) => {
    raf = requestAnimationFrame(draw);
    if (!visible) return;
    const t = now / 1000;
    speed *= 0.9;
    cx.setTransform(1, 0, 0, 1, 0, 0);
    cx.globalAlpha = 1;
    cx.drawImage(sky, 0, 0);
    const gx0 = -Math.ceil(ox / cell) - 1, gy0 = -Math.ceil(oy / cell) - 1;
    // snow
    if (!RM) for (const f of snow) {
      f.y += f.v * 0.0016;
      if (f.y > 1) { f.y = 0; f.x = Math.random(); }
      const sx_ = gx0 + Math.floor(f.x * cols), sy_ = gy0 + Math.floor(f.y * rows);
      px(sx_, sy_, '#fffaf0', f.a);
      if (f.big) { px(sx_ - 1, sy_, '#fffaf0', f.a * 0.7); px(sx_ + 1, sy_, '#fffaf0', f.a * 0.7); px(sx_, sy_ - 1, '#fffaf0', f.a * 0.7); px(sx_, sy_ + 1, '#fffaf0', f.a * 0.7); }
    }
    // cursor trail
    for (const [k, s] of trail) {
      const a = 1 - (now - s) / 700;
      if (a <= 0) { trail.delete(k); continue; }
      const [x, y] = k.split(',').map(Number);
      px(x, y, '#ffc21a', a * 0.85);
    }
    // aura: twinkles, bursts on tap
    burst *= 0.93;
    for (const p of aura) {
      const a = p.lv * (0.72 + 0.28 * Math.sin(t * 3 + p.h * 6.28));
      if (!RM && Math.sin(t * 7 + p.h * 40) > 0.96) continue;
      const dx = Math.round(Math.sign(p.x - 16.5) * burst * 3), dy = Math.round(Math.sign(p.y - 17) * burst * 3);
      px(p.x + dx, p.y + dy, p.c, a);
    }
    // twitch: a few edge pixels hop a cell; sometimes a band of rows slips
    if (!RM && now > nextTw) {
      nextTw = now + 70;
      const n = Math.random() < 0.5 + speed ? 1 + Math.floor(Math.random() * (2 + speed * 4)) : 0;
      for (let i = 0; i < n; i++) {
        const p = edge[Math.floor(Math.random() * edge.length)];
        tw.set(p, { dx: Math.random() < 0.5 ? -1 : 1, dy: Math.random() < 0.3 ? (Math.random() < 0.5 ? -1 : 1) : 0, until: now + 60 + Math.random() * 110 });
      }
    }
    if (!RM && now > nextBand) {
      band = { y: 4 + Math.floor(Math.random() * 24), h: 1 + Math.floor(Math.random() * 3), dx: Math.random() < 0.5 ? -1 : 1, until: now + 90 };
      nextBand = now + 2200 + Math.random() * 3000;
    }
    if (band && now > band.until) band = null;
    const inBand = (y) => (band && y >= band.y && y < band.y + band.h ? band.dx : 0);
    const off = (p) => {
      let dx = 0, dy = 0;
      const w = tw.get(p);
      if (w) { if (now > w.until) tw.delete(p); else { dx = w.dx; dy = w.dy; } }
      return [dx + inBand(p.y), dy];
    };
    for (const p of base) { const [dx, dy] = off(p); px(p.x + dx, p.y + dy, p.c); }
    // mouth: reacts to the cursor, idles through moods
    if (now > mouthUntil) {
      if (speed > 1.6) setMouth('Grin', 700);
      else if (inside && now - lastMove > 2500) setMouth('Mog Smirk', 1800);
      else setMouth(Math.random() < 0.7 ? 'Buck Teeth' : Math.random() < 0.5 ? 'Smile' : 'Mog Smirk', 1600 + Math.random() * 1600);
    }
    for (const p of MO[mouth]) px(p.x + inBand(p.y), p.y, p.c);
    // pupils behind the 3D lenses follow the cursor; idle glance when there is none
    let nx, ny;
    if (mx !== null && now - lastMove < 6000) { nx = (mx - (ox + 17 * cell)) / (W * 0.3); ny = my - (oy + 16.5 * cell); }
    else { nx = Math.sin(t * 0.7) * 1.2; ny = Math.sin(t * 0.45) * 50; }
    const pi = Math.max(0, Math.min(3, Math.round((Math.max(-1, Math.min(1, nx)) + 1) * 1.5))), pr = ny < 0 ? 16 : 17;
    const blink = now > blinkAt && now < blinkAt + 120;
    if (now > blinkAt + 120) blinkAt = now + 2200 + Math.random() * 3500;
    for (const L of LENS) {
      const bb = inBand(16);
      if (blink) { for (let i = 0; i < 5; i++) { px(L.x + i + bb, 16, '#ffffff'); px(L.x + i + bb, 17, L.p); } continue; }
      px(L.x + pi + bb, pr, L.p);
      px(L.x + pi + 1 + bb, pr, L.p);
    }
  };
  raf = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    timers.forEach(clearTimeout);
    hero.removeEventListener('pointermove', onMove);
    hero.removeEventListener('pointerleave', onLeave);
    hero.removeEventListener('pointerenter', onEnter);
    hero.removeEventListener('pointerdown', onDown);
    hero.style.minHeight = '';
  };
}
