import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";

interface ParallaxProps {
  speed?: number;
  fade?: boolean;
  range?: number;
  className?: string;
  children: ReactNode;
}

export default function Parallax({
  speed = -0.05,
  fade = false,
  range = 800,
  className,
  children,
}: ParallaxProps) {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, range], [0, range * speed]);
  const opacity = useTransform(scrollY, [0, range * 0.7], [1, 0]);

  return (
    <motion.div
      className={className}
      style={reduceMotion ? undefined : { y, opacity: fade ? opacity : 1 }}
    >
      {children}
    </motion.div>
  );
}
