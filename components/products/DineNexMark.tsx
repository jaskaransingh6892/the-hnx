import { cn } from "@/lib/utils";

/**
 * The DineNex mark, ported from the product's own inline SVG
 * (`src/components/brand/logo.tsx` in the DineNex repository): a plate, a
 * fork, and a rising chevron for the growth the AI is there to support.
 *
 * Kept as inline SVG for the same reason it is one there — it inherits
 * `currentColor`, so the same mark works on this light page, on the product's
 * dark POS chrome and on a printed receipt without three separate assets.
 */
export function DineNexMark({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="DineNex logo"
      className={cn("h-8 w-8", className)}
      {...props}
    >
      <circle cx="16" cy="16" r="14" fill="currentColor" opacity="0.16" />
      <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      {/* Fork */}
      <path
        d="M11 9v6.2a2.4 2.4 0 0 0 2.4 2.4h.2V23"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M11 9v4.4M14.6 9v4.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* Rising chevron */}
      <path
        d="m18.5 20.5 3-4 3 4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M21.5 16.5V23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
