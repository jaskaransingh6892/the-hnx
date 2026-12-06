"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, withGsap } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/content";

/**
 * Scroll-driven delivery timeline. The connecting line fills as the
 * section moves through the viewport; each step fades in beside it.
 */
export function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => withGsap(({ gsap }) => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      // The rail fills as the timeline passes through the viewport.
      gsap.fromTo(
        "[data-process='rail-fill']",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top 72%", end: "bottom 65%", scrub: 0.6 },
        },
      );

      // Each step owns its trigger. Driving them all from the section's top
      // meant the lower steps finished animating while still far below the
      // fold, so by the time you scrolled down there was nothing left to see.
      // Scoped to root, not the document: gsap.context() only rewrites
      // selector strings handed to tween methods, not this lookup.
      const steps = [...root.querySelectorAll<HTMLElement>("[data-process='step']")];
      for (const step of steps) {
        gsap.from(step, {
          opacity: 0,
          y: 30,
          duration: 0.7,
          ease: "expo.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: step, start: "top 88%", once: true },
        });
      }
    }, root);

    return () => context.revert();
  }), []);

  return (
    <section id="process" data-chapter="Process" className="relative overflow-hidden border-y border-slate-900/[0.06] bg-[#f9f6ff] py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(155,114,248,0.10),transparent_60%)]"
      />

      <div className="shell relative flex flex-col gap-16">
        <SectionHeading
          eyebrow="How we work"
          title="From First Conversation"
          highlight="to Continuous Growth"
          description="A process with no mystery in it. You always know what is being built, why, and what happens next."
        />

        <div ref={ref} className="relative mx-auto w-full max-w-4xl">
          {/* rail */}
          <div
            aria-hidden
            className="absolute left-[1.4375rem] top-2 bottom-2 w-px bg-slate-900/[0.08] sm:left-[2.1875rem]"
          />
          <div
            aria-hidden
            data-process="rail-fill"
            className="absolute left-[1.4375rem] top-2 bottom-2 w-px origin-top scale-y-0 bg-[linear-gradient(180deg,#22d3ee,#5b86ff,#9b72f8)] sm:left-[2.1875rem]"
          />

          <ol className="flex flex-col gap-10 sm:gap-12">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <li key={step.step} data-process="step" className="group relative flex gap-5 sm:gap-8">
                  <div className="relative z-10 shrink-0">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-slate-900/12 bg-ink-900 shadow-[0_10px_40px_-16px_rgba(91,134,255,0.9)] transition-colors duration-500 group-hover:border-hnx-cyan/45 sm:h-[4.5rem] sm:w-[4.5rem]">
                      <Icon
                        className="h-5 w-5 text-hnx-cyan transition-transform duration-500 group-hover:scale-110 sm:h-7 sm:w-7"
                        strokeWidth={1.5}
                      />
                    </span>
                  </div>

                  <div className="edge-glow glass relative flex-1 rounded-2xl p-5 transition-transform duration-500 group-hover:-translate-y-1 sm:p-7">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span className="font-mono text-[0.8125rem] font-medium text-hnx-cyan">
                        {step.step}
                      </span>
                      <h3 className="font-display text-xl font-semibold text-mist-100 sm:text-2xl">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-[0.9375rem] font-medium text-mist-200">
                      {step.description}
                    </p>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-mist-300">
                      {step.detail}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {step.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="rounded-full border border-slate-900/8 bg-slate-900/[0.03] px-2.5 py-1 text-[0.6875rem] text-mist-300"
                        >
                          {deliverable}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
