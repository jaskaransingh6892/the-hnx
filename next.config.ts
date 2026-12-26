import type { NextConfig } from "next";

/**
 * Canonical host for the public site. Derived from the same env var `lib/site.ts`
 * reads so the redirect below and the `<link rel="canonical">` tags can never
 * disagree about which hostname is the real one.
 */
const canonicalHost = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://thehnx.com",
).host;
const wwwHost = canonicalHost.startsWith("www.")
  ? canonicalHost.slice(4)
  : `www.${canonicalHost}`;

/**
 * URL mapping for slug changes.
 *
 * Audit result (Dec 2026): every route on this site is already a short,
 * hyphenated, keyword-descriptive slug — /services/web-development,
 * /products/nabz, /blog/vapt-checklist-before-you-launch. There are no
 * numeric ids, no `?page-id=` parameters, and no dynamic query routing, so
 * there is nothing to rewrite and nothing to redirect from today.
 *
 * This map is where a rename goes when one is needed. Moving a URL discards
 * the ranking it has accumulated unless a 301/308 carries it across, so add
 * the old -> new pair here in the same commit that changes the slug, and
 * never delete an entry: the redirect has to outlive the external links and
 * the search index that still point at the old address.
 */
const legacyUrlMap: { from: string; to: string }[] = [
  // { from: "/services/old-slug", to: "/services/new-slug" },
  // ConcreteIQ was withdrawn from the product catalogue in Dec 2026. Its case
  // study URL was published, so it is folded into the products index rather
  // than left to 404.
  { from: "/products/concreteiq", to: "/products" },
];

const nextConfig: NextConfig = {
  images: {
    /**
     * Next-gen formats for every image that goes through `next/image`.
     * Order matters: AVIF is offered first to browsers whose `Accept` header
     * supports it, and WebP is the fallback for the rest. Browsers that
     * support neither still get the original JPEG/PNG, so nothing regresses.
     */
    formats: ["image/avif", "image/webp"],
  },

  async redirects() {
    return [
      ...legacyUrlMap.map((entry) => ({
        source: entry.from,
        destination: entry.to,
        permanent: true,
      })),
      /**
       * Fold the `www` variant into the canonical host with a 308 so the two
       * hostnames never compete as separate URLs in search. Paired with the
       * per-page `rel="canonical"` tags, this leaves exactly one indexable
       * address for every document.
       */
      {
        source: "/:path*",
        has: [{ type: "host", value: wwwHost }],
        destination: `https://${canonicalHost}/:path*`,
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        /**
         * HSTS is what actually collapses the http:// variant into https://:
         * after the first response the browser rewrites the scheme itself, so
         * the insecure URL never reaches the network to be crawled or linked.
         */
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
