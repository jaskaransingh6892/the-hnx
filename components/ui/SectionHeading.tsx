import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { BlurText } from "@/components/motion/BlurText";
import { LineReveal } from "@/components/motion/LineReveal";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2 rounded-full border border-hnx-blue/15 bg-hnx-blue/[0.07] px-3.5 py-1.5 font-semibold text-hnx-blue",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-hnx-cyan shadow-[0_0_10px_2px_rgba(8,127,156,0.28)]" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  highlightClassName,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  highlight?: string;
  /** Overrides the gradient applied to the highlighted words. */
  highlightClassName?: string;
  description?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      ) : null}

      <LineReveal
        as="h2"
        className={cn(
          "font-display text-[clamp(1.9rem,4.4vw,3.25rem)] font-bold leading-[1.08]",
          align === "center" ? "mx-auto max-w-4xl" : "max-w-3xl",
        )}
      >
        {title}
        {highlight ? (
          <span className={cn("text-gradient-accent", highlightClassName)}> {highlight}</span>
        ) : null}
      </LineReveal>

      {description ? (
        <BlurText
          className={cn(
            "text-[0.975rem] leading-relaxed text-mist-300 sm:text-base",
            align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl",
          )}
        >
          {description}
        </BlurText>
      ) : null}
    </div>
  );
}
