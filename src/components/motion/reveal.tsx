"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  /** Seconds to wait before animating in. */
  delay?: number;
  /** Distance in px the element travels upward while fading in. */
  offset?: number;
};

/**
 * Fades and lifts its children into view the first time they scroll on screen.
 * Respects the user's reduced-motion preference.
 */
export function Reveal({ delay = 0, offset = 24, children, ...props }: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
