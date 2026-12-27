import { cn } from "@/lib/utils";
import { DineNexMark } from "./DineNexMark";

/**
 * An illustration of the DineNex application shell.
 *
 * Deliberately *not* presented as a screenshot. DineNex has not launched, and
 * mocking up screens it does not have — then captioning them as the product —
 * is the kind of thing a customer discovers on day one and never forgets.
 *
 * What it does show is accurate and worth showing: the real module list, and
 * the way the product actually renders a module that is not built yet —
 * disabled, labelled with the phase it is due in. That honesty is a feature of
 * DineNex, so the illustration demonstrates it rather than hiding it.
 */

const modules: { label: string; phase?: number }[] = [
  { label: "Dashboard" },
  { label: "Branches" },
  { label: "Menu & recipes" },
  { label: "Orders" },
  { label: "Point of sale" },
  { label: "Shifts & cash" },
  { label: "Staff & roles" },
  { label: "Kitchen display", phase: 6 },
  { label: "Inventory", phase: 7 },
  { label: "Accounting", phase: 8 },
];

export function DineNexPreview({ className }: { className?: string }) {
  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div className="glass overflow-hidden rounded-2xl border border-slate-900/[0.08] shadow-[0_30px_80px_-40px_rgba(21,46,100,0.45)]">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-slate-900/[0.07] bg-white/60 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="ml-3 truncate rounded-md bg-slate-900/[0.04] px-2.5 py-1 text-[0.6875rem] text-mist-400">
            app.dinenex — organization console
          </span>
        </div>

        <div className="flex">
          {/* Module rail */}
          <div className="hidden w-48 shrink-0 flex-col gap-0.5 border-r border-slate-900/[0.07] bg-white/40 p-3 sm:flex">
            <div className="mb-3 flex items-center gap-2 px-2">
              <DineNexMark className="h-6 w-6 text-hnx-blue" />
              <span className="font-display text-[0.9375rem] font-bold text-mist-100">DineNex</span>
            </div>

            {modules.map((item) => (
              <div
                key={item.label}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-[0.75rem]",
                  item.phase
                    ? "text-mist-400/70"
                    : "text-mist-200 hover:bg-slate-900/[0.03]",
                  item.label === "Dashboard" && "bg-hnx-blue/[0.08] font-semibold text-hnx-blue",
                )}
              >
                <span className="truncate">{item.label}</span>
                {item.phase ? (
                  <span className="shrink-0 rounded border border-slate-900/10 px-1 py-px text-[0.5625rem] tracking-wide text-mist-400">
                    P{item.phase}
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          {/* Content area */}
          <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="h-2.5 w-32 rounded-full bg-slate-900/10" />
              <div className="h-6 w-24 rounded-full bg-hnx-blue/15" />
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {["Branches", "Menu items", "Active staff"].map((label) => (
                <div
                  key={label}
                  className="rounded-lg border border-slate-900/[0.07] bg-white/60 p-2.5"
                >
                  <p className="truncate text-[0.625rem] text-mist-400">{label}</p>
                  <div className="mt-2 h-3 w-10 rounded bg-slate-900/15" />
                </div>
              ))}
            </div>

            {/* A chart silhouette: shape only, with no figures invented. */}
            <div className="rounded-lg border border-slate-900/[0.07] bg-white/60 p-3">
              <div className="h-2 w-20 rounded-full bg-slate-900/10" />
              <div className="mt-3 flex h-20 items-end gap-1.5" aria-hidden>
                {[38, 54, 30, 66, 48, 72, 58, 80, 44, 62, 36, 70].map((height, index) => (
                  <span
                    key={index}
                    style={{ height: `${height}%` }}
                    className="flex-1 rounded-sm bg-gradient-to-t from-hnx-blue/25 to-hnx-cyan/45"
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              {[0, 1, 2].map((row) => (
                <div
                  key={row}
                  className="flex items-center gap-2.5 rounded-md border border-slate-900/[0.06] bg-white/50 px-2.5 py-2"
                >
                  <span className="h-5 w-5 shrink-0 rounded bg-slate-900/[0.07]" />
                  <span className="h-2 flex-1 rounded-full bg-slate-900/[0.08]" />
                  <span className="h-2 w-10 shrink-0 rounded-full bg-slate-900/[0.06]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <figcaption className="text-center text-[0.75rem] leading-relaxed text-mist-400">
        An illustration of the DineNex console — not a screenshot. It shows the real module list,
        and the way DineNex marks a module that is still being built with the phase it is due in.
      </figcaption>
    </figure>
  );
}
