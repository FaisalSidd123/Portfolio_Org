import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

/**
 * A page section with curved top corners that slides over the one before it.
 * As it scrolls in, it grows from slightly inset to full width.
 * tone: "base" | "alt" | "invert"
 */
export default function Panel({
  id,
  tone = "base",
  className = "",
  children,
  as = "section",
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 35%"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const Tag = motion[as];

  return (
    <Tag
      ref={ref}
      id={id}
      className={`panel panel-${tone} ${className}`}
      style={reduce ? undefined : { scale }}
    >
      {children}
    </Tag>
  );
}
