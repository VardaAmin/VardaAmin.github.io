import { ArrowUpRight, Download, Mail } from "lucide-react";
import { skills, research, researchDirection } from "@/content/skills";
import { profile, education, courses, honors } from "@/content/profile";
import { leadership } from "@/content/experience";
import { Container, SectionHeader } from "./SectionHeader";
import { Reveal } from "./primitives";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="py-24 md:py-32">
      <Container>
        <SectionHeader
          index="04"
          label="Technical skills"
          title={<span id="skills-title">Tools grouped by the kind of problem they solve.</span>}
        />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.05} className="bg-paper p-7 md:p-8">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[0.7rem] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="label">{g.items.length}</span>
              </div>
              <h3 className="mt-8 font-serif text-[1.45rem] leading-tight">{g.title}</h3>
              <p className="mt-1.5 text-[0.85rem] text-muted">{g.note}</p>
              <ul className="mt-7 space-y-2 border-t border-line pt-5">
                {g.items.map((s) => (
                  <li key={s} className="text-[0.93rem] text-ink-2">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="bg-ink py-28 text-paper md:py-40 dark:bg-paper-2 dark:text-ink">
      <Container>
        <Reveal className="mb-16 md:mb-24">
          <div className="flex items-center gap-4 border-t border-current/30 pt-4">
            <span className="font-mono text-[0.7rem] text-accent">05</span>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.08em] opacity-60">Research interests</span>
          </div>
          <h2 id="research-title" className="mt-8 max-w-[52rem] font-serif text-[2.1rem] leading-[1.08] tracking-[-0.015em] md:text-[3.1rem]">
            Where I want to go next: intelligent systems built close to the hardware.
          </h2>
        </Reveal>

        <ol>
          {research.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={i * 0.04}>
                <div className="group grid gap-4 border-t border-current/20 py-9 md:grid-cols-12 md:gap-6">
                  <span className="font-mono text-[0.75rem] opacity-50 md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="font-serif text-[1.7rem] leading-tight transition-colors group-hover:text-accent md:col-span-4">
                    {r.title}
                  </h3>
                  <p className="text-[1rem] leading-[1.7] opacity-75 md:col-span-5">{r.body}</p>
                  <p className="font-mono text-[0.7rem] uppercase leading-[1.9] tracking-[0.06em] opacity-50 md:col-span-2 md:text-right">
                    {r.keywords.map((k) => (
                      <span key={k} className="block">
                        {k}
                      </span>
                    ))}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-4 grid gap-6 border-t border-current/20 pt-10 md:grid-cols-12">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-accent md:col-span-3">Intended direction</p>
          <p className="font-serif text-[1.35rem] italic leading-[1.5] opacity-90 md:col-span-9">{researchDirection}</p>
        </Reveal>
      </Container>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="py-24 md:py-32">
      <Container>
        <SectionHeader
          index="06"
          label="Education and achievements"
          title={<span id="education-title">Academic record.</span>}
        />
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex items-end gap-4">
              <span className="font-serif text-[6.5rem] leading-[0.8] tracking-[-0.04em]">{profile.cgpa}</span>
              <span className="pb-2 font-mono text-[0.8rem] text-muted">
                / {profile.cgpaScale}
                <br />
                CGPA
              </span>
            </div>
            <p className="mt-6 text-[0.95rem] text-muted">100% merit scholarship, {profile.degree}</p>

            <ol className="mt-12 border-t border-line">
              {education.map((e) => (
                <li key={e.degree} className="border-b border-line py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <p className="text-[1.02rem] font-medium">{e.degree}</p>
                    <p className="font-mono text-[0.72rem] text-muted">{e.period}</p>
                  </div>
                  <p className="mt-1 text-[0.92rem] text-ink-2">{e.school}</p>
                  <p className="mt-1 text-[0.88rem] text-muted">{e.detail}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <h3 className="label mb-5">Honours and awards</h3>
              <ul className="border-t border-line">
                {honors.map((h) => (
                  <li key={h.detail} className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                    <span className="text-[0.98rem]">{h.title}</span>
                    <span className="text-[0.88rem] text-muted sm:text-right">{h.detail}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.05} className="mt-12">
              <h3 className="label mb-5">Courses completed with grade A</h3>
              <ul className="flex flex-wrap gap-2">
                {courses.map((c) => (
                  <li key={c} className="border border-line px-3 py-1.5 text-[0.85rem] text-ink-2">
                    {c}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="mt-12">
              <h3 className="label mb-5">Leadership and service</h3>
              <ul className="border-t border-line">
                {leadership.map((l) => (
                  <li key={l.role} className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                    <span className="text-[0.98rem]">{l.role}</span>
                    <span className="text-[0.88rem] text-muted sm:text-right">{l.org}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function Contact() {
  const c = profile.contact;
  const rows = [
    { label: "Email", value: c.email, href: `mailto:${c.email}`, icon: Mail },
    { label: "LinkedIn", value: c.linkedinLabel, href: c.linkedin, icon: ArrowUpRight },
    { label: "GitHub", value: c.githubLabel, href: c.github, icon: ArrowUpRight },
  ];
  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-20 pt-24 md:pt-32">
      <Container>
        <Reveal>
          <div className="flex items-center gap-4 border-t border-line-strong pt-4">
            <span className="font-mono text-[0.7rem] text-accent">07</span>
            <span className="label">Contact</span>
          </div>
          <h2 id="contact-title" className="mt-10 max-w-[52rem] font-serif text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.025em]">
            Open to research internships, graduate study and engineering roles.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <ul className="border-t border-line">
              {rows.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    target={r.href.startsWith("http") ? "_blank" : undefined}
                    rel={r.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 border-b border-line py-6 md:gap-6"
                  >
                    <span className="label w-20 shrink-0 md:w-24">{r.label}</span>
                    <span className="min-w-0 flex-1 text-[0.98rem] [overflow-wrap:anywhere] transition-colors group-hover:text-accent md:text-[1.35rem]">
                      {r.value}
                    </span>
                    <r.icon size={18} strokeWidth={1.4} className="shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.98rem] leading-relaxed text-muted">
              The quickest way to reach me is by email. My CV has the full record of coursework, projects and
              activities.
            </p>
            {c.cvAvailable ? (
              <a
                href={c.cvPath}
                download
                className="group mt-8 inline-flex items-center gap-3 bg-ink px-5 py-3.5 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-paper transition-colors hover:bg-accent"
              >
                Download CV
                <Download size={15} strokeWidth={1.5} className="transition-transform group-hover:translate-y-0.5" />
              </a>
            ) : (
              <div className="mt-8">
                <span
                  aria-disabled="true"
                  className="inline-flex items-center gap-3 border border-dashed border-accent/60 px-5 py-3.5 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-muted"
                >
                  Download CV
                  <Download size={15} strokeWidth={1.5} />
                </span>
                <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-wider text-accent">
                  Placeholder · add {c.cvPath.slice(1)} to /public
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
