"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { HeroSchematic } from "./HeroSchematic";
import { Container } from "./SectionHeader";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease },
        };

  return (
    <section aria-labelledby="hero-title" className="relative pt-28 md:pt-36">
      <Container>
        <motion.div {...rise(0)} className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line pb-4">
          <span className="label">Electrical Engineering</span>
          <span className="label">{profile.university}</span>
          <span className="label">Class of {profile.graduation.split(" ")[1]}</span>
          <span className="label ml-auto hidden items-center gap-2 sm:inline-flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
            </span>
            {profile.location}
          </span>
        </motion.div>

        <div className="grid gap-14 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.h1
              id="hero-title"
              {...rise(0.08)}
              className="font-serif text-[clamp(3.6rem,10vw,7.6rem)] leading-[0.92] tracking-[-0.03em]"
            >
              Warda
              <br />
              Amin<span className="text-accent">.</span>
            </motion.h1>

            <motion.p {...rise(0.18)} className="mt-9 max-w-[34rem] text-[1.06rem] leading-[1.7] text-ink-2">
              {profile.intro}
            </motion.p>

            <motion.blockquote
              {...rise(0.26)}
              className="mt-8 max-w-[32rem] border-l border-accent pl-5 font-serif text-[1.3rem] italic leading-[1.45] text-ink"
            >
              {profile.philosophy}
            </motion.blockquote>

            <motion.div {...rise(0.34)} className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="#work"
                className="group inline-flex items-center gap-3 bg-ink px-5 py-3.5 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-paper transition-colors hover:bg-accent"
              >
                Explore my work
                <ArrowDownRight size={15} strokeWidth={1.5} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </Link>
              <Link
                href="#contact"
                className="group inline-flex items-center gap-3 border border-line-strong px-5 py-3.5 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink"
              >
                Get in touch
                <ArrowUpRight size={15} strokeWidth={1.5} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>
          </div>

          <motion.div
            className="mx-auto w-full max-w-[620px] lg:col-span-6 lg:max-w-none lg:pl-4 xl:pl-10"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            <HeroSchematic />
          </motion.div>
        </div>

        <motion.dl
          {...rise(0.45)}
          className="mt-16 grid border-y border-line md:mt-20 md:grid-cols-3"
        >
          {profile.now.map((n, i) => (
            <div
              key={n.label}
              className={`py-5 md:px-6 ${i > 0 ? "border-t border-line md:border-l md:border-t-0" : "md:pl-0"}`}
            >
              <dt className="label">{n.label}</dt>
              <dd className="mt-2 text-[0.95rem] text-ink">{n.value}</dd>
            </div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
