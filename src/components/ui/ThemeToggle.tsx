import { useTheme } from "../../context/theme-context";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="grid size-7 place-items-center rounded-full border border-fg/30 font-mono text-xs
                 transition-colors hover:bg-accent hover:text-bg"
    >
      {theme === "dark" ? "☾" : "☀"}
    </button>
  );
}
