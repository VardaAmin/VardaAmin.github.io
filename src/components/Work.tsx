import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { featuredProjects, figures, projectIndex, shuttleStory } from "@/content/projects";
import type { Project, Status } from "@/content/types";
import { Container, SectionHeader } from "./SectionHeader";
import { Reveal } from "./primitives";
import { Media } from "./Media";
import { PpgQuality, ShuttleStack } from "./drawings";
import { ScrollStory } from "./ScrollStory";

export function StatusTag({ status }: { status: Status }) {
  const live = status === "In development" || status === "Ongoing research";
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted">
      <span className={`h-1.5 w-1.5 ${live ? "bg-accent" : "bg-line-strong"}`} />
      {status}
    </span>
  );
}

export function Facts({ facts }: { facts: NonNullable<Project["facts"]> }) {
  return (
    <dl
      className={`grid grid-cols-2 gap-px border-y border-line bg-line ${
        facts.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"
      }`}
    >
      {facts.map((f) => (
        <div key={f.label} className="bg-paper px-4 py-5 md:px-5">
          <dt className="sr-only">{f.label}</dt>
          <dd>
            <span className="block font-serif text-[2.4rem] leading-none tracking-[-0.02em]">{f.value}</span>
            <span className="mt-2 block text-[0.82rem] leading-snug text-muted">{f.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function CaseLink({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <Link
      href={`/work/${slug}/`}
      className="group inline-flex items-center gap-3 border-b border-ink pb-1 font-mono text-[0.75rem] uppercase tracking-[0.08em] transition-colors hover:border-accent hover:text-accent"
    >
      {children}
      <ArrowRight size={14} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function LeadProject({ p }: { p: Project }) {
  return (
    <article aria-labelledby={`${p.slug}-title`} className="border-t border-line-strong pt-8">
      <Reveal className="flex flex-wrap items-center justify-between gap-4">
        <span className="label">Lead project · {p.context}</span>
        <StatusTag status={p.status} />
      </Reveal>

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h3 id={`${p.slug}-title`} className="font-serif text-[2.4rem] leading-[1.04] tracking-[-0.02em] md:text-[3.4rem]">
            {p.title}
          </h3>
          <p className="mt-6 text-[1.05rem] leading-[1.7] text-ink-2">{p.summary}</p>
          <p className="mt-5 text-[0.95rem] leading-[1.7] text-muted">{p.approach[1]}</p>
          <div className="mt-9">
            <CaseLink slug={p.slug}>Read the case study</CaseLink>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0 lg:col-span-7">
          {p.cover && <Media figure={p.cover} priority />}
        </Reveal>
      </div>

      {p.facts && (
        <Reveal className="mt-14">
          <Facts facts={p.facts} />
        </Reveal>
      )}

      {p.slug === "pallet-shuttle" && p.gallery && (
        <div className="mt-20">
          <p className="label mb-8">How the design came together · scroll</p>
          <ScrollStory
            steps={shuttleStory}
            visuals={[
              "/images/fyp/shuttle-v6.jpg",
              "/images/fyp/wiring-overview.jpg",
              "/images/fyp/sim-precharge.jpg",
              "/images/fyp/sim-estop.jpg",
              null,
              "/images/fyp/grid-transfer-poster.jpg",
            ].map((src, i) => {
              const g = p.gallery!.find((f) => f.src === src);
              return g ? (
                <Media key={i} figure={g} />
              ) : (
                <div key={i} className="border border-line bg-paper-2 p-6">
                  <ShuttleStack />
                </div>
              );
            })}
          />
        </div>
      )}
    </article>
  );
}

function SecondaryProject({ p, n }: { p: Project; n: string }) {
  return (
    <Reveal className="h-full min-w-0">
      <article aria-labelledby={`${p.slug}-title`} className="flex h-full flex-col border-t border-line-strong pt-6">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[0.7rem] text-accent">{n}</span>
          <StatusTag status={p.status} />
        </div>
        <p className="label mt-8">{p.context}</p>
        <h3 id={`${p.slug}-title`} className="mt-3 font-serif text-[1.75rem] leading-[1.1] tracking-[-0.015em]">
          {p.title}
        </h3>
        <p className="mt-4 text-[0.97rem] leading-[1.7] text-ink-2">{p.summary}</p>
        <div className="my-7">
          {p.cover ? (
            <Media figure={p.cover} aspect="4 / 3" fit="cover" caption={false} />
          ) : (
            <div className="flex aspect-[4/3] items-center border border-line bg-paper-2/40 p-5">
              <PpgQuality />
            </div>
          )}
        </div>
        <p className="font-mono text-[0.72rem] leading-relaxed text-muted">{p.technologies.slice(0, 6).join(" / ")}</p>
        <div className="mt-auto pt-8">
          <CaseLink slug={p.slug}>Read the case study</CaseLink>
        </div>
      </article>
    </Reveal>
  );
}

export function Work() {
  const [lead, ...rest] = featuredProjects;

  return (
    <section id="work" aria-labelledby="work-title" className="py-24 md:py-32">
      <Container>
        <SectionHeader
          index="03"
          label="Selected work"
          title={<span id="work-title">Projects where the hardware, the signal and the system all have to work together.</span>}
          aside="Each featured project has a case study covering the problem, the engineering approach, my part in it and its current status."
        />

        <LeadProject p={lead} />

        <div className="mt-28 grid gap-16 md:grid-cols-2 md:gap-10 lg:grid-cols-3">
          {rest.map((p, i) => (
            <SecondaryProject key={p.slug} p={p} n={`0${i + 2}`} />
          ))}
        </div>

        <div className="mt-28">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <h3 className="font-serif text-[1.8rem] leading-tight">From the notebook</h3>
            <p className="max-w-[28rem] text-[0.9rem] leading-relaxed text-muted">
              RF simulations from coursework and digital designs from MEDS training. Select a figure to enlarge it.
            </p>
          </Reveal>
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-4">
            {figures.map((f, i) => (
              <Reveal key={f.src} delay={(i % 4) * 0.04} className="mb-8 break-inside-avoid">
                <Media figure={f} />
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <Reveal className="mb-6 flex items-end justify-between gap-6">
            <h3 className="font-serif text-[1.8rem] leading-tight">Other work</h3>
            <span className="label hidden sm:block">{projectIndex.length} entries</span>
          </Reveal>
          <div role="table" aria-label="Other projects" className="border-b border-line">
            <div role="row" className="hidden grid-cols-12 gap-6 border-t border-line-strong py-3 md:grid">
              <span role="columnheader" className="label col-span-4">Project</span>
              <span role="columnheader" className="label col-span-2">Area</span>
              <span role="columnheader" className="label col-span-4">Tools</span>
              <span role="columnheader" className="label col-span-2 text-right">Status</span>
            </div>
            {projectIndex.map((p) => {
              const inner = (
                <>
                  <div role="cell" className="md:col-span-4">
                    <p className="flex items-start gap-2 text-[1rem] font-medium leading-snug transition-colors group-hover:text-accent">
                      {p.title}
                      {p.href && (
                        <ArrowUpRight size={14} strokeWidth={1.5} className="mt-1 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      )}
                    </p>
                    <p className="mt-1.5 text-[0.88rem] leading-relaxed text-muted">{p.description}</p>
                  </div>
                  <div role="cell" className="label md:col-span-2 md:pt-1">{p.domain}</div>
                  <div role="cell" className="font-mono text-[0.72rem] leading-relaxed text-ink-2 md:col-span-4 md:pt-1">
                    {p.tools.join(" / ")}
                  </div>
                  <div role="cell" className="md:col-span-2 md:pt-0.5 md:text-right">
                    <StatusTag status={p.status} />
                  </div>
                </>
              );
              const cls = "group grid gap-2 border-t border-line py-5 md:grid-cols-12 md:gap-6";
              return p.href ? (
                <a key={p.title} role="row" href={p.href} target="_blank" rel="noreferrer" className={cls}>
                  {inner}
                </a>
              ) : (
                <div key={p.title} role="row" className={cls}>
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
