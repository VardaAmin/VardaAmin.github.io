import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/content/projects";
import { Container } from "@/components/SectionHeader";
import { Reveal } from "@/components/primitives";
import { Facts, StatusTag } from "@/components/Work";
import { Media } from "@/components/Media";
import { PpgQuality, ShuttleStack } from "@/components/drawings";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = featuredProjects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: { title: `${p.title} · Warda Amin`, description: p.summary },
  };
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-4">
          <span className="font-mono text-[0.7rem] text-accent">{n}</span>
          <h2 className="mt-3 font-serif text-[1.9rem] leading-tight">{title}</h2>
        </div>
        <div className="space-y-5 text-[1.05rem] leading-[1.75] text-ink-2 md:col-span-8">{children}</div>
      </section>
    </Reveal>
  );
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = featuredProjects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = featuredProjects[index];
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return (
    <article className="pb-24 pt-28 md:pt-36">
      <Container>
        <Link
          href="/#work"
          className="group inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-muted hover:text-ink"
        >
          <ArrowLeft size={14} strokeWidth={1.5} className="transition-transform group-hover:-translate-x-0.5" />
          All work
        </Link>

        <Reveal className="mt-10 border-t border-line-strong pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="label">Case study {String(index + 1).padStart(2, "0")}</span>
            <StatusTag status={p.status} />
          </div>
          <h1 className="mt-10 max-w-[60rem] font-serif text-[clamp(2.6rem,6.5vw,5.2rem)] leading-[1] tracking-[-0.025em]">
            {p.title}
          </h1>
          <p className="mt-8 max-w-[44rem] text-[1.15rem] leading-[1.7] text-ink-2">{p.summary}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="mt-14 grid border-y border-line sm:grid-cols-3">
            {[
              ["Context", p.context],
              ["Period", p.period],
              ["Domain", p.domain],
            ].map(([k, v], i) => (
              <div key={k} className={`py-5 sm:px-6 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : "sm:pl-0"}`}>
                <dt className="label">{k}</dt>
                <dd className="mt-2 text-[0.95rem]">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {p.note && (
          <Reveal>
            <p className="mt-8 max-w-[44rem] border-l border-accent pl-5 text-[0.95rem] leading-relaxed text-muted">{p.note}</p>
          </Reveal>
        )}

        <Reveal delay={0.1} className="my-16">
          {p.cover ? (
            <div className="mx-auto max-w-[980px]">
              <Media figure={p.cover} priority />
            </div>
          ) : (
            <div className="border border-line bg-paper-2/40 p-5 md:p-10">
              <div className="mx-auto max-w-[760px]">
                <PpgQuality />
              </div>
              <p className="mt-4 text-center text-[0.82rem] text-muted">
                Illustration: a PPG trace with a motion-corrupted segment that quality checks would reject. Not measured data.
              </p>
            </div>
          )}
        </Reveal>

        {p.facts && (
          <Reveal className="mb-16">
            <Facts facts={p.facts} />
          </Reveal>
        )}

        <Block n="01" title="Problem">
          {p.problem.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </Block>

        <Block n="02" title="Engineering approach">
          {p.approach.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {p.slug === "pallet-shuttle" && (
            <div className="pt-4">
              <ShuttleStack />
            </div>
          )}
        </Block>

        {p.gallery && p.gallery.length > 0 && (
          <Reveal>
            <section className="border-t border-line py-12 md:py-16">
              <div className="mb-8 flex items-baseline gap-4">
                <span className="font-mono text-[0.7rem] text-accent">Figures</span>
                <span className="text-[0.9rem] text-muted">Select an image to enlarge it.</span>
              </div>
              <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
                {p.gallery.map((g) => (
                  <Media
                    key={g.src}
                    figure={g}
                    className={g.width / g.height > 2 || g.width >= 1600 ? "md:col-span-2" : ""}
                  />
                ))}
              </div>
            </section>
          </Reveal>
        )}

        <Block n="03" title="Technologies">
          <ul className="flex flex-wrap gap-2">
            {p.technologies.map((t) => (
              <li key={t} className="border border-line px-3 py-1.5 font-mono text-[0.75rem]">
                {t}
              </li>
            ))}
          </ul>
        </Block>

        <Block n="04" title="My contributions">
          <ul className="space-y-3">
            {p.contributions.map((c) => (
              <li key={c} className="flex gap-4">
                <span aria-hidden className="mt-[0.85em] h-px w-4 shrink-0 bg-accent" />
                {c}
              </li>
            ))}
          </ul>
        </Block>

        <Block n="05" title="Challenges and decisions">
          <div className="grid gap-px border border-line bg-line">
            {p.decisions.map((d) => (
              <div key={d.title} className="bg-paper p-6">
                <h3 className="text-[1rem] font-medium text-ink">{d.title}</h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{d.body}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block n="06" title="Outcome and status">
          {p.outcome.map((t) => (
            <p key={t}>{t}</p>
          ))}
          {p.links && (
            <ul className="flex flex-wrap gap-6 pt-2">
              {p.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 border-b border-ink pb-1 font-mono text-[0.75rem] uppercase tracking-[0.08em] hover:border-accent hover:text-accent"
                  >
                    {l.label}
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Block>

        <Link
          href={`/work/${next.slug}/`}
          className="group mt-10 flex flex-col gap-3 border-y border-line-strong py-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="label">Next case study</span>
            <p className="mt-3 font-serif text-[2rem] leading-tight transition-colors group-hover:text-accent md:text-[2.6rem]">
              {next.title}
            </p>
          </div>
          <ArrowRight size={28} strokeWidth={1.2} className="text-muted transition-transform group-hover:translate-x-1.5 group-hover:text-accent" />
        </Link>
      </Container>
    </article>
  );
}
