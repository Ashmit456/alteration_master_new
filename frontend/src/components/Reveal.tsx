"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const elements = {
  article: motion.article,
  div: motion.div,
  figure: motion.figure,
  footer: motion.footer,
  header: motion.header,
  h1: motion.h1,
  section: motion.section,
};

type RevealProps = {
  as?: keyof typeof elements;
  children: ReactNode;
  "aria-label"?: string;
  className?: string;
  delay?: number;
  distance?: number;
  duration?: number;
  amount?: number;
  id?: string;
};

export default function Reveal({
  as = "div",
  children,
  "aria-label": ariaLabel,
  className,
  delay = 0,
  distance = 14,
  duration = 0.5,
  amount = 0.15,
  id,
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Element = elements[as];

  return (
    <Element
      aria-label={ariaLabel}
      className={className}
      id={id}
      initial={reduceMotion ? false : { opacity: 1, y: distance }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: "easeOut" }}
    >
      {children}
    </Element>
  );
}
