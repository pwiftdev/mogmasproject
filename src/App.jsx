import { ToastProvider } from './components/Toast.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import PlatformTicker from './components/PlatformTicker.jsx';
import Wall from './components/Wall.jsx';
import Year2026 from './components/Year2026.jsx';
import Timeline from './components/Timeline.jsx';
import MogMap from './components/MogMap.jsx';
import Gift from './components/Gift.jsx';
import Mogsnomics from './components/Mogsnomics.jsx';
import End from './components/End.jsx';
import { MintButton } from './components/Buttons.jsx';

export default function App() {
  return (
    <ToastProvider>
      <Header />
      <Hero />
      <PlatformTicker />
      <Wall />
      <Year2026 />
      <Timeline />
      <MogMap />
      <Gift />
      <Mogsnomics />
      <End />
      <MintButton className="stick">Mint your Mog now</MintButton>
    </ToastProvider>
  );
}
