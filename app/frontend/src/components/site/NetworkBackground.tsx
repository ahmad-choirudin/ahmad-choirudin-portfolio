// Titik-titik diam berpola grid. Warnanya mengikuti tema lewat --accent-rgb.
export default function NetworkBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        backgroundImage: "radial-gradient(rgb(var(--accent-rgb) / .2) 1px, transparent 1.5px)",
        backgroundSize: "24px 24px",
      }}
    />
  );
}
