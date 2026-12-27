import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OwnershipSeal } from "@/components/ui/OwnershipSeal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DineNexFaq } from "@/components/products/DineNexFaq";
import { DineNexFeatures } from "@/components/products/DineNexFeatures";
import { DineNexMark } from "@/components/products/DineNexMark";
import { DineNexPreview } from "@/components/products/DineNexPreview";
import {
  audiences,
  benefits,
  dinenex,
  featureCategories,
  overview,
  problems,
  security,
  workflow,
} from "@/lib/dinenex";
import { products, services } from "@/lib/content";
import { site } from "@/lib/site";

const pageTitle = "DineNex — Restaurant Management Platform";
const pageDescription =
  "DineNex runs the counter, kitchen, store room and books on one platform — built for restaurants, cafés, cloud kitchens, franchises and multi-branch chains.";

const url = `${site.url}/products/dinenex`;
const contactHref = `/contact?product=${encodeURIComponent(dinenex.name)}`;

export const metadata: Metadata = {
  title: { absolute: `${pageTitle} | ${site.name}` },
  description: pageDescription,
  alternates: { canonical: "/products/dinenex" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: pageTitle,
    description: pageDescription,
    url,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

/** Services a restaurant group enquiring about DineNex most often also needs. */
const relatedServiceSlugs = ["erp-business-systems", "custom-software", "ai-automation"];

export default function DineNexPage() {
  const product = products.find((item) => item.slug === "dinenex");
  const relatedServices = services.filter((service) => relatedServiceSlugs.includes(service.slug));
  const aiCategory = featureCategories.find((category) => category.id === "ai");

  /* SoftwareApplication and BreadcrumbList only.
     No FAQPage markup: Google retired FAQ rich results in 2026, and the rest
     of this site dropped it for that reason — see app/services/[slug]/page.tsx.
     No AggregateRating or Offer either, because DineNex has neither published
     pricing nor a single real review yet, and inventing one would be fraud. */
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: dinenex.name,
      alternateName: "DineNex Restaurant Management Platform",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Restaurant Management Software",
      description: pageDescription,
      url,
      operatingSystem: "Web",
      // The same Organization node the root layout declares, referenced by
      // @id so every product credits one company rather than lookalikes.
      author: { "@id": `${site.url}/#organization` },
      publisher: { "@id": `${site.url}/#organization` },
      creator: { "@id": `${site.url}/#organization` },
      copyrightHolder: { "@id": `${site.url}/#organization` },
      copyrightYear: new Date().getFullYear(),
      featureList: featureCategories.map((category) => category.label),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Products", item: `${site.url}/products` },
        { "@type": "ListItem", position: 3, name: dinenex.name, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />

      <PageHero
        eyebrow={dinenex.category}
        title="One platform from the till"
        highlight="to the trial balance."
        description={dinenex.intro}
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink
              href={contactHref}
              size="lg"
              icon={<ArrowRight className="h-[18px] w-[18px]" />}
            >
              Book a free demo
            </ButtonLink>
            <ButtonLink href="#features" size="lg" variant="secondary">
              Explore features
            </ButtonLink>
            {product ? <StatusBadge status={product.status} /> : null}
          </div>

          <div className="flex items-center gap-3 text-mist-300">
            <DineNexMark className="h-9 w-9 text-hnx-blue" />
            <span className="flex flex-col">
              <strong className="font-display text-[1.0625rem] font-bold text-mist-100">
                {dinenex.name}
              </strong>
              <span className="text-[0.8125rem]">{dinenex.tagline}</span>
            </span>
          </div>
        </div>
      </PageHero>

      <nav aria-label="Breadcrumb" className="shell relative pb-2">
        <ol className="flex flex-wrap items-center gap-2 text-[0.75rem] text-mist-400">
          <li>
            <Link href="/" className="transition-colors hover:text-mist-200">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/products" className="transition-colors hover:text-mist-200">
              Products
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="text-mist-200">{dinenex.name}</li>
        </ol>
      </nav>

      <section className="relative py-12 sm:py-16">
        <div className="shell">
          <Reveal>
            <DineNexPreview className="mx-auto max-w-4xl" />
          </Reveal>
        </div>
      </section>

      {/* ---------------- What is DineNex ---------------- */}
      <section className="relative overflow-hidden border-y border-slate-900/[0.06] py-20 sm:py-24">
        <div className="shell flex flex-col gap-10 lg:flex-row lg:gap-16">
          <div className="lg:w-1/3">
            <SectionHeading align="left" eyebrow="Overview" title="What is" highlight="DineNex?" />
          </div>
          <div className="flex flex-col gap-5 lg:w-2/3">
            {overview.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={index * 0.06}>
                <p className="text-[1.0625rem] leading-relaxed text-mist-200">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Problems ---------------- */}
      <section className="relative py-20 sm:py-24">
        <div className="shell flex flex-col gap-12">
          <SectionHeading
            eyebrow="The problem"
            title="What it exists"
            highlight="to fix"
            description="A restaurant owner already knows the pain. What they are reading for is whether the software was built by someone who understands it."
          />
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {problems.map((entry) => {
              const Icon = entry.icon;

              return (
                <StaggerItem key={entry.problem}>
                  <article className="glass flex h-full flex-col rounded-2xl p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-slate-900/10 bg-white/70">
                      <Icon className="h-5 w-5 text-hnx-cyan" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-mist-100">
                      {entry.problem}
                    </h3>
                    <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-mist-400">
                      {entry.consequence}
                    </p>
                    <p className="mt-4 border-t border-slate-900/[0.07] pt-4 text-[0.8125rem] leading-relaxed text-mist-300">
                      {entry.answer}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ---------------- How it works ---------------- */}
      <section className="relative overflow-hidden border-y border-slate-900/[0.06] py-20 sm:py-24">
        <div className="shell flex flex-col gap-12">
          <SectionHeading
            eyebrow="How it works"
            title="Simple to start."
            highlight="Powerful to operate."
            description="The real setup path, in the order DineNex walks you through it."
          />
          <ol className="mx-auto grid w-full max-w-5xl gap-5 md:grid-cols-2">
            {workflow.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.05}>
                  <div className="glass edge-glow flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <span className="font-display text-[2rem] font-bold leading-none text-gradient">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-mist-100">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[0.875rem] leading-relaxed text-mist-300">
                      {step.description}
                    </p>
                    <p className="mt-4 flex items-start gap-2 border-t border-slate-900/[0.07] pt-4 text-[0.8125rem] leading-relaxed text-mist-200">
                      <Check
                        className="mt-[3px] h-3.5 w-3.5 shrink-0 text-hnx-cyan"
                        strokeWidth={2.4}
                      />
                      {step.outcome}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------- Feature directory ---------------- */}
      <section id="features" className="relative scroll-mt-24 py-20 sm:py-24">
        <div className="shell flex flex-col gap-12">
          <SectionHeading
            eyebrow="Feature directory"
            title="Everything your business needs."
            highlight="In one platform."
            description="Each capability says what it does, how it works, why it matters and what it looks like in practice — and whether it is running today or still being built."
          />
          <DineNexFeatures />
        </div>
      </section>

      {/* ---------------- AI ---------------- */}
      {aiCategory ? (
        <section className="relative overflow-hidden border-y border-slate-900/[0.06] py-20 sm:py-24">
          <div className="shell flex flex-col gap-12">
            <SectionHeading
              eyebrow="AI and automation"
              title="AI that reads your own numbers,"
              highlight="and shows its working."
              description="Every AI capability below is still being built. These are the rules they are being built to — written down now so they can be held to them later."
            />
            <Stagger className="mx-auto grid w-full max-w-5xl gap-5 md:grid-cols-2">
              {[
                {
                  title: "Answers from your data, not a benchmark",
                  body: "Every answer is computed against your own orders, costs and stock. An industry average is not a substitute for your Tuesday.",
                },
                {
                  title: "It shows the figures",
                  body: "Each answer carries the numbers and the period behind it, so you can check it rather than trust it.",
                },
                {
                  title: "Read-only by design",
                  body: "The assistant can read and explain. It cannot place an order, adjust stock or move money — anything actionable is drafted for a person to approve.",
                },
                {
                  title: "Your data stays in your tenant",
                  body: "AI features read your data to answer your questions. It is not used as training material and is never mixed with another organization's.",
                },
              ].map((rule) => (
                <StaggerItem key={rule.title}>
                  <article className="glass flex h-full flex-col rounded-2xl p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-hnx-violet/20 bg-hnx-violet/[0.07]">
                      <Sparkles className="h-5 w-5 text-hnx-violet" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-mist-100">
                      {rule.title}
                    </h3>
                    <p className="mt-2.5 text-[0.875rem] leading-relaxed text-mist-300">
                      {rule.body}
                    </p>
                  </article>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal>
              <p className="text-center text-[0.875rem] text-mist-400">
                <Link
                  href="#ai"
                  className="font-medium text-hnx-blue transition-colors hover:text-hnx-cyan"
                >
                  See the three AI capabilities and the phase each is due in
                </Link>
              </p>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* ---------------- Audiences ---------------- */}
      <section className="relative py-20 sm:py-24">
        <div className="shell flex flex-col gap-12">
          <SectionHeading
            eyebrow="Who it is for"
            title="Fourteen formats,"
            highlight="one platform."
            description="DineNex is built around the differences between these, not around a generic restaurant that does not exist."
          />
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {audiences.map((audience) => {
              const Icon = audience.icon;

              return (
                <StaggerItem key={audience.label}>
                  <article className="glass flex h-full items-start gap-3.5 rounded-2xl p-5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-900/10 bg-white/70">
                      <Icon className="h-4 w-4 text-hnx-blue" strokeWidth={1.9} />
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <strong className="font-display text-[0.9375rem] font-bold text-mist-100">
                        {audience.label}
                      </strong>
                      <span className="mt-1 text-[0.8125rem] leading-relaxed text-mist-300">
                        {audience.description}
                      </span>
                    </span>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ---------------- Why DineNex ---------------- */}
      <section className="relative overflow-hidden border-y border-slate-900/[0.06] py-20 sm:py-24">
        <div className="shell flex flex-col gap-12">
          <SectionHeading eyebrow="Why DineNex" title="What makes it" highlight="different" />
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <StaggerItem key={benefit.title}>
                  <article className="glass edge-glow flex h-full flex-col rounded-2xl p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-hnx-blue/15 bg-hnx-blue/[0.07]">
                      <Icon className="h-5 w-5 text-hnx-blue" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-mist-100">
                      {benefit.title}
                    </h3>
                    <p className="mt-2.5 text-[0.875rem] leading-relaxed text-mist-300">
                      {benefit.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ---------------- Security ---------------- */}
      <section className="relative py-20 sm:py-24">
        <div className="shell flex flex-col gap-12">
          <SectionHeading
            eyebrow="Security and privacy"
            title="Structural guarantees,"
            highlight="not a trust badge."
            description="Everything here is a property of how the system is built. No uptime percentage appears, because publishing one without a measured SLA would be a guess."
          />
          <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {security.map((point) => {
              const Icon = point.icon;

              return (
                <StaggerItem key={point.title}>
                  <article className="glass flex h-full flex-col rounded-2xl p-6">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-200/70 bg-emerald-50">
                      <Icon className="h-5 w-5 text-emerald-700" strokeWidth={1.8} />
                    </span>
                    <h3 className="mt-4 font-display text-base font-bold text-mist-100">
                      {point.title}
                    </h3>
                    <p className="mt-2.5 text-[0.8125rem] leading-relaxed text-mist-300">
                      {point.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="relative overflow-hidden border-y border-slate-900/[0.06] py-20 sm:py-24">
        <div className="shell flex flex-col gap-12">
          <SectionHeading eyebrow="Questions" title="Common questions" highlight="answered" />
          <DineNexFaq />
        </div>
      </section>

      {/* ---------------- Related services ---------------- */}
      {relatedServices.length > 0 ? (
        <section className="relative py-20 sm:py-24">
          <div className="shell flex flex-col gap-10">
            <SectionHeading
              eyebrow="Related services"
              title="The work"
              highlight="behind a platform like this"
              description="DineNex is our own product. These are the same capabilities applied to a system built for you."
            />
            <Stagger className="grid gap-5 md:grid-cols-3">
              {relatedServices.map((service) => (
                <StaggerItem key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="glass edge-glow group flex h-full flex-col gap-2.5 rounded-2xl p-6"
                  >
                    <h3 className="font-display text-base font-bold text-mist-100">
                      {service.title}
                    </h3>
                    <p className="text-[0.8125rem] leading-relaxed text-mist-300">
                      {service.description}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[0.8125rem] font-medium text-hnx-cyan">
                      Explore {service.title}
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      ) : null}

      <OwnershipSeal product={dinenex.name} />

      {/* ---------------- Final CTA ---------------- */}
      <section className="relative pb-16">
        <div className="shell">
          <Reveal>
            <div className="glass edge-glow mx-auto flex max-w-4xl flex-col items-center gap-6 rounded-3xl p-10 text-center sm:p-14">
              <h2 className="font-display text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold leading-[1.12] text-mist-100">
                Ready to change how you run{" "}
                <span className="text-gradient-accent">your restaurant?</span>
              </h2>
              <p className="max-w-2xl text-[0.9375rem] leading-relaxed text-mist-300">
                Tell us the format you run and how many outlets. We will walk you through what is
                live in DineNex today, what is still being built, and which of it would actually
                change your week.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <ButtonLink
                  href={contactHref}
                  size="lg"
                  icon={<ArrowRight className="h-[18px] w-[18px]" />}
                >
                  Book a free demo
                </ButtonLink>
                <ButtonLink href="/contact" size="lg" variant="secondary">
                  Contact our team
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
