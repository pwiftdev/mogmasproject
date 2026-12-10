import './Mogsnomics.css';
import logo from '../assets/logo.png';
import { BuyButton } from './Buttons.jsx';
import CopyCA from './CopyCA.jsx';

const TILES = [
  { big: '1B', label: 'Total supply', text: 'Fair launch on pump.fun. Everyone buys on the same curve.' },
  { big: '5%', label: 'Dev wallet', text: 'Bought by the dev wallet at launch and locked.' },
  { big: 'Vault', label: 'Creator fees', text: 'Fees from every $MOGS trade collect in the gift vault.' },
  { big: 'Dec 18', label: 'Test drop', text: 'One week before Christmas, a first drop to Mog holders.' },
  { big: 'Dec 25', label: 'Christmas day', text: 'The vault opens. Every Mog unwraps a gift. Higher Mog Rating, bigger gift.' },
];

const FLOW = ['Trade $MOGS', 'Creator fees', 'Gift vault', 'Every Mog'];

export default function Mogsnomics() {
  return (
    <section className="mn" id="mogsnomics">
      <div className="mn-head">
        <img src={logo} alt="$MOGS logo" width="512" height="512" />
        <div>
          <p className="lab">$MOGS on pump.fun</p>
          <h2 className="dsp">Mogs<span>nomics</span></h2>
        </div>
      </div>
      <div className="mn-grid">
        {TILES.map((t) => (
          <div className="mn-t" key={t.label}>
            <small>{t.label}</small>
            <b>{t.big}</b>
            <span>{t.text}</span>
          </div>
        ))}
      </div>
      <ol className="mn-flow" aria-label="Where the fees go">
        {FLOW.map((s, i) => (
          <li key={s}>
            {i > 0 && <i aria-hidden="true" />}
            <span>{s}</span>
          </li>
        ))}
      </ol>
      <div className="mn-cta"><BuyButton /><CopyCA /></div>
    </section>
  );
}
