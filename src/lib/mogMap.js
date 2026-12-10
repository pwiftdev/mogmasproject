// The zoomable, draggable map of all 9,999 Mogs. map.webp is a 100x100 grid of 32px Mogs;
// mogs.json holds "Species|Base|Rating|Aura|Headwear|Eyes|Background" per Mog.
// `root` is the map <section>; `say` shows a toast. Returns a cleanup function.
const N = 100, TOTAL = 9999;
const TC = [[1, '#a9a9b8', 'NPC'], [3, '#50dc78', 'Mid'], [5, '#50a0ff', 'Chad'], [7, '#be6eff', 'Mogger'], [9, '#ffc828', 'Ascended']];
const tierOf = (r) => [...TC].reverse().find((t) => r >= t[0]);

export function startMap(root, say) {
  const $ = (s) => root.querySelector(s);
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = $('.stage'), cv = $('#mcv'), ctx = cv.getContext('2d');
  const pc = $('#pcv').getContext('2d');
  let img = null, recs = null, S = 8, ox = 0, oy = 0, W2 = 0, H2 = 0, hov = -1, sel = 0, minR = 0, dpr = 1;
  const RT = new Uint8Array(N * N);
  let alive = true;

  const fit = () => { S = (Math.min(W2, H2) / N) * 0.96; ox = (W2 - S * N) / 2; oy = (H2 - S * N) / 2; };
  const minS = () => (Math.min(W2, H2) / N) * 0.6;
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#05061a';
    ctx.fillRect(0, 0, W2, H2);
    if (!img) return;
    ctx.imageSmoothingEnabled = false;
    const c0 = Math.max(0, Math.floor(-ox / S)), r0 = Math.max(0, Math.floor(-oy / S));
    const c1 = Math.min(N, Math.ceil((W2 - ox) / S)), r1 = Math.min(N, Math.ceil((H2 - oy) / S));
    if (c1 <= c0 || r1 <= r0) return;
    ctx.drawImage(img, c0 * 32, r0 * 32, (c1 - c0) * 32, (r1 - r0) * 32, ox + c0 * S, oy + r0 * S, (c1 - c0) * S, (r1 - r0) * S);
    if (minR && recs) {
      ctx.fillStyle = 'rgba(5,6,26,.86)';
      for (let r = r0; r < r1; r++) for (let c = c0; c < c1; c++) { const i = r * N + c; if (RT[i] < minR) ctx.fillRect(ox + c * S, oy + r * S, S, S); }
    }
    if (S >= 18) {
      ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 1; ctx.beginPath();
      for (let c = c0; c <= c1; c++) { ctx.moveTo(ox + c * S, oy + r0 * S); ctx.lineTo(ox + c * S, oy + r1 * S); }
      for (let r = r0; r <= r1; r++) { ctx.moveTo(ox + c0 * S, oy + r * S); ctx.lineTo(ox + c1 * S, oy + r * S); }
      ctx.stroke();
    }
    const box = (i, col, w) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.strokeRect(ox + (i % N) * S + w / 2, oy + Math.floor(i / N) * S + w / 2, S - w, S - w); };
    if (hov >= 0) box(hov, '#ffc21a', Math.max(2, S / 14));
    box(sel, '#a8f0f6', Math.max(2, S / 10));
  }
  const resize = () => { dpr = window.devicePixelRatio || 1; W2 = stage.clientWidth; H2 = stage.clientHeight; cv.width = W2 * dpr; cv.height = H2 * dpr; if (!img) fit(); draw(); };

  function pick(i) {
    sel = i; draw();
    if (!img || !recs) return;
    const [sp, v, r, au] = recs[i].split('|'), t = tierOf(+r);
    pc.imageSmoothingEnabled = false;
    pc.drawImage(img, (i % N) * 32, Math.floor(i / N) * 32, 32, 32, 0, 0, 256, 256);
    $('#pn').textContent = `Mog #${i}`;
    $('#pt').textContent = `${v} ${sp}`;
    [...$('#pm').children].forEach((m, k) => { m.style.background = k < +r ? t[1] : ''; });
    $('#pr').textContent = `Mog ${r}/10 · ${t[2]}${au !== 'None' ? ' · ' + au : ''}`;
  }
  const cellAt = (x, y) => { const c = Math.floor((x - ox) / S), r = Math.floor((y - oy) / S); return c >= 0 && r >= 0 && c < N && r < N && r * N + c < TOTAL ? r * N + c : -1; };
  const zoomAt = (x, y, f) => { const S2 = Math.max(minS(), Math.min(80, S * f)); ox = x - (x - ox) * (S2 / S); oy = y - (y - oy) * (S2 / S); S = S2; draw(); };

  const pts = new Map(); let moved = 0, busy = false;
  const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); offs.push(() => el.removeEventListener(ev, fn, opt)); };
  const offs = [];
  on(stage, 'pointerdown', (e) => { if (e.target.closest('.ctl,.find')) return; stage.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.offsetX, y: e.offsetY }); moved = 0; stage.classList.add('drag'); });
  on(stage, 'pointermove', (e) => {
    const p = pts.get(e.pointerId);
    if (!p) { const h = cellAt(e.offsetX, e.offsetY); if (h !== hov) { hov = h; draw(); } return; }
    if (pts.size === 2) {
      const [a, b] = [...pts.values()]; const d0 = Math.hypot(a.x - b.x, a.y - b.y);
      p.x = e.offsetX; p.y = e.offsetY;
      const [c, d] = [...pts.values()]; const d1 = Math.hypot(c.x - d.x, c.y - d.y);
      if (d0) zoomAt((c.x + d.x) / 2, (c.y + d.y) / 2, d1 / d0);
      moved = 99; return;
    }
    const dx = e.offsetX - p.x, dy = e.offsetY - p.y; p.x = e.offsetX; p.y = e.offsetY; moved += Math.abs(dx) + Math.abs(dy); ox += dx; oy += dy; draw();
  });
  const end = (e) => { if (pts.has(e.pointerId) && pts.size === 1 && moved < 6) { const c = cellAt(e.offsetX, e.offsetY); if (c >= 0) pick(c); } pts.delete(e.pointerId); if (!pts.size) stage.classList.remove('drag'); };
  on(stage, 'pointerup', end);
  on(stage, 'pointercancel', end);
  on(stage, 'pointerleave', () => { hov = -1; draw(); });
  on(stage, 'wheel', (e) => { e.preventDefault(); zoomAt(e.offsetX, e.offsetY, Math.exp(-e.deltaY * 0.0016)); }, { passive: false });
  on($('#zin'), 'click', () => zoomAt(W2 / 2, H2 / 2, 1.6));
  on($('#zout'), 'click', () => zoomAt(W2 / 2, H2 / 2, 1 / 1.6));
  on($('#zfit'), 'click', () => { fit(); draw(); });
  on($('.find'), 'submit', (e) => {
    e.preventDefault();
    const n = +$('#fnum').value;
    if (!(n >= 0 && n < TOTAL)) return say('Mog numbers go from 0 to 9,998.');
    S = 56; ox = W2 / 2 - ((n % N) + 0.5) * S; oy = H2 / 2 - (Math.floor(n / N) + 0.5) * S; pick(n);
  });
  on($('.filt'), 'click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    minR = +b.dataset.v;
    root.querySelectorAll('.filt button').forEach((x) => x.classList.toggle('on', x === b));
    draw();
  });
  ['pointerdown', 'wheel'].forEach((ev) => on(stage, ev, () => { busy = false; }, { capture: true, passive: true }));

  const ro = new ResizeObserver(resize); ro.observe(stage);

  function intro() {
    fit(); if (RM) return draw();
    const S1 = S, X1 = ox, Y1 = oy, S0 = 64, X0 = 24, Y0 = 24, t0 = performance.now(), dur = 2600; busy = true;
    const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
    const step = (now) => {
      if (!busy || !alive) return;
      const k = ease(Math.min(1, Math.max(0, (now - t0 - 500) / dur)));
      S = Math.exp(Math.log(S0) + (Math.log(S1) - Math.log(S0)) * k);
      const a = (S - S0) / (S1 - S0 || 1);
      ox = X0 + (X1 - X0) * a; oy = Y0 + (Y1 - Y0) * a; draw();
      if (k < 1) requestAnimationFrame(step); else busy = false;
    };
    requestAnimationFrame(step);
  }

  let started = false;
  const load = () => {
    if (started) return; started = true;
    fetch(`${import.meta.env.BASE_URL}mogs.json`).then((r) => r.json()).then((d) => { if (!alive) return; recs = d; d.forEach((s, i) => { RT[i] = +s.split('|')[2]; }); pick(sel); }).catch(() => {});
    const im = new Image();
    im.onload = () => { if (!alive) return; img = im; const ld = $('.ld'); if (ld) ld.style.display = 'none'; pick(0); intro(); };
    im.onerror = () => { const ld = $('.ld'); if (ld) ld.textContent = 'Map failed to load. Refresh to try again.'; };
    im.src = `${import.meta.env.BASE_URL}map.webp`;
  };
  const io = new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { load(); o.disconnect(); } }, { rootMargin: '800px' });
  io.observe(stage);

  return () => { alive = false; busy = false; ro.disconnect(); io.disconnect(); offs.forEach((f) => f()); };
}
