import type { Transition, Variants } from "motion/react";

/**
 * Restrained motion presets for CLEANIX.
 * Respects `prefers-reduced-motion` when paired with `<MotionConfig reducedMotion="user">`.
 */

export const cleanixEase = [0.22, 1, 0.36, 1] as const;

export const cleanixTransition: Transition = {
  duration: 0.32,
  ease: cleanixEase,
};

export const cleanixFastTransition: Transition = {
  duration: 0.18,
  ease: cleanixEase,
};

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: cleanixTransition,
  },
};

export const revealUpVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: cleanixTransition,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: cleanixTransition,
  },
};

export const dialogVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 6 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: cleanixFastTransition,
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 4,
    transition: { duration: 0.14, ease: "easeIn" },
  },
};

export const accordionVariants: Variants = {
  collapsed: { opacity: 0, height: 0 },
  expanded: {
    opacity: 1,
    height: "auto",
    transition: { duration: 0.24, ease: cleanixEase },
  },
};
