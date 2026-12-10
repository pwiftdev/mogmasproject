import { useEffect, useRef } from 'react';
import './MogMap.css';
import { startMap } from '../lib/mogMap.js';
import { useToast } from './Toast.jsx';

const FILTERS = [['All', 0], ['Mid+', 3], ['Chad+', 5], ['Mogger+', 7], ['Ascended', 9]];

export default function MogMap() {
  const ref = useRef(null);
  const say = useToast();
  useEffect(() => startMap(ref.current, say), [say]);

  return (
    <section className="mp" id="map" ref={ref}>
      <div className="hd"><h2 className="dsp">The map.</h2><p>All 9,999 Mogs. Drag, zoom, find yours.</p></div>
      <div className="mwrap">
        <div className="stage">
          <canvas id="mcv" />
          <div className="ld">Loading 9,999 Mogs…</div>
          <div className="ctl">
            <button type="button" id="zin" aria-label="Zoom in">+</button>
            <button type="button" id="zout" aria-label="Zoom out">−</button>
            <button type="button" className="w" id="zfit">All</button>
          </div>
          <form className="find"><input id="fnum" type="number" min="0" max="9998" placeholder="Mog #" aria-label="Find Mog by number" /></form>
          <div className="hint">Drag to move · scroll or pinch to zoom · tap a Mog</div>
        </div>
        <div className="side">
          <div className="card">
            <canvas id="pcv" width="256" height="256" />
            <b id="pn">Mog #0</b><span id="pt">Tap any Mog</span>
            <div className="mtr" id="pm">{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</div>
            <span id="pr" />
          </div>
          <div>
            <div className="lab" style={{ marginBottom: 8, color: 'var(--ice)' }}>Highlight</div>
            <div className="filt">{FILTERS.map(([n, v], k) => <button type="button" key={n} data-v={v} className={k ? '' : 'on'}>{n}</button>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
