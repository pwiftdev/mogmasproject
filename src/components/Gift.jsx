import './Gift.css';
import { useCountdown, pad2 } from '../hooks/useCountdown.js';

const UNITS = ['days', 'hours', 'minutes', 'seconds'];

export default function Gift() {
  const { unwrap, parts } = useCountdown();
  return (
    <section className="gf" id="gift">
      <h2 className="dsp">Christmas morning, you unwrap.</h2>
      <div className="blocks">
        <div className="blk"><b>$1</b><span>Mint a Mog. It's your PFP and your ticket.</span></div>
        <div className="blk"><b>Vault</b><span>$MOGS creator rewards fill the gift vault. Every trade grows it.</span></div>
        <div className="blk"><b>Dec 25</b><span>Every Mog unwraps a gift. Higher Mog Rating, bigger gift.</span></div>
      </div>
      <div className="clock" aria-label="Countdown to Christmas">
        {unwrap
          ? <div className="cl"><b>Unwrap now</b><span>It's Mogmas</span></div>
          : parts.map((v, k) => <div className="cl" key={k}><b>{pad2(v)}</b><span>{UNITS[k]}</span></div>)}
      </div>
    </section>
  );
}
