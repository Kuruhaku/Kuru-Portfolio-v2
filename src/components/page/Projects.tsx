import { ProjectsList } from "../../data/project";
import SectionShell from "../layout/SectionShell";
import ProjectCarousel from "../projects/ProjectCarousel";
import ProjectItem from "../projects/ProjectsItem";
import GradientHeading from "../ui/GradientHeading";
import { useCallback, useState } from "react";

export default function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = ProjectsList.find((p) => p.id === activeId) ?? null;
  const close = useCallback(() => setActiveId(null), []);

  return (
    <SectionShell id="projects" className="z-10 pb-40">
      <div className="px-6 pt-8 md:px-[12%]">
        <GradientHeading>Projects</GradientHeading>
        <p className="mt-3 flex items-center gap-6 font-mono text-sm text-fg/60">
          <span className="text-2xl font-bold text-fg">项目</span>
          Things I built because I wanted to see if I could.
        </p>
      </div>

      <ul className="mt-32 space-y-6">
        {ProjectsList.map((project) => (
          <ProjectItem
            key={project.id}
            project={project}
            onOpen={() => setActiveId(project.id)}
          />
        ))}
      </ul>

      {active && (
        <ProjectCarousel key={active.id} project={active} onClose={close} />
      )}
    </SectionShell>
  );
}
