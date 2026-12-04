import { AboutRows, AboutTools } from "../../data/about";
import SectionShell from "../layout/SectionShell";

const sectionDivider = "border-t border-dashed border-fg/40";
const sectionGutter = "px-6 md:px-[12%]";

export default function About() {
  return (
    <SectionShell id="about" className="z-10 pb-32">
      <div className={`${sectionGutter} pt-24`}>
        <h2 className="select-none text-[16vw] font-bold uppercase leading-[0.85] tracking-tight sm:text-[10vw]">
          About
        </h2>

        <p className="mt-3 flex items-center gap-6 font-mono text-sm text-fg/60">
          <span className="text-2xl font-bold text-fg">我</span>
          Always something new to learn. Still curious, still building.
        </p>
      </div>

      <div
        className={`${sectionGutter} mt-24 grid gap-8 md:grid-cols-2 md:items-center`}
      >
        <div className="font-mono uppercase">
          <h3 className="text-4xl md:text-5xl">Lance A. Ong</h3>
          <p className="mt-4 text-lg text-fg/70">Aspiring Software Engineer</p>
        </div>

        <p className="ml-auto max-w-md font-mono text-xs leading-relaxed text-fg/70 md:text-right">
          Based in <strong className="text-fg">MANILA</strong>. I got into
          development because I liked figuring out how things work, and then I
          wanted to make my own. Most of what I know came from building personal
          projects, breaking them, and figuring out how to fix them.
        </p>
      </div>

      <div className="mt-24">
        {AboutRows.map(({ label, title, meta, body }) => (
          <div key={label} className={`${sectionDivider} py-10`}>
            <div
              className={`${sectionGutter} grid gap-4 md:grid-cols-[36%_1fr]`}
            >
              <h3 className="flex items-start gap-4 font-mono text-base uppercase">
                <span className="mt-0.5 size-4 shrink-0 bg-current" />
                {label}
              </h3>

              <div className="max-w-xl font-mono">
                {title && <p className="text-sm">{title}</p>}
                {meta && <p className="mt-3 text-sm text-fg/80">{meta}</p>}
                <p
                  className={`text-xs leading-relaxed text-fg/60 ${title ? "mt-4" : ""}`}
                >
                  {body}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className={`${sectionDivider} py-12`}>
        <div className={`${sectionGutter} grid gap-8 md:grid-cols-2`}>
          <div>
            <h3 className="font-mono text-xl uppercase">My Primary Tools</h3>
            <p className="mt-6 max-w-md font-mono text-xs leading-relaxed text-fg/60">
              While these are the tools I mainly use, I&apos;m also comfortable
              working with other related frameworks and technologies. I&apos;m
              always open to learning new tools and can quickly adapt when
              working with something unfamiliar. I enjoy expanding my skill set
              and exploring different technologies to become a more versatile
              developer.
            </p>
          </div>

          <ul className="flex flex-wrap content-start gap-2 md:justify-end">
            {AboutTools.map((tool) => (
              <li
                key={tool}
                className="flex items-center gap-3 rounded-lg bg-fg px-4 py-2 font-mono text-xs uppercase text-bg"
              >
                <span className="size-3.5 rounded-full border-2 border-bg" />
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionShell>
  );
}
