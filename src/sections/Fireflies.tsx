// Fire sparks drifting up from the bottom, endlessly looping - small
// elongated embers (warm orange-yellow) against the cold teal/rain backdrop.
const FIREFLY_COUNT = 22;

const fireflies = Array.from({ length: FIREFLY_COUNT }, (_, i) => {
  const seed = i / FIREFLY_COUNT;
  return {
    left: (seed * 97) % 100,
    size: 1 + ((i * 7) % 8) / 8,
    riseDuration: 14 + ((i * 13) % 16),
    riseDelay: -((i * 5) % 20),
    drift: ((i % 2 === 0 ? 1 : -1) * (8 + ((i * 11) % 14))),
    rotate: ((i * 17) % 40) - 20,
  };
});

export default function Fireflies() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[2]">
      {fireflies.map((f, i) => (
        <span
          key={i}
          className="firefly"
          style={{
            left: `${f.left}%`,
            animationDuration: `${f.riseDuration}s`,
            animationDelay: `${f.riseDelay}s`,
            '--drift': `${f.drift}px`,
          } as React.CSSProperties}
        >
          <span
            className="firefly-glow"
            style={{
              width: f.size,
              height: f.size * 9,
              transform: `rotate(${f.rotate}deg)`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
