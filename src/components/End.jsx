import './End.css';
import wordmark from '../assets/wordmark.png';
import { LINKS } from '../config.js';
import { MintButton, BuyButton } from './Buttons.jsx';
import CopyCA from './CopyCA.jsx';

const ext = (url) => (url ? { href: url, target: '_blank', rel: 'noopener' } : { href: '#' });

export default function End() {
  return (
    <section className="end">
      <h2 className="dsp">Be <span>undeniable.</span></h2>
      <div className="row"><MintButton>Mint a Mog · $1</MintButton><BuyButton /></div>
      <CopyCA className="eca" />
      <div className="foot">
        <img src={wordmark} alt="Mogmas" />
        <nav>
          <a {...ext(LINKS.x)} aria-label="Mogmas on X">X</a>
          <a {...ext(LINKS.telegram)} aria-label="Mogmas on Telegram">Telegram</a>
          <a {...ext(LINKS.buy)}>pump.fun</a>
        </nav>
        <small>Mogs are digital collectibles. Christmas gifts come from $MOGS creator rewards and depend on trading volume. Not financial advice. Only trust the contract address shown on this site.</small>
      </div>
    </section>
  );
}
