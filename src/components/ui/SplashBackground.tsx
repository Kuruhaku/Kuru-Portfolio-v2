const FADE = "linear-gradient(to bottom, #000 0%, #000 60%, transparent 100%)";

export default function SplashBackground() {
  const wash = (pos: string, size: string) =>
    `radial-gradient(${size} at ${pos}, color-mix(in oklab, var(--accent) var(--splash), transparent), transparent 70%)`;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10"
      style={{
        background: [
          wash("100% 0%", "55% 60%"), // top-right
          wash("0% 72%", "50% 55%"), // left edge, moved up from the bottom
          wash("100% 50%", "25% 35%"), // right-edge splash
        ].join(","),
        maskImage: FADE,
        WebkitMaskImage: FADE,
      }}
    />
  );
}
