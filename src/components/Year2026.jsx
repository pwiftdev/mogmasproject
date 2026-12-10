import { useEffect, useRef } from 'react';
import './Year2026.css';
import { reducedMotion } from '../lib/wall.js';

const WORDS = ['Looksmaxxing', 'Mewing', 'Aura farming', 'AI everything', 'pump.fun', 'Hunter eyes', 'Mogging', 'Jawline'];
const CREW = [0, 1, 3, 4]; // rows in the hero sprite sheet: gingerbread, reindeer, santa, penguin

export default function Year2026() {
  const crewRef = useRef(null);

  // Tap a Mog to make it "mog" (frame 2 + jump); idle Mogs blink at random.
  useEffect(() => {
    const root = crewRef.current;
    const buttons = [...root.querySelectorAll('button')];
    const timers = new Set();
    const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
    const mogIt = (btn) => {
      const sp = btn.firstElementChild;
      sp.style.setProperty('--f', 2);
      btn.classList.remove('mog'); void btn.offsetWidth; btn.classList.add('mog');
      clearTimeout(btn._t);
      btn._t = later(() => { sp.style.setProperty('--f', 0); btn.classList.remove('mog'); }, 1800);
    };
    const handlers = buttons.map((b) => { const h = () => mogIt(b); b.addEventListener('click', h); return [b, h]; });
    let iv;
    if (!reducedMotion()) {
      iv = setInterval(() => {
        const b = buttons[Math.floor(Math.random() * buttons.length)];
        if (b.classList.contains('mog')) return;
        const sp = b.firstElementChild;
        sp.style.setProperty('--f', 1);
        later(() => { if (!b.classList.contains('mog')) sp.style.setProperty('--f', 0); }, 150);
      }, 800);
    }
    return () => { clearInterval(iv); timers.forEach(clearTimeout); handlers.forEach(([b, h]) => b.removeEventListener('click', h)); };
  }, []);

  return (
    <section className="yr" id="year">
      <h2 className="dsp">2026 will never <span>happen again.</span></h2>
      <div className="tick" aria-hidden="true">
        <div>{[...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}</span>)}</div>
      </div>
      <div className="crew" ref={crewRef}>
        {CREW.map((r, k) => (
          <button key={r} type="button" aria-label="Tap to mog">
            <div className="spr" style={{ '--r': r, '--dl': `${-k * 0.5}s` }} />
          </button>
        ))}
      </div>
      <p className="cap">Your Mog is your 2026 yearbook photo. Hold it forever.</p>
    </section>
  );
}
