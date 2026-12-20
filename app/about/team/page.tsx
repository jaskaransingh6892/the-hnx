import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { authors, personSchema } from "@/lib/authors";
import { site } from "@/lib/site";

const pageTitle = "About the Team";
const pageDescription =
  "The engineers, designers, and security practitioners behind The HNX — what each person works on and the articles they write.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/about/team" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: pageTitle,
    description: pageDescription,
    url: `${site.url}/about/team`,
    locale: "en_US",
    images: [{ url: `${site.url}/opengraph-image`, width: 1200, height: 630, alt: "The HNX" }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [`${site.url}/opengraph-image`],
  },
};

/**
 * Every byline on the site resolves to a Person node declared here, so this
 * page is the one place that describes the people. The nodes carry stable
 * @ids, letting articles reference an author instead of re-describing them.
 */
const schema = [
  {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: `${site.url}/about/team`,
    name: `${pageTitle} — ${site.name}`,
    description: pageDescription,
    inLanguage: "en",
    isPartOf: { "@id": `${site.url}/#website` },
    about: { "@id": `${site.url}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: authors.map((author, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: author.name,
        url: `${site.url}/about/team#${author.slug}`,
      })),
    },
  },
  ...authors.map((author) => ({
    "@context": "https://schema.org",
    ...personSchema(author),
  })),
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "About Us", item: `${site.url}/about` },
      { "@type": "ListItem", position: 3, name: pageTitle, item: `${site.url}/about/team` },
    ],
  },
];

export default function TeamPage() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />

      <PageHero
        eyebrow="About the team"
        title="The people who"
        highlight="do the work."
        description="Every article and every project on this site is built by one of these people. Their bylines link back here, so you can see who stands behind the advice."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" size="lg" icon={<ArrowRight className="h-[18px] w-[18px]" />}>
            Talk to the team
          </ButtonLink>
          <ButtonLink href="/blog" size="lg" variant="secondary">
            Read their writing
          </ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="team-bios" className="relative py-20 sm:py-24">
        <div className="shell flex flex-col gap-12">
          <h2 id="team-bios" className="sr-only">
            Team bios
          </h2>

          <Stagger className="flex flex-col gap-6">
            {authors.map((author, index) => {
              const Icon = author.icon;

              return (
                <StaggerItem key={author.slug}>
                  <Reveal delay={index * 0.05}>
                    {/* The id is the byline anchor target: /about/team#<slug>. */}
                    <article
                      id={author.slug}
                      className="glass edge-glow scroll-mt-28 rounded-2xl p-6 sm:p-8"
                    >
                      <div className="flex items-start gap-4">
                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-slate-900/10 bg-slate-900/20">
                          <Icon className="h-5 w-5 text-mist-400" strokeWidth={1.8} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-xl font-bold text-mist-100">
                            {author.name}
                          </h3>
                          <p className="text-[0.8125rem] text-mist-400">
                            {author.role}
                            {typeof author.experienceYears === "number"
                              ? ` · ${author.experienceYears}+ years of experience`
                              : ""}
                          </p>
                        </div>
                      </div>

                      <p className="mt-5 max-w-3xl text-[0.9375rem] leading-relaxed text-mist-300">
                        {author.bio}
                      </p>

                      {author.credentials.length > 0 && (
                        <div className="mt-5">
                          <h4 className="text-[0.75rem] font-semibold text-mist-400">
                            Certifications
                          </h4>
                          <ul className="mt-2 flex flex-wrap gap-2">
                            {author.credentials.map((credential) => (
                              <li
                                key={credential}
                                className="rounded-full border border-slate-900/10 px-3 py-1 text-[0.75rem] text-mist-300"
                              >
                                {credential}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {author.focus.length > 0 && (
                        <div className="mt-5">
                          <h4 className="text-[0.75rem] font-semibold text-mist-400">Works on</h4>
                          <ul className="mt-2 flex flex-wrap gap-2">
                            {author.focus.map((item) => (
                              <li
                                key={item}
                                className="rounded-full border border-hnx-blue/15 bg-hnx-blue/[0.07] px-3 py-1 text-[0.75rem] text-hnx-blue"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {author.profiles.length > 0 && (
                        <div className="mt-5 flex flex-wrap items-center gap-4">
                          {author.profiles.map((profile) => (
                            <a
                              key={profile.href}
                              href={profile.href}
                              target="_blank"
                              rel="noopener noreferrer me"
                              className="text-[0.8125rem] text-mist-300 underline-offset-4 transition-colors duration-300 hover:text-hnx-cyan hover:underline"
                            >
                              {profile.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </article>
                  </Reveal>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <CTASection />
    </>
  );
}
