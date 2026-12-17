"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Hero drawing: a block diagram of a sensing-to-actuation system, drawn like a
 * schematic. Signal pulses travel along the traces; hovering or focusing a block
 * highlights it and explains it. The core cycles through real RV32I encodings.
 */

type Block = { id: string; x: number; y: number; w: number; h: number; label: string; caption: string };

const blocks: Block[] = [
  { id: "sense", x: 24, y: 36, w: 124, h: 58, label: "SENSE", caption: "Optical and position sensors. Raw, noisy, analog." },
  { id: "filter", x: 212, y: 36, w: 124, h: 58, label: "FILTER", caption: "Conditioning and quality checks before anything is trusted." },
  { id: "core", x: 176, y: 160, w: 196, h: 116, label: "RV32I CORE", caption: "Fetch, decode, execute. Where instructions become behaviour." },
  { id: "control", x: 416, y: 176, w: 120, h: 58, label: "CONTROL", caption: "Real-time loops with deterministic timing." },
  { id: "act", x: 416, y: 328, w: 120, h: 58, label: "ACTUATE", caption: "Motors and drives. The point where software meets load." },
  { id: "link", x: 24, y: 328, w: 124, h: 58, label: "LINK", caption: "Communication with the wider system." },
];

// Orthogonal traces between blocks (start/end on block edges).
const traces = [
  { d: "M148 65 H212", dur: 2.4, delay: 0 },
  { d: "M274 94 V160", dur: 2.4, delay: 0.6 },
  { d: "M372 205 H416", dur: 2.4, delay: 1.2 },
  { d: "M476 234 V328", dur: 2.8, delay: 1.6 },
  { d: "M176 250 H86 V328", dur: 3.2, delay: 2.2 },
  { d: "M56 328 V94", dur: 3, delay: 3 },
];

const instructions = [
  { hex: "00a28293", asm: "addi x5, x5, 10" },
  { hex: "007302b3", asm: "add  x5, x6, x7" },
  { hex: "00812503", asm: "lw   x10, 8(x2)" },
  { hex: "00b12623", asm: "sw   x11, 12(x2)" },
  { hex: "407302b3", asm: "sub  x5, x6, x7" },
];

// A PPG-like waveform: systolic peak, dicrotic notch, diastolic decay.
function ppgPath(width: number, height: number, beats: number) {
  const pts: string[] = [];
  const n = 360;
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * beats;
    const p = t % 1;
    const sys = Math.exp(-Math.pow((p - 0.18) / 0.07, 2));
    const dic = 0.42 * Math.exp(-Math.pow((p - 0.42) / 0.09, 2));
    const v = sys + dic;
    const x = (i / n) * width;
    const y = height - 6 - v * (height - 14);
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export function HeroSchematic() {
  const reduce = useReducedMotion();
  const [hover, setHover] = useState<string | null>(null);
  const [ins, setIns] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setIns((i) => (i + 1) % instructions.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  const active = blocks.find((b) => b.id === hover);
  const wave = ppgPath(520, 64, 6);

  return (
    <figure className="relative select-none" aria-label="Diagram of a sensing, computing and actuation system">
      <div className="grid-paper relative border border-line bg-paper-2/40">
        {/* corner ticks */}
        {["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0"].map((p) => (
          <span key={p} aria-hidden className={`absolute ${p} h-2 w-2 border-accent ${p.includes("left") ? "border-l" : "border-r"} ${p.includes("top") ? "border-t" : "border-b"}`} />
        ))}

        <svg viewBox="0 0 560 420" className="block h-auto w-full" role="img" aria-hidden="true">
          {/* traces */}
          {traces.map((t, i) => (
            <g key={i}>
              <path d={t.d} fill="none" stroke="var(--line-strong)" strokeWidth={1} />
              {!reduce && (
                <motion.path
                  d={t.d}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={1.6}
                  pathLength={1}
                  strokeDasharray="0.1 0.9"
                  initial={{ strokeDashoffset: 1.1 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: t.dur, delay: t.delay, repeat: Infinity, repeatDelay: 1.6, ease: "linear" }}
                />
              )}
            </g>
          ))}

          {/* vias at trace junctions */}
          {[
            [148, 65], [212, 65], [274, 94], [274, 160], [372, 205], [416, 205], [476, 234], [476, 328], [176, 250], [86, 328], [56, 328], [56, 94],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={2.2} fill="var(--paper)" stroke="var(--ink-2)" strokeWidth={1} />
          ))}

          {/* blocks */}
          {blocks.map((b) => {
            const on = hover === b.id;
            return (
              <g
                key={b.id}
                tabIndex={0}
                role="button"
                aria-label={`${b.label}: ${b.caption}`}
                onMouseEnter={() => setHover(b.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(b.id)}
                onBlur={() => setHover(null)}
                className="cursor-default outline-none"
              >
                <rect
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={b.h}
                  fill={on ? "var(--accent-soft)" : "var(--paper)"}
                  stroke={on ? "var(--accent)" : "var(--ink-2)"}
                  strokeWidth={on ? 1.4 : 1}
                  style={{ transition: "all .25s ease" }}
                />
                <text
                  x={b.x + 10}
                  y={b.y + 18}
                  fontFamily="var(--font-mono)"
                  fontSize={10}
                  letterSpacing={1.2}
                  fill={on ? "var(--accent)" : "var(--ink)"}
                >
                  {b.label}
                </text>
                {/* pin stubs */}
                {[0.3, 0.5, 0.7].map((f) => (
                  <line key={f} x1={b.x + b.w * f} x2={b.x + b.w * f} y1={b.y + b.h} y2={b.y + b.h - 5} stroke="var(--line-strong)" />
                ))}
              </g>
            );
          })}

          {/* core internals: pipeline stages + live decode */}
          <g pointerEvents="none" fontFamily="var(--font-mono)">
            {["IF", "ID", "EX", "WB"].map((s, i) => (
              <g key={s}>
                <rect x={188 + i * 44} y={186} width={38} height={20} fill="none" stroke="var(--line-strong)" />
                <text x={207 + i * 44} y={200} fontSize={9} textAnchor="middle" fill={i === 1 ? "var(--accent)" : "var(--muted)"}>
                  {s}
                </text>
              </g>
            ))}
            <AnimatePresence mode="wait">
              <motion.g
                key={ins}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <text x={188} y={232} fontSize={10.5} fill="var(--ink)">
                  0x{instructions[ins].hex}
                </text>
                <text x={188} y={252} fontSize={10.5} fill="var(--muted)" style={{ whiteSpace: "pre" }}>
                  {"→ " + instructions[ins].asm}
                </text>
              </motion.g>
            </AnimatePresence>
          </g>

          {/* PPG scope inside LINK/SENSE region bottom */}
          <g transform="translate(176 316)">
            <rect width={196} height={78} fill="var(--paper)" stroke="var(--line-strong)" />
            <text x={8} y={14} fontFamily="var(--font-mono)" fontSize={8.5} letterSpacing={1} fill="var(--muted)">
              PPG · CH1
            </text>
            <svg x={0} y={18} width={196} height={58} viewBox="0 0 196 64" preserveAspectRatio="none">
              <motion.g
                animate={reduce ? undefined : { x: [0, -173.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              >
                <path d={wave} fill="none" stroke="var(--signal)" strokeWidth={1.3} vectorEffect="non-scaling-stroke" />
              </motion.g>
            </svg>
          </g>
        </svg>
      </div>

      <figcaption className="mt-3 flex min-h-[2.5rem] items-start justify-between gap-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={active?.id ?? "default"}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-[0.72rem] leading-relaxed text-muted"
          >
            {active ? (
              <>
                <span className="text-accent">{active.label}</span> {active.caption}
              </>
            ) : (
              "Fig. 0 · From signal to decision to motion. Hover a block."
            )}
          </motion.p>
        </AnimatePresence>
      </figcaption>
    </figure>
  );
}
