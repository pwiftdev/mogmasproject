import { CA } from '../config.js';
import { useToast } from './Toast.jsx';
import './CopyCA.css';

// The $MOGS contract address; tap to copy.
export default function CopyCA({ className = '' }) {
  const say = useToast();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CA);
    } catch {
      const t = document.createElement('textarea');
      t.value = CA; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.append(t); t.select(); document.execCommand('copy'); t.remove();
    }
    say('CA copied');
  };
  return (
    <button type="button" className={`ca ${className}`.trim()} onClick={copy} aria-label={`Copy $MOGS contract address ${CA}`}>
      <small>CA</small>
      <code className="full">{CA}</code>
      <code className="short">{CA.slice(0, 6)}…{CA.slice(-6)}</code>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h12v14h-4v6H4V6h4V2Zm2 4h6v8h2V4h-8v2ZM6 8v12h8V8H6Z"/></svg>
    </button>
  );
}
