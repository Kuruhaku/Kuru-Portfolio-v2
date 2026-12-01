import { useEffect, useState } from "react";

const format = (d: Date): string => {
  const month = d.toLocaleString("en-US", { month: "long" }).toUpperCase();
  const day = String(d.getDate()).padStart(2, "0");
  return `${month} ${day}/${d.getFullYear()}`;
};

export function useCurrentDate(): string {
  const [label, setLabel] = useState(() => format(new Date()));

  useEffect(() => {
    let id: number;
    const schedule = () => {
      const now = new Date();
      const midnight = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() + 1,
      );
      id = window.setTimeout(
        () => {
          setLabel(format(new Date()));
          schedule();
        },
        midnight.getTime() - now.getTime() + 1000,
      );
    };
    schedule();
    return () => clearTimeout(id);
  }, []);

  return label;
}
