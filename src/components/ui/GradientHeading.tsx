import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

const fill =
  "linear-gradient(to bottom, var(--fg) 0%, color-mix(in oklab, var(--fg) calc(var(--m) * 1%), transparent) 45%)";

type HeadingStyle = MotionStyle & { "--m": number | MotionValue<number> };

export default function GradientHeading({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 40%"],
  });

  const mix = useTransform(scrollYProgress, [0, 1], [10, 100]);

  const style: HeadingStyle = {
    "--m": reduceMotion ? 100 : mix,
    backgroundImage: fill,
  };

  return (
    <motion.h2
      ref={ref}
      style={style}
      className="select-none whitespace-nowrap bg-clip-text text-[14.7vw] font-bold uppercase leading-[0.85] tracking-tight text-transparent"
    >
      {children}
    </motion.h2>
  );
}
