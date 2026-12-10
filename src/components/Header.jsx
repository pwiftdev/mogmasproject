import './Header.css';
import wordmark from '../assets/wordmark.png';
import { MintButton } from './Buttons.jsx';
import { LINKS } from '../config.js';

export default function Header() {
  return (
    <header className="top">
      <a href="#top" aria-label="Mogmas home"><img src={wordmark} alt="Mogmas" /></a>
      <nav className="nav">
        <a href="#wall">Mogs</a><a href="#year">2026</a><a href="#feed">Timeline</a><a href="#map">Map</a><a href="#gift">Gift</a><a href="#mogsnomics">$MOGS</a>
      </nav>
      <a className="btn c xbtn" href={LINKS.x} target="_blank" rel="noopener" aria-label="Mogmas on X">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.3l7.3-8.3L2.8 2h6.4l4.4 5.8L18.9 2Zm-1.1 18.1h1.7L8.3 3.8H6.5l11.3 16.3Z"/></svg>
      </a>
      <MintButton>Mint $1</MintButton>
    </header>
  );
}
