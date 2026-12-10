import './PlatformTicker.css';
import lmnft from '../assets/launchmynft.png';
import pump from '../assets/pumpfun.png';

function Pair({ hidden }) {
  return (
    <>
      <span className="it" aria-hidden={hidden || undefined}><img src={lmnft} alt={hidden ? '' : 'LaunchMyNFT logo'} />NFT mints on <b>LaunchMyNFT</b></span>
      <span className="st" aria-hidden="true">✦</span>
      <span className="it" aria-hidden={hidden || undefined}><img src={pump} alt={hidden ? '' : 'pump.fun logo'} /><b>$MOGS</b> token on <b>pump.fun</b></span>
      <span className="st" aria-hidden="true">✦</span>
    </>
  );
}

export default function PlatformTicker() {
  return (
    <div className="plat" role="note" aria-label="NFT mints on LaunchMyNFT. $MOGS token on pump.fun.">
      <div className="tr">
        {Array.from({ length: 8 }, (_, i) => <Pair key={i} hidden={i > 0} />)}
      </div>
    </div>
  );
}
