import { useEffect } from 'react';
import { LAUNCHMYNFT } from '../config.js';

// Live "minted" count from LaunchMyNFT. Their script is loaded only after #mint-counter
// is on the page, and only once, so it always finds the element it renders into.
export default function MintCounter() {
  useEffect(() => {
    if (document.getElementById('lmnft-script')) return;
    window.ownerId = LAUNCHMYNFT.ownerId;
    window.collectionId = LAUNCHMYNFT.collectionId;
    const base = `https://storage.googleapis.com/scriptslmt/${LAUNCHMYNFT.version}`;
    const css = document.createElement('link');
    css.rel = 'stylesheet'; css.href = `${base}/solana.css`; css.id = 'lmnft-css';
    const js = document.createElement('script');
    js.type = 'module'; js.src = `${base}/solana.js`; js.id = 'lmnft-script';
    document.head.append(css, js);
  }, []);

  return (
    <div className="mcount" aria-live="polite">
      <small>Minted</small>
      {/* LaunchMyNFT renders the live count in here; React never touches its children */}
      <div id="mint-counter" />
    </div>
  );
}
