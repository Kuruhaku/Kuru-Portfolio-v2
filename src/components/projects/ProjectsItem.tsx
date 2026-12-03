import { preloadProject, type Project } from "../../data/project";

interface ProjectItemsProps {
  project: Project;
  onOpen: () => void;
}

export default function ProjectItem({ project, onOpen }: ProjectItemsProps) {
  const { title, stack, description, images } = project;

  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        onPointerEnter={() => preloadProject(project)}
        onFocus={() => preloadProject(project)}
        aria-haspopup="dialog"
        className="group relative block w-full cursor-pointer px-6 py-10 text-left transition-colors duration-300 hover:bg-fg hover:text-bg focus-visible:bg-fg focus-visible:text-bg focus-visible:outline-none md:pl-[14%]"
      >
        <div className="max-w-176">
          <h3 className="flex items-center gap-4 font-mono text-base uppercase">
            <span className="h-3.5 w-4 bg-current" />
            {title}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              className="size-4 -translate-x-2 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </h3>

          <p className="mt-6 font-mono text-xs uppercase">
            {stack.join(" // ")}
          </p>

          <p className="mt-4 font-mono text-xs leading-relaxed opacity-100 transition-opacity duration-300 group-hover:opacity-60 group-focus-visible:opacity-60">
            {description}
          </p>
        </div>

        <span className="pointer-events-none absolute right-[12%] top-[35%] z-20 hidden w-88 translate-y-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 lg:block">
          <span className="absolute -left-4 -top-4 size-12 border-l border-t border-bg" />
          <span className="absolute -bottom-4 -right-4 size-12 border-b border-r border-fg" />

          <img
            src={images[0].thumb}
            alt=""
            loading="lazy"
            className="aspect-16/10 w-full object-cover"
          ></img>
        </span>
      </button>
    </li>
  );
}
