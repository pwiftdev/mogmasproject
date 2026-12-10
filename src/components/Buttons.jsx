import { LINKS, MINT_SOON } from '../config.js';
import { useToast } from './Toast.jsx';

// Opens the LaunchMyNFT mint page once LINKS.mint is set; until then shows the "opens soon" toast.
export function MintButton({ className = '', plain = false, children }) {
  const say = useToast();
  const cls = `${plain ? '' : 'btn '}mint ${className}`.trim();
  if (LINKS.mint) {
    return <a className={cls} href={LINKS.mint} target="_blank" rel="noopener">{children}</a>;
  }
  return <button type="button" className={cls} onClick={() => say(MINT_SOON)}>{children}</button>;
}

export function BuyButton({ className = '', children = 'Buy $MOGS' }) {
  return <a className={`btn c ${className}`} href={LINKS.buy} target="_blank" rel="noopener">{children}</a>;
}
