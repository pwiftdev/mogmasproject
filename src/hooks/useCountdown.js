import { useEffect, useState } from 'react';

// Counts down to midnight on Dec 25 in the visitor's own time zone.
// On Dec 25-26 it reports `unwrap`; after that it rolls on to next Christmas.
function compute() {
  const now = new Date();
  let ms = new Date(now.getFullYear(), 11, 25) - now;
  if (ms <= 0 && now.getMonth() === 11 && now.getDate() <= 26) return { unwrap: true, parts: [] };
  if (ms <= 0) ms = new Date(now.getFullYear() + 1, 11, 25) - now;
  return {
    unwrap: false,
    parts: [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60, Math.floor(ms / 1e3) % 60],
  };
}

export function useCountdown() {
  const [state, setState] = useState(compute);
  useEffect(() => {
    const id = setInterval(() => setState(compute()), 1000);
    return () => clearInterval(id);
  }, []);
  return state;
}

export const pad2 = (n) => String(n).padStart(2, '0');
