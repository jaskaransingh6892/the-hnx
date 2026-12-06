export type ClassValue = string | false | null | undefined;

/** Tiny classname joiner — keeps the bundle free of an extra dependency. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}

/**
 * Column classes for a product grid, chosen so the last row is never left
 * with a single stranded card.
 *
 * Below three items a three-column track leaves an empty cell, so the grid
 * narrows and centres instead. At exactly four it stays two-up until there is
 * room for all four side by side — a three-column track would strand the
 * fourth on its own row.
 */
export function productGridColumns(count: number) {
  if (count < 3) return "mx-auto w-full max-w-4xl md:grid-cols-2";
  if (count === 4) return "md:grid-cols-2 xl:grid-cols-4";
  return "md:grid-cols-2 lg:grid-cols-3";
}
