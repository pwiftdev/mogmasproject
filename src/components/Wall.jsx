import './Wall.css';
import { wpos } from '../lib/wall.js';

const COLS = 21, PER = 23;
const columns = Array.from({ length: COLS }, (_, c) => ({
  c,
  tiles: Array.from({ length: PER }, (_, r) => (c * 19 + r * 17) % 256),
}));

export default function Wall() {
  return (
    <section className="wall" id="wall" aria-label="A wall of Mogs">
      <div className="plane" aria-hidden="true">
        {columns.map(({ c, tiles }) => (
          <div key={c} className={`col${c % 2 ? ' dn' : ''}`} style={{ '--d': `${60 + (c % 4) * 12}s`, marginTop: `${-((c * 53) % 160)}px` }}>
            {[...tiles, ...tiles].map((k, i) => <div key={i} className="wt" style={wpos(k)} />)}
          </div>
        ))}
      </div>
      <div className="wtext"><h2 className="dsp">9,999</h2><p>Mogs. No two alike.</p></div>
    </section>
  );
}
