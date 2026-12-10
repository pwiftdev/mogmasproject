import './Header.css';
import wordmark from '../assets/wordmark.png';
import { MintButton } from './Buttons.jsx';

export default function Header() {
  return (
    <header className="top">
      <a href="#top" aria-label="Mogmas home"><img src={wordmark} alt="Mogmas" /></a>
      <nav className="nav">
        <a href="#wall">Mogs</a><a href="#year">2026</a><a href="#feed">Timeline</a><a href="#map">Map</a><a href="#gift">Gift</a>
      </nav>
      <MintButton>Mint $1</MintButton>
    </header>
  );
}
