export interface ProjectImage {
  src: string;
  thumb: string;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  stack: string[];
  description: string;
  href?: string;
  images: ProjectImage[];
}

const placeholder = (seed: string, count: number): ProjectImage[] =>
  Array.from({ length: count }, (_, i) => ({
    src: "/Dummy.webp",
    thumb: `/Dummy.webp`,
    alt: `${seed} screenshot ${i + 1}`,
  }));

const LOREM =
  "ultricies turpis lacus, eu commodo nulla molestie non. In eget lacinia risus, id blandit justo. Proin sit amet ante risus. Integer ultrices enim nisi, a tincidunt nisl lobortis ac.";

const preloaded = new Set<string>();

export function preloadProject({ images }: Project) {
  for (const { src } of images) {
    if (preloaded.has(src)) continue;
    preloaded.add(src);
    const img = new Image();
    img.decoding = "async";
    img.src = src;
  }
}

export const ProjectsList: Project[] = [
  {
    id: "one",
    title: "My Personal Project",
    stack: ["JavaScript", "React", "Node"],
    description: LOREM,
    href: "#",
    images: placeholder("one", 4),
  },
  {
    id: "two",
    title: "My Personal Project",
    stack: ["JavaScript", "React", "Node"],
    description: LOREM,
    href: "#",
    images: placeholder("two", 3),
  },
  {
    id: "three",
    title: "My Personal Project",
    stack: ["JavaScript", "React", "Node"],
    description: LOREM,
    images: placeholder("three", 5),
  },
];
