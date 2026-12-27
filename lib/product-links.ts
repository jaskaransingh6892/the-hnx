/**
 * Where a product card's detail link points.
 *
 * A product is documented either by a case study (`caseStudies[slug]`, served
 * by /products/[slug]) or by a page of its own — DineNex has no customer story
 * to tell yet, so it carries an explicit `detailHref` instead. Every surface
 * that links to a product goes through here, so a product documented one way
 * is never silently dropped from a list built for the other.
 */
import { caseStudies } from "./case-studies";
import type { Product } from "./content";

export function productDetailHref(product: Product): string | null {
  return product.detailHref ?? (caseStudies[product.slug] ? `/products/${product.slug}` : null);
}

/** `fallback` carries each surface's own wording for a case study. */
export function productDetailLabel(product: Product, fallback = "Read the case study"): string {
  return product.detailLabel ?? fallback;
}
