import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { Aurora, GridField } from "@/components/visuals/Aurora";
import { LineReveal } from "@/components/motion/LineReveal";
import Link from "next/link";
import { nav } from "@/lib/site";

// Without this the 404 inherits the root canonical and points at the homepage,
// which invites Google to index an error page as if it were "/". Nothing here
// should be indexed, and nothing should claim to be another URL.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden py-32">
      <Aurora intensity="soft" />
      <GridField />
      <div className="shell relative flex flex-col items-center gap-6 text-center">
        <LogoMark className="h-14 w-14" animated />
        <p className="font-mono text-[0.75rem] tracking-[0.24em] text-mist-400 uppercase">
          Error 404
        </p>
        <LineReveal
          as="h1"
          trigger="mount"
          delay={0.08}
          className="font-display text-[clamp(2.2rem,6vw,3.6rem)] font-bold leading-tight"
        >
          This route was never <span className="text-gradient-accent">built.</span>
        </LineReveal>
        <p className="max-w-md text-[0.9375rem] leading-relaxed text-mist-300">
          The page you are looking for does not exist, or it moved somewhere more sensible.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg" icon={<ArrowRight className="h-[18px] w-[18px]" />}>
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" size="lg" variant="secondary">
            Talk to us
          </ButtonLink>
        </div>

        {/* The Navbar is present here too, but a dead end still needs its own
            way out: crawlers that reach a 404 follow these links, and a reader
            who mistyped a URL gets the real destinations without hunting. */}
        <nav aria-label="Popular pages" className="mt-6 w-full border-t border-slate-900/[0.06] pt-7">
          <p className="font-mono text-[0.75rem] tracking-[0.24em] text-mist-400 uppercase">
            Try one of these
          </p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex rounded-full border border-slate-900/10 px-4 py-2 text-[0.8125rem] text-mist-300 transition-colors duration-300 hover:border-hnx-blue/30 hover:text-mist-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/guides"
                className="inline-flex rounded-full border border-slate-900/10 px-4 py-2 text-[0.8125rem] text-mist-300 transition-colors duration-300 hover:border-hnx-blue/30 hover:text-mist-100"
              >
                Guides
              </Link>
            </li>
            <li>
              <Link
                href="/blog"
                className="inline-flex rounded-full border border-slate-900/10 px-4 py-2 text-[0.8125rem] text-mist-300 transition-colors duration-300 hover:border-hnx-blue/30 hover:text-mist-100"
              >
                Journal
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
}
