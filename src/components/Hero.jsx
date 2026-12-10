import { useEffect, useRef } from 'react';
import './Hero.css';
import FACE from '../data/face.json';
import SKY from '../data/sunset.json';
import { startFace } from '../lib/faceHero.js';
import { useCountdown, pad2 } from '../hooks/useCountdown.js';
import { MintButton, BuyButton } from './Buttons.jsx';
import MintCounter from './MintCounter.jsx';
import CopyCA from './CopyCA.jsx';

const UNITS = ['days', 'hrs', 'min', 'sec'];

export default function Hero() {
  const heroRef = useRef(null);
  const cvRef = useRef(null);
  const copyRef = useRef(null);
  const { unwrap, parts } = useCountdown();

  useEffect(() => startFace(heroRef.current, cvRef.current, copyRef.current, FACE, SKY), []);

  return (
    <section className="hero" id="top" ref={heroRef}>
      <canvas id="face" ref={cvRef} role="img"
        aria-label="A giant pixel-art face of Mog #0, the Mogmas snowman in a Santa hat and 3D glasses. His eyes follow your cursor." />
      <div className="hcopy" ref={copyRef}>
        <h1 className="dsp">Mog or be <span>mogged.</span></h1>
        <div className="prize">Every NFT wins a prize.</div>
        <div className="hclock" aria-label="Countdown to Christmas">
          <small>Christmas drop in</small>
          <div className="cs">
            {unwrap
              ? <div className="c1"><b>Unwrap now</b><span>It's Mogmas</span></div>
              : parts.map((v, k) => <div className="c1" key={k}><b>{pad2(v)}</b><span>{UNITS[k]}</span></div>)}
          </div>
        </div>
        <MintCounter />
        <p>9,999 Mogs · $1 each · Solana</p>
        <div className="row"><MintButton>Mint a Mog</MintButton><BuyButton /></div>
        <CopyCA className="hca" />
      </div>
    </section>
  );
}
