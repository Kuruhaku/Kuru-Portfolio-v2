export default function ScrollCue() {
  return (
    <a
      href="#projects"
      className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-fg/70 transition-colors hover:text-accent"
    >
      <span className="inline-block h-0 w-0 border-x-[7px] border-t-10 border-x-transparent border-t-current" />
      Scroll down
    </a>
  );
}
