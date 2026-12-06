import {
  siNextdotjs,
  siReact,
  siDotnet,
  siNodedotjs,
  siPython,
  siPostgresql,
  siDocker,
  type SimpleIcon,
} from "simple-icons";
import type { Tech } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Official vendor marks come from `simple-icons`, which deliberately does not
 * ship the trademark-restricted ones (AWS, Azure, SQL Server, OpenAI). Rather
 * than draw an approximation of a mark we are not licensed to redraw, those
 * fall back to the technology's own Lucide glyph tinted to its brand colour.
 */
const brands: Record<string, { icon?: SimpleIcon; color: string }> = {
  "Next.js": { icon: siNextdotjs, color: "#111827" },
  React: { icon: siReact, color: "#087ea4" },
  ".NET": { icon: siDotnet, color: "#512bd4" },
  "Node.js": { icon: siNodedotjs, color: "#41873f" },
  Python: { icon: siPython, color: "#3776ab" },
  PostgreSQL: { icon: siPostgresql, color: "#4169e1" },
  "SQL Server": { color: "#cc2927" },
  Azure: { color: "#0078d4" },
  AWS: { color: "#a76500" },
  Docker: { icon: siDocker, color: "#2496ed" },
  OpenAI: { color: "#087f68" },
  "AI APIs": { color: "#7843d8" },
};

export function techColor(name: string): string {
  return brands[name]?.color ?? "#3e63e9";
}

/** The mark alone, sized by the caller. Never announced — the node, row or
    card that wraps it carries the accessible name. */
export function TechGlyph({ tech, className }: { tech: Tech; className?: string }) {
  const brand = brands[tech.name] ?? { color: "#3e63e9" };
  const Fallback = tech.icon;

  return brand.icon ? (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5 fill-current", className)}
      style={{ color: brand.color }}
      aria-hidden="true"
      focusable="false"
    >
      <path d={brand.icon.path} />
    </svg>
  ) : (
    <Fallback
      className={cn("h-5 w-5", className)}
      style={{ color: brand.color }}
      strokeWidth={1.9}
      aria-hidden="true"
    />
  );
}
