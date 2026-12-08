import { useEffect, useState } from 'react';

// Stable timer: changing the active item does not restart the interval.
export function useEaAutoplay(count: number, intervalMs: number, blocked = false) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => { if (preference.matches) setPlaying(false); };
    preference.addEventListener('change', change);
    return () => preference.removeEventListener('change', change);
  }, []);
  useEffect(() => {
    if (!playing || blocked || count < 2) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [playing, blocked, count, intervalMs]);
  return { index: count ? index % count : 0, playing, setPlaying, setIndex };
}
