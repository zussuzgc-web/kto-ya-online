import { useMemo, type CSSProperties } from 'react';

const CONFETTI_COLORS = ['#FFC400', '#FF6A1F', '#E63946', '#10B5A4', '#2F80ED', '#FF6FAE', '#FFFCF2'];

/** Летящее конфетти для экрана победы. Детерминированное, чтобы не прыгало при ререндере. */
export function Confetti() {
  const pieces = useMemo(() => {
    let seed = 2020;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    return Array.from({ length: 38 }, (_, i) => ({
      id: i,
      left: Math.round(rand() * 100),
      delay: +(rand() * 3.4).toFixed(2),
      duration: +(3.6 + rand() * 2.6).toFixed(2),
      color: CONFETTI_COLORS[Math.floor(rand() * CONFETTI_COLORS.length)],
      tilt: Math.round(rand() * 360),
      width: 7 + Math.round(rand() * 7),
      height: 11 + Math.round(rand() * 12),
      round: rand() > 0.65,
    }));
  }, []);

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          style={
            {
              '--x': `${p.left}%`,
              '--delay': `${p.delay}s`,
              '--dur': `${p.duration}s`,
              '--tilt': `${p.tilt}deg`,
              '--c': p.color,
              '--w': `${p.width}px`,
              '--h': `${p.height}px`,
              '--br': p.round ? '50%' : '2px',
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
