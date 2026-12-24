// Bintang diam: posisi, ukuran, dan terang diacak sekali, tanpa kedip.
const STARS = Array.from({ length: 90 }, () => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  r: 0.6 + Math.random() * 1.4,
  o: 0.2 + Math.random() * 0.6,
}));

export default function NetworkBackground() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 h-full w-full fill-accent">
      {STARS.map((s, i) => (
        <circle key={i} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} opacity={s.o} />
      ))}
    </svg>
  );
}
