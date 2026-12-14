import { useMemo } from 'react';

export interface BurstItem {
  id: number;
  left: number;
  duration: number;
  delay: number;
  variant: 'heart-crimson' | 'petal-rose' | 'heart-pink' | 'star-gold';
}

interface AmbientEffectsProps {
  bursts: BurstItem[];
}

export function AmbientEffects({ bursts }: AmbientEffectsProps) {
  const particles = useMemo(() => {
    const colors = ['#e5a95c', '#f7d49e', '#e63956', '#ff8fa3'];
    return Array.from({ length: 28 }, (_, index) => {
      const seed = (index * 37 + 13) % 100;
      const size = (index % 4) + 2;
      const color = colors[index % colors.length];
      return {
        id: index,
        size,
        left: `${seed}%`,
        color,
        duration: `${7 + (index % 8)}s`,
        delay: `${(index * 0.45) % 6}s`,
      };
    });
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
      >
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full opacity-0 particle-float"
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
              left: p.left,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
              animationDuration: p.duration,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[60] overflow-hidden"
      >
        {bursts.map((item) => (
          <div
            key={item.id}
            className="fixed -top-14 falling-petal"
            style={{
              left: `${item.left}vw`,
              animationDuration: `${item.duration}s`,
              animationDelay: `${item.delay}s`,
            }}
          >
            {item.variant === 'heart-crimson' && (
              <svg width="24" height="24" viewBox="0 0 24 24">
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="#d92648"
                />
              </svg>
            )}
            {item.variant === 'petal-rose' && (
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path
                  d="M12 2C7 6 5 11 8 16c2 3 6 4 9 1 3-3 2-9-5-15z"
                  fill="#f25c78"
                />
              </svg>
            )}
            {item.variant === 'heart-pink' && (
              <svg width="22" height="22" viewBox="0 0 24 24">
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="#ff8fa3"
                />
              </svg>
            )}
            {item.variant === 'star-gold' && (
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path
                  d="M12 2l2.4 7.4h7.6l-6 4.6 2.3 7-6.3-4.6-6.3 4.6 2.3-7-6-4.6h7.6z"
                  fill="#e5a95c"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
