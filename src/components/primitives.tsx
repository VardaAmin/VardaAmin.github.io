"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { isPlaceholder, type Text } from "@/content/types";

/** Fades content up once as it enters the viewport. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Renders text, or a clearly marked placeholder for missing information. */
export function T({ value, className }: { value: Text; className?: string }) {
  if (!isPlaceholder(value)) return <span className={className}>{value}</span>;
  return (
    <span
      className={`inline-flex items-baseline gap-2 border border-dashed border-accent/60 px-1.5 py-0.5 ${className ?? ""}`}
      title="Placeholder: replace with real information"
    >
      <span className="font-mono text-[0.6rem] uppercase tracking-wider text-accent">placeholder</span>
      <span className="text-muted">{value.hint}</span>
    </span>
  );
}
