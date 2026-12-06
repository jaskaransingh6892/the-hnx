import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { guides } from "@/lib/guides";

export function GuidesSection() {
  return (
    <section data-chapter="Guides" className="relative border-y border-slate-900/[0.06] bg-white py-20 sm:py-24">
      <div className="shell flex flex-col gap-12">
        <SectionHeading
          eyebrow="Practical guides"
          title="Know what to ask"
          highlight="before you buy"
          description="Use these checklists to plan a website redesign, retail ERP, or security assessment with a clearer scope."
        />
        <Stagger className="grid gap-5 md:grid-cols-3">
          {guides.map((guide) => (
            <StaggerItem key={guide.slug} className="h-full">
              <article className="glass edge-glow group flex h-full flex-col rounded-2xl p-6 transition-transform duration-500 hover:-translate-y-1 sm:p-7">
                <p className="eyebrow text-hnx-blue">{guide.category}</p>
                <h3 className="mt-4 font-display text-lg font-bold text-mist-100">{guide.title}</h3>
                <p className="mt-3 text-[0.875rem] leading-relaxed text-mist-300">{guide.description}</p>
                <Link
                  href={`/guides/${guide.slug}`}
                  data-cursor="Read"
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.875rem] font-semibold text-hnx-blue transition-colors hover:text-hnx-cyan"
                >
                  Read the guide
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.8}
                  />
                </Link>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="flex justify-center" delay={0.08}>
          <Link
            href="/guides"
            className="group inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-hnx-blue transition-colors hover:text-hnx-cyan"
          >
            Browse all guides
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.8}
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
