"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type StoryStep = { kicker: string; title: string; body: string };

/**
 * Scroll-driven story: on large screens the visual stays pinned on the left and
 * changes as each step on the right scrolls into the middle of the screen.
 * On small screens each step simply shows its own visual inline.
 */
export function ScrollStory({ steps, visuals }: { steps: StoryStep[]; visuals: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      {/* Pinned visual (large screens) */}
      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-24">
          <div className="mb-4 flex items-center gap-3" aria-hidden>
            {steps.map((s, i) => (
              <span
                key={s.title}
                className={`h-[3px] flex-1 transition-colors duration-500 ${i <= active ? "bg-accent" : "bg-line"}`}
              />
            ))}
          </div>
          <div className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
              >
                {visuals[active]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Steps */}
      <ol className="lg:col-span-5">
        {steps.map((s, i) => (
          <li
            key={s.title}
            data-step={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="flex min-h-0 flex-col justify-center border-t border-line py-10 lg:min-h-[78vh] lg:border-t-0 lg:py-0"
          >
            <div
              className={`transition-opacity duration-500 lg:border-l-2 lg:pl-6 ${
                i === active ? "lg:border-accent lg:opacity-100" : "lg:border-line lg:opacity-40"
              }`}
            >
              <span className="font-mono text-[0.72rem] uppercase tracking-[0.08em] text-accent">
                {String(i + 1).padStart(2, "0")} · {s.kicker}
              </span>
              <h4 className="mt-3 font-serif text-[1.6rem] leading-[1.15] tracking-[-0.015em] md:text-[1.9rem]">
                {s.title}
              </h4>
              <p className="mt-4 text-[1rem] leading-[1.75] text-ink-2">{s.body}</p>
            </div>
            <div className="mt-6 min-w-0 lg:hidden">{visuals[i]}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}
