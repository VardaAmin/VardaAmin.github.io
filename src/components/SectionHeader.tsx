import type { ReactNode } from "react";
import { Reveal } from "./primitives";

/** Editorial section opener: hairline rule, index number, label and a serif statement. */
export function SectionHeader({
  index,
  label,
  title,
  aside,
}: {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <Reveal className="mb-14 md:mb-20">
      <div className="flex items-center gap-4 border-t border-line-strong pt-4">
        <span className="font-mono text-[0.7rem] text-accent">{index}</span>
        <span className="label">{label}</span>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-12">
        <h2 className="font-serif text-[2.1rem] leading-[1.08] tracking-[-0.015em] md:col-span-8 md:text-[3.1rem]">
          {title}
        </h2>
        {aside && (
          <div className="text-[0.95rem] leading-relaxed text-muted md:col-span-4 md:self-end">{aside}</div>
        )}
      </div>
    </Reveal>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 md:px-10 ${className}`}>{children}</div>;
}
