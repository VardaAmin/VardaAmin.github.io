"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Illustrative technical drawings for the project section.
 * These explain concepts; they are not measured results.
 */

/** Layered control architecture for the shuttle. */
export function ShuttleStack() {
  const layers = [
    { tag: "Raspberry Pi 5", title: "Vision and planning (planned)", items: ["Vision-based navigation", "Pallet retrieval planning"] },
    { tag: "STM32 G474RE", title: "Real-time control", items: ["Six brushless drives and two lifts", "ToF and encoder sensing", "24 V safety and sensor inputs"] },
    { tag: "ESP32-S3", title: "Gateway", items: ["Wireless link", "Battery and temperature monitoring", "RFID"] },
  ];
  return (
    <ol className="border border-line">
      {layers.map((l, i) => (
        <li key={l.tag} className={`grid grid-cols-[6.5rem_1fr] ${i > 0 ? "border-t border-line" : ""}`}>
          <div className="flex flex-col justify-between border-r border-line p-4">
            <span className="font-mono text-[0.68rem] text-accent">L{i + 1}</span>
            <span className="font-mono text-[0.7rem] leading-tight">{l.tag}</span>
          </div>
          <div className="p-4">
            <p className="text-[0.95rem] font-medium">{l.title}</p>
            <p className="mt-1 text-[0.85rem] leading-relaxed text-muted">{l.items.join(" · ")}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Small PPG trace with a dashed region marked as low quality, illustrating signal quality assessment. */
export function PpgQuality() {
  const reduce = useReducedMotion();
  const W = 420;
  const H = 96;
  const pts: string[] = [];
  for (let i = 0; i <= 420; i++) {
    const t = (i / 420) * 5.2;
    const p = t % 1;
    let v = Math.exp(-Math.pow((p - 0.18) / 0.07, 2)) + 0.42 * Math.exp(-Math.pow((p - 0.42) / 0.09, 2));
    // motion-corrupted region
    if (i > 256 && i < 324) v = 0.45 + 0.4 * Math.sin(i * 0.31) * Math.sin(i * 0.11) + 0.12 * Math.sin(i * 0.9);
    v = Math.min(1.05, Math.max(0, v));
    pts.push(`${i ? "L" : "M"}${i} ${(H - 14 - v * 56).toFixed(1)}`);
  }
  return (
    <svg viewBox={`0 0 ${W} ${H + 22}`} className="h-auto w-full" aria-hidden="true">
      <rect x={250} y={4} width={80} height={H - 6} fill="var(--accent-soft)" stroke="var(--accent)" strokeDasharray="3 3" />
      <motion.path
        d={pts.join(" ")}
        fill="none"
        stroke="var(--signal)"
        strokeWidth={1.3}
        initial={reduce ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: "easeInOut" }}
      />
      <g fontFamily="var(--font-mono)" fontSize={8.5} letterSpacing={0.8} fill="var(--muted)">
        <text x={0} y={H + 16}>USABLE</text>
        <text x={290} y={H + 16} textAnchor="middle" fill="var(--accent)">REJECT</text>
        <text x={W} y={H + 16} textAnchor="end">USABLE</text>
      </g>
    </svg>
  );
}
