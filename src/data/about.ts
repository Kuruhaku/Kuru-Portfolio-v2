interface Row {
  label: string;
  title?: string;
  meta?: string;
  body: string;
}

const placeHolderText =
  "ultricies turpis lacus, eu commodo nulla molestie non. In eget lacinia risus, id blandit justo. Proin sit amet ante risus.";

export const AboutRows: Row[] = [
  {
    label: "Work Experience",
    title: "Software Developer Intern",
    meta: "Company Co. // MAR - JUN 2025",
    body: placeHolderText,
  },
  {
    label: "Education",
    title: "Bachelor of Science in Computer Science",
    meta: "Lorem Ipsum University // 2022 - 2026",
    body: placeHolderText,
  },
  { label: "Hobbies", body: placeHolderText },
];

export const AboutTools = [
  "JavaScript",
  "TypeScript",
  "React",
  "Tailwind",
  "Node",
  "Vite",
  "Git",
  "Figma",
];
