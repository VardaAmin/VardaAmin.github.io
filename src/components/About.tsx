import Image from "next/image";
import { profile } from "@/content/profile";
import { Container, SectionHeader } from "./SectionHeader";
import { Reveal } from "./primitives";

const interests = [
  "Embedded systems and firmware",
  "Computer architecture and RISC-V",
  "Robotics and autonomous systems",
  "Digital systems and SystemVerilog",
  "Signal processing and biomedical signals",
  "Artificial intelligence and machine learning",
  "Semiconductor and hardware engineering",
  "Intelligent automation",
];

const principles = [
  {
    title: "Start from the mechanism",
    body: "Before using a tool or a library, I want to know what it is doing underneath: how an instruction is encoded, why a filter has the response it has, what limits a motor's torque.",
  },
  {
    title: "Calculate, simulate, then build",
    body: "My projects move through the same stages: hand calculation, simulation in LTspice, HFSS or Verilator, and only then hardware. On the shuttle, simulation caught a pre-charge fault and an over-voltage on emergency stop before anything was built.",
  },
  {
    title: "Think in systems",
    body: "A sensor, a processor and an actuator are rarely the hard part on their own. The interesting problems sit at the interfaces between them.",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 md:py-32">
      <Container>
        <SectionHeader
          index="01"
          label="About"
          title={
            <span id="about-title">
              An electrical engineer interested in how things work at the{" "}
              <em className="not-italic text-accent">fundamental level</em>, and in turning that understanding into working
              systems.
            </span>
          }
        />

        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            {profile.portrait && (
              <div className="mb-8 w-44 border border-line bg-paper-2 p-1.5 sm:w-56">
                <Image
                  src={profile.portrait}
                  alt="Portrait of Warda Amin"
                  width={640}
                  height={800}
                  className="h-auto w-full"
                />
              </div>
            )}
            <dl className="divide-y divide-line border-y border-line">
              {[
                ["Degree", profile.degree],
                ["University", profile.university],
                ["Expected graduation", profile.graduation],
                ["CGPA", `${profile.cgpa} / ${profile.cgpaScale}`],
                ["Based in", profile.location],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 py-3.5">
                  <dt className="label">{k}</dt>
                  <dd className="text-right text-[0.95rem]">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="space-y-6 text-[1.05rem] leading-[1.75] text-ink-2 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p>
                I am in my final year of Electrical Engineering at the University of Central Punjab in Lahore, on a
                full merit scholarship. My work sits across three layers of electronic systems: digital hardware
                design, system-level electronics, and wearable sensing.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p>
                At MEDS Lab, UET Lahore, I worked through the RISC-V instruction set and designed SystemVerilog RTL
                with self-checking verification. For my final year project, sponsored by Sky Power Limited, I designed
                the electrical architecture of an autonomous pallet shuttle and used simulation to find and fix faults
                in its power and safety circuits before any hardware was built. At 10x Engineers I am researching
                PPG and motion-signal processing for a smart ring.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                My research interests lie where these meet: low-power, reliable electronics for on-body sensing and
                processing. I want to take this work through graduate research, from algorithms and boards into
                circuits and silicon.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="label mb-6">Technical interests</h3>
            <ul className="space-y-2.5">
              {interests.map((i, n) => (
                <li key={i} className="flex gap-4 text-[0.95rem]">
                  <span className="w-5 font-mono text-[0.7rem] leading-[1.6rem] text-muted">{String(n + 1).padStart(2, "0")}</span>
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <h3 className="label mb-6">How I approach problems</h3>
            <div className="grid gap-px border border-line bg-line sm:grid-cols-3">
              {principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.06} className="bg-paper p-6">
                  <span className="font-mono text-[0.7rem] text-accent">{String.fromCharCode(65 + i)}</span>
                  <h4 className="mt-6 font-serif text-[1.3rem] leading-tight">{p.title}</h4>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-muted">{p.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
