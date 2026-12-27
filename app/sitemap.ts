import type { MetadataRoute } from "next";
import { products, services } from "@/lib/content";
import { caseStudies } from "@/lib/case-studies";
import { guides } from "@/lib/guides";
import { blogPosts } from "@/lib/blog";
import { nav, site } from "@/lib/site";

const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/**
 * Record substantial content changes, rather than restamping every URL on
 * every deploy. Search engines can use an accurate lastmod when recrawling.
 */
const LAST_CONTENT_UPDATE = new Date("2026-09-07");
const RECENT_CONTENT_UPDATE = new Date("2026-11-04");
const updatedPages = new Set(["/", "/services", "/products", "/contact"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = nav.map((item) => ({
    url: url(item.href),
    lastModified: updatedPages.has(item.href) ? RECENT_CONTENT_UPDATE : LAST_CONTENT_UPDATE,
  }));

  // List each indexable service page alongside the core pages.
  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: url(`/services/${service.slug}`),
    lastModified: RECENT_CONTENT_UPDATE,
  }));

  /* A product is listed when it has somewhere to point: a written case study
     under /products/<slug>, or its own product page named by `detailHref`.
     DineNex is the second kind — a product documented in its own right rather
     than through a customer story it does not have yet. */
  const productPages: MetadataRoute.Sitemap = products
    .filter((product) => product.detailHref || caseStudies[product.slug])
    .map((product) => ({
      url: url(product.detailHref ?? `/products/${product.slug}`),
      lastModified: RECENT_CONTENT_UPDATE,
    }));

  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: url(`/guides/${guide.slug}`),
    lastModified: RECENT_CONTENT_UPDATE,
  }));

  const guideIndex: MetadataRoute.Sitemap = [
    {
      url: url("/guides"),
      lastModified: RECENT_CONTENT_UPDATE,
    },
  ];

  // The team page is the target of every author byline on the site, so it
  // needs to be crawlable in its own right for those links to carry weight.
  const teamPage: MetadataRoute.Sitemap = [
    {
      url: url("/about/team"),
      lastModified: RECENT_CONTENT_UPDATE,
    },
  ];

  /* The journal and its posts were the one indexable branch missing here, so
     they were left to be found by internal links alone. Each post carries its
     own publish date, which is a truer lastmod than the shared stamps above;
     the index is stamped with the newest post, since adding one is what
     changes that listing. */
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.publishedAt),
  }));

  const newestPost = blogPosts
    .map((post) => new Date(post.publishedAt).getTime())
    .reduce((latest, time) => Math.max(latest, time), 0);

  const blogIndex: MetadataRoute.Sitemap = [
    {
      url: url("/blog"),
      lastModified: newestPost ? new Date(newestPost) : RECENT_CONTENT_UPDATE,
    },
  ];

  return [
    ...pages,
    ...teamPage,
    ...servicePages,
    ...productPages,
    ...guideIndex,
    ...guidePages,
    ...blogIndex,
    ...blogPages,
  ];
}
