import type { ReactNode } from "react";

interface Props {
  id: string;
  children: ReactNode;
  className?: string;
}

export default function SectionShell({ id, children, className = "" }: Props) {
  return (
    <section
      id={id}
      className={`relative isolate min-h-screen bg-bg ${className}`}
    >
      {children}
    </section>
  );
}
