"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "none";

const DIRECTION_UNIT: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 1 },
  down: { x: 0, y: -1 },
  left: { x: 1, y: 0 },
  right: { x: -1, y: 0 },
  none: { x: 0, y: 0 },
};

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Side the element travels in from. */
  direction?: Direction;
  delay?: number;
  distance?: number;
  duration?: number;
  /** Fraction of the element that must be on screen before it plays. */
  amount?: number;
};

/**
 * Fades and slides its children into place the first time they scroll into
 * view. Collapses to a plain fade when the visitor prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  distance = 28,
  duration = 0.65,
  amount = 0.2,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const unit = DIRECTION_UNIT[direction];
  const travel = reduceMotion ? 0 : distance;

  const variants: Variants = {
    hidden: {
      opacity: 0,
      x: unit.x * travel,
      y: unit.y * travel,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: reduceMotion ? 0.3 : duration,
        delay,
        ease: EASE_OUT_EXPO,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}
