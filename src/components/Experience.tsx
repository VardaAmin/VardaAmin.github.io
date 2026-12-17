import { experience } from "@/content/experience";
import { Container, SectionHeader } from "./SectionHeader";
import { Reveal } from "./primitives";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="py-24 md:py-32">
      <Container>
        <SectionHeader
          index="02"
          label="Experience"
          title={<span id="experience-title">Training and industry work, from the instruction set to the wearable.</span>}
        />

        <ol className="border-b border-line">
          {experience.map((e, i) => (
            <li key={e.org}>
              <Reveal delay={i * 0.04}>
                <article className="group grid gap-6 border-t border-line py-10 transition-colors md:grid-cols-12 md:py-14">
                  <div className="md:col-span-3">
                    <p className="font-mono text-[0.75rem] text-ink">{e.period}</p>
                    {e.place && <p className="label mt-1.5">{e.place}</p>}
                  </div>
                  <div className="md:col-span-5">
                    <h3 className="font-serif text-[1.9rem] leading-tight tracking-[-0.01em] transition-colors group-hover:text-accent">
                      {e.org}
                    </h3>
                    <p className="mt-1.5 text-[0.95rem] text-muted">{e.role}</p>
                    <p className="mt-5 text-[1rem] leading-relaxed text-ink-2">{e.summary}</p>
                  </div>
                  <div className="md:col-span-4">
                    <ul className="space-y-2.5 text-[0.93rem] leading-relaxed text-ink-2">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 font-mono text-[0.7rem] leading-relaxed text-muted">{e.tools.join("  /  ")}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

      </Container>
    </section>
  );
}
