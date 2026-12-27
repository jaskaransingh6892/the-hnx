import { cn } from "@/lib/utils";
import type { DineNexStatus } from "@/lib/dinenex";

/**
 * Says whether a capability is running today or still being built.
 *
 * DineNex is shipping in phases, and the phase number is shown rather than
 * hidden behind "coming soon" — a reader deciding whether to adopt the
 * platform is entitled to know which one, and the numbers here are the same
 * ones the product team actually works to.
 */
export function DineNexStatusPill({
  status,
  phase,
  className,
}: {
  status: DineNexStatus;
  phase?: number;
  className?: string;
}) {
  const available = status === "available";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6875rem] font-medium whitespace-nowrap",
        available
          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
          : "border-sky-200 bg-sky-50 text-sky-800",
        className,
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 shrink-0 rounded-full",
          available
            ? "bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.6)]"
            : "bg-sky-400 shadow-[0_0_10px_2px_rgba(56,189,248,0.5)]",
        )}
      />
      {available ? "Available now" : phase ? `Rolling out — phase ${phase}` : "Rolling out"}
    </span>
  );
}
