"use client";

import { useEffect, useRef, useState } from "react";
import { featureCategories } from "@/lib/dinenex";
import { cn } from "@/lib/utils";
import { DineNexStatusPill } from "./DineNexStatus";

/** Height of the fixed navbar, so a scrolled-to heading is not hidden under it. */
const NAV_OFFSET = 108;

/**
 * The feature directory.
 *
 * A sticky category list on the left, the categories themselves on the right.
 * With this many capabilities a flat grid becomes a wall nobody reads to the
 * bottom of; the index gives a reader a way to go straight to the part of the
 * business they came to ask about.
 *
 * Every section is in the DOM and fully rendered — the navigation scrolls,
 * it does not filter. That keeps the whole directory readable without
 * JavaScript, and keeps every feature crawlable.
 */
export function DineNexFeatures() {
  const [active, setActive] = useState(featureCategories[0]?.id ?? "");
  const chipsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = featureCategories
      .map((category) => document.getElementById(category.id))
      .filter((node): node is HTMLElement => node !== null);

    if (sections.length === 0) return;

    /* Resolve the active category from scroll position rather than from
       whichever entry fired last: with sections this tall, several can be
       intersecting at once, and the topmost one above the fold is the one a
       reader considers themselves to be in. */
    const resolve = () => {
      let current = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= NAV_OFFSET + 8) current = section;
      }

      // At the very bottom the last section may never reach the offset line,
      // so claim it explicitly once the page can scroll no further.
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      const next = atEnd ? sections[sections.length - 1] : current;

      if (next) setActive(next.id);
    };

    resolve();
    window.addEventListener("scroll", resolve, { passive: true });
    window.addEventListener("resize", resolve);

    return () => {
      window.removeEventListener("scroll", resolve);
      window.removeEventListener("resize", resolve);
    };
  }, []);

  // Keep the active chip in view on mobile, where the list scrolls sideways.
  useEffect(() => {
    const container = chipsRef.current;
    if (!container) return;

    const chip = container.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!chip) return;

    const left = chip.offsetLeft - container.offsetWidth / 2 + chip.offsetWidth / 2;
    container.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  const go = (id: string) => {
    const section = document.getElementById(id);
    if (!section) return;

    const top = section.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-14">
      {/* Mobile: a horizontal rail of category chips. */}
      <div
        ref={chipsRef}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
      >
        {featureCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            data-chip={category.id}
            onClick={() => go(category.id)}
            aria-current={active === category.id ? "true" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-[0.8125rem] font-medium transition-colors",
              active === category.id
                ? "border-hnx-blue/30 bg-hnx-blue/[0.08] text-hnx-blue"
                : "border-slate-900/10 bg-white/60 text-mist-300 hover:text-mist-100",
            )}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Desktop: a sticky index beside the content. */}
      <nav
        aria-label="Feature categories"
        className="hidden lg:sticky lg:top-28 lg:block lg:w-64 lg:shrink-0"
      >
        <p className="eyebrow mb-4 text-mist-400">Jump to</p>
        <ul className="flex flex-col gap-1 border-l border-slate-900/[0.08]">
          {featureCategories.map((category) => {
            const Icon = category.icon;
            const current = active === category.id;

            return (
              <li key={category.id}>
                <button
                  type="button"
                  onClick={() => go(category.id)}
                  aria-current={current ? "true" : undefined}
                  className={cn(
                    "group -ml-px flex w-full items-center gap-2.5 border-l-2 py-2 pl-4 text-left text-[0.8125rem] transition-colors",
                    current
                      ? "border-hnx-blue font-semibold text-hnx-blue"
                      : "border-transparent text-mist-300 hover:border-slate-900/20 hover:text-mist-100",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0 transition-colors",
                      current ? "text-hnx-cyan" : "text-mist-400 group-hover:text-mist-300",
                    )}
                    strokeWidth={1.8}
                  />
                  {category.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex min-w-0 flex-1 flex-col gap-16">
        {featureCategories.map((category) => {
          const Icon = category.icon;

          return (
            <section key={category.id} id={category.id} className="scroll-mt-28">
              <div className="flex flex-col gap-3 border-b border-slate-900/[0.08] pb-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-hnx-blue/15 bg-hnx-blue/[0.07]">
                    <Icon className="h-5 w-5 text-hnx-blue" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-display text-[1.375rem] font-bold text-mist-100">
                    {category.label}
                  </h3>
                </div>
                <p className="text-[0.9375rem] leading-relaxed text-mist-300">{category.summary}</p>
              </div>

              <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                {category.features.map((feature) => {
                  const FeatureIcon = feature.icon;

                  return (
                    <li key={feature.name}>
                      <article className="glass edge-glow flex h-full flex-col rounded-2xl p-6">
                        <div className="flex items-start justify-between gap-3">
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-900/10 bg-white/70">
                            <FeatureIcon className="h-4 w-4 text-hnx-cyan" strokeWidth={1.9} />
                          </span>
                          <DineNexStatusPill status={feature.status} phase={feature.phase} />
                        </div>

                        <h4 className="mt-4 font-display text-[1.0625rem] font-bold leading-snug text-mist-100">
                          {feature.name}
                        </h4>
                        <p className="mt-2 text-[0.875rem] leading-relaxed text-mist-200">
                          {feature.what}
                        </p>

                        <dl className="mt-4 flex flex-col gap-3 border-t border-slate-900/[0.07] pt-4">
                          <div>
                            <dt className="eyebrow text-mist-400">How it works</dt>
                            <dd className="mt-1 text-[0.8125rem] leading-relaxed text-mist-300">
                              {feature.how}
                            </dd>
                          </div>
                          <div>
                            <dt className="eyebrow text-mist-400">Why it matters</dt>
                            <dd className="mt-1 text-[0.8125rem] leading-relaxed text-mist-300">
                              {feature.benefit}
                            </dd>
                          </div>
                          <div>
                            <dt className="eyebrow text-mist-400">In practice</dt>
                            <dd className="mt-1 text-[0.8125rem] leading-relaxed text-mist-300">
                              {feature.useCase}
                            </dd>
                          </div>
                        </dl>
                      </article>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
