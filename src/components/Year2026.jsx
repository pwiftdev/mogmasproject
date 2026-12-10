import { useEffect, useRef } from 'react';
import './Year2026.css';
import { reducedMotion } from '../lib/wall.js';

const WORDS = ['Looksmaxxing', 'Mewing', 'Aura farming', 'AI everything', 'pump.fun', 'Hunter eyes', 'Mogging', 'Jawline'];
const CREW = [0, 1, 3, 4]; // rows in the hero sprite sheet: gingerbread, reindeer, santa, penguin

export default function Year2026() {
  const crewRef = useRef(null);

  // Auras blink on and off every 0.5s (frame 2 of the sprite sheet is the aura frame).
  useEffect(() => {
    const sprites = [...crewRef.current.querySelectorAll('.spr')];
    const show = (on) => sprites.forEach((s) => s.style.setProperty('--f', on ? 2 : 0));
    if (reducedMotion()) { show(true); return undefined; }
    let on = false;
    const iv = setInterval(() => { on = !on; show(on); }, 500);
    return () => clearInterval(iv);
  }, []);

  return (
    <section className="yr" id="year">
      <h2 className="dsp">2026 will never <span>happen again.</span></h2>
      <div className="tick" aria-hidden="true">
        <div>{[...WORDS, ...WORDS].map((w, i) => <span key={i}>{w}</span>)}</div>
      </div>
      <div className="crew" ref={crewRef} aria-hidden="true">
        {CREW.map((r, k) => (
          <div key={r} className="mate">
            <div className="spr" style={{ '--r': r, '--dl': `${-k * 0.5}s` }} />
          </div>
        ))}
      </div>
      <p className="cap">Your Mog is your 2026 yearbook photo. Hold it forever.</p>
    </section>
  );
}
