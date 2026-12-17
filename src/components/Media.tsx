"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Maximize2, X } from "lucide-react";
import type { Figure } from "@/content/types";

/**
 * A project figure: image or muted looping video with a caption.
 * Images open in a full-screen viewer so schematics and plots can be read.
 */
export function Media({
  figure,
  className = "",
  fit = "contain",
  aspect,
  caption = true,
  priority = false,
}: {
  figure: Figure;
  className?: string;
  fit?: "contain" | "cover";
  /** CSS aspect-ratio for the frame, e.g. "4 / 3". Defaults to the figure's own ratio. */
  aspect?: string;
  caption?: boolean;
  priority?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (reduce) videoRef.current?.pause();
  }, [reduce]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const ratio = aspect ?? `${figure.width} / ${figure.height}`;

  return (
    <figure className={className}>
      <div className="relative overflow-hidden border border-line bg-white" style={{ aspectRatio: ratio }}>
        {figure.video ? (
          <video
            ref={videoRef}
            className={`h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"}`}
            src={figure.video}
            poster={figure.src}
            muted
            loop
            playsInline
            autoPlay={!reduce}
            preload="metadata"
            aria-label={figure.alt}
          />
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group block h-full w-full cursor-zoom-in"
            aria-label={`View larger: ${figure.alt}`}
          >
            <Image
              src={figure.src}
              alt={figure.alt}
              width={figure.width}
              height={figure.height}
              priority={priority}
              className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.015] ${
                fit === "cover" ? "object-cover object-top" : "object-contain"
              }`}
            />
            <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center bg-ink/70 text-paper opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Maximize2 size={13} strokeWidth={1.6} />
            </span>
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-[0.82rem] leading-relaxed text-muted">{figure.caption}</figcaption>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={figure.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[90] flex flex-col bg-[#08140f]/95 p-4 md:p-10"
            onClick={() => setOpen(false)}
          >
            <div className="flex items-start justify-between gap-6 pb-4 text-[#e3efe7]">
              <p className="max-w-[60rem] text-[0.85rem] leading-relaxed opacity-80">{figure.caption}</p>
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 shrink-0 place-items-center border border-white/20 hover:border-white/60"
                aria-label="Close"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image
                src={figure.src}
                alt={figure.alt}
                width={figure.width}
                height={figure.height}
                className="h-full w-full object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </figure>
  );
}
