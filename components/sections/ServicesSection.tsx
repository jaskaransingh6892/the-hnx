import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceExplorer } from "@/components/sections/ServiceExplorer";
import { GridField } from "@/components/visuals/Aurora";
import { services } from "@/lib/content";

export function ServicesSection() {
  return (
    <section
      id="services"
      data-chapter="Services"
      className="relative overflow-hidden bg-[#f4f7ff] py-20 sm:py-24"
    >
      <GridField className="opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-hnx-violet/10 blur-[120px]"
      />

      <div className="shell relative flex flex-col gap-12">
        <SectionHeading
          eyebrow={`What we do · ${services.length} services`}
          title="Websites, ERP &"
          highlight="Cybersecurity"
          description="Build a website, bring operations into one ERP, or assess web and API security. Open the service closest to the problem you need solved."
        />

        <Reveal>
          <ServiceExplorer />
        </Reveal>

        <Reveal className="flex justify-center" delay={0.1}>
          <ButtonLink
            href="/services"
            variant="secondary"
            size="lg"
            icon={<ArrowRight className="h-[18px] w-[18px]" />}
          >
            See every service
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
