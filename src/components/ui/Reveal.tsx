"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/format";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades & lifts children into view once. */
export function Reveal({
  delay = 0,
  y = 28,
  as = "div",
  children,
  ...rest
}: { delay?: number; y?: number; as?: "div" | "li" } & HTMLMotionProps<"div">) {
  const reduce = useReducedMotion();
  const Comp = (as === "li" ? motion.li : motion.div) as typeof motion.div;
  return (
    <Comp
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Reveals media through an expanding circular mask — like stepping through a hoop. */
export function CircleReveal({
  children,
  className,
  delay = 0,
  origin = "50% 50%",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  origin?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, margin: "-15% 0px" }}
    >
      {/* the mask sits on an inner layer: a fully clipped element may never count as "in view" */}
      <motion.div
        className="relative h-full w-full"
        variants={{ hidden: { clipPath: `circle(0% at ${origin})` }, shown: { clipPath: `circle(100% at ${origin})` } }}
        transition={{ duration: 1.4, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Splits a line into words that rise in one after another. */
export function StaggerWords({
  text,
  className,
  wordClassName,
  delay = 0,
  play,
}: {
  text: string;
  className?: string;
  /**
   * Styles for each word. Gradient text such as `holo-text` must go here, not on a parent:
   * Safari leaves words blank when the gradient sits outside the animated element.
   */
  wordClassName?: string;
  delay?: number;
  /** When provided, animates on this flag instead of on scroll-into-view. */
  play?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        // the wrapper watches the viewport: the word itself starts fully clipped, so it may never count as "in view"
        <motion.span
          key={i}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.24em] -mb-[0.16em] align-bottom"
          initial={reduce ? false : "hidden"}
          {...(play === undefined ? { whileInView: "shown", viewport: { once: true } } : { animate: play ? "shown" : undefined })}
        >
          <motion.span
            className={cn("inline-block", wordClassName)}
            variants={{ hidden: { y: "130%", rotate: 6 }, shown: { y: "0%", rotate: 0 } }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.07 }}
          >
            {w}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </motion.span>
      ))}
    </span>
  );
}
