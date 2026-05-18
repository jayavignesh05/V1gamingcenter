import { type Transition } from "framer-motion";

export const easeCustom = [0.22, 1, 0.36, 1] as [number, number, number, number];

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: easeCustom, delay } satisfies Transition,
});

export const fadeIn = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: {
    duration: 0.9,
    ease: "easeOut" as const,
    delay,
  } satisfies Transition,
});
