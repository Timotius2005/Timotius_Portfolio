// Smoke billowing in the bottom-left corner - several overlapping wisps of
// varying size that expand, wobble, and dissolve as they drift outward.
const FOG_COUNT_PER_SIDE = 5;

function makeSideBlobs(side: 'left' | 'right') {
  return Array.from({ length: FOG_COUNT_PER_SIDE }, (_, i) => ({
    side,
    offset: -8 + ((i * 4) % 10),
    bottom: (i * 5) % 18,
    size: 90 + ((i * 53) % 220),
    blur: 8 + ((i * 4) % 12),
    duration: 16 + ((i * 6) % 10),
    delay: -((i * 5) % 18),
    opacity: 0.35 + (i % 3) * 0.12,
  }));
}

const fogBlobs = makeSideBlobs('left');

export default function Fog() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[1]">
      {fogBlobs.map((f, i) => (
        <span
          key={i}
          className={`fog-blob fog-blob-${f.side}`}
          style={{
            [f.side]: `${f.offset}%`,
            bottom: `${f.bottom}%`,
            width: f.size,
            height: f.size * 0.7,
            filter: `blur(${f.blur}px)`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--peak-opacity': f.opacity,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
