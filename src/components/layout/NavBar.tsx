// import { NavBarItems } from "../../data/nav";
import type { NavItem } from "../../types";
import Badge from "../ui/Badge";
import ThemeToggle from "../ui/ThemeToggle";

const NavBarItems: NavItem[] = [
  { label: "Projects", glyph: "项目", target: "#projects" },
  { label: "About", glyph: "我", target: "#about" },
  { label: "Contact", glyph: "接触", target: "#contact" },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-6 font-mono text-sm uppercase md:px-12">
      <a href="#home" className="flex gap-3 items-center">
        <span className="h-3.5 w-5 bg-fg" />
        Lance Ong
      </a>

      <div className="absolute left-1/2 hidden -translate-x-1/2 sm:block">
        <Badge>Manila, Philippines</Badge>
      </div>

      <nav className="flex items-center gap-5 text-xs">
        {NavBarItems.map(({ label, glyph, target }) => (
          <a
            key={label}
            href={target}
            className="flex gap-2 transition-colors hover:text-accent"
          >
            {glyph && (
              <span className="hidden font-bold sm:inline">{glyph}</span>
            )}
            {label}
          </a>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
