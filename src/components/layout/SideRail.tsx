import { Socials } from "../../data/socials";
import { useCurrentDate } from "../../hooks/useCurrentDate";

export default function SideRail() {
  const data = useCurrentDate();
  const [month, rest] = data.split(" ");

  return (
    <div className="pointer-events-none fixed inset-y-0 inset-x-0 z-40 hidden font-mono text-xs uppercase text-fg/50 md:block">
      <div className="pointer-events-auto absolute left-0 top-1/2 flex -translate-y-1/2 items-center gap-4">
        <span className="h-px w-12 bg-fg" />
        <ul className="space-y-2">
          {Socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="transition-colors hover:text-accent">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute right-0 top-1/2 flex -translate-y-1/2 items-center gap-2">
        <p className="text-right leading-snug">
          {month}
          <br />
          {rest}
        </p>
        <span className="h-px w-12 bg-fg" />
      </div>
    </div>
  );
}
