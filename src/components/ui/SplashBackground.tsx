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
          wash("0% 100%", "55% 60%"), // bottom-left
          wash("100% 55%", "25% 35%"), // right-edge
        ].join(","),
      }}
    />
  );
}
