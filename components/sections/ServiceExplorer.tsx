"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * The nine services as a rail plus a detail panel.
 *
 * Hovering or tabbing a rail row previews that service; activating the row
 * goes to its page, so the preview never becomes a dead end. The rail rows
 * are plain links rather than tabs on purpose: a reader working through the
 * list with a screen reader gets the nine destinations in order, and the
 * panel is the visual bonus rather than the only way through.
 *
 * Below the panel breakpoint the rail carries the tagline and the panel is
 * dropped — on a phone, tapping through to the service page beats a preview
 * pane nobody can see.
 */

/** Pre-selects the closest project type on the contact brief. */
const briefType: Record<string, string> = {
  "web-development": "Website",
  "custom-software": "Custom Software",
  "erp-business-systems": "ERP / CRM",
  cybersecurity: "Cybersecurity / VAPT",
  "mobile-applications": "Mobile App",
  "desktop-applications": "Desktop Software",
  "ai-automation": "AI Solution",
  "cloud-api": "Cloud / API",
  "ui-ux-design": "UI / UX Design",
};

export function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const service = services[active];
  const Icon = service.icon;
  const type = briefType[service.slug];

  return (
    <div className="svc">
      <nav className="svc__rail" aria-label="What we do">
        {/* One marker slides between rows rather than nine that fade. */}
        <span
          className="svc__marker"
          style={{ ["--svc-index" as string]: active }}
          aria-hidden
        />
        {services.map((item, index) => {
          const RowIcon = item.icon;
          return (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="svc__row"
              data-active={index === active}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              aria-label={`${item.title} — ${item.tagline}`}
            >
              <span className="svc__num">{String(index + 1).padStart(2, "0")}</span>
              <RowIcon className="svc__row-icon" strokeWidth={1.7} aria-hidden />
              <span className="svc__row-text">
                <span className="svc__row-title">{item.title}</span>
                <span className="svc__row-tagline">{item.tagline}</span>
              </span>
              <ArrowUpRight className="svc__row-go" strokeWidth={1.9} aria-hidden />
            </Link>
          );
        })}
      </nav>

      {/* Keyed so switching service replays the panel's entry animation. */}
      <div className="svc__panel" key={service.slug}>
        <div className={cn("svc__cover", `bg-gradient-to-br ${service.accent}`)}>
          <span className="svc__facets" aria-hidden />
          <div className="svc__cover-top">
            <span className="svc__cover-icon" aria-hidden>
              <Icon className="h-7 w-7" strokeWidth={1.6} />
            </span>
            <span className="svc__cover-index" aria-hidden>
              Service
              <strong>{String(active + 1).padStart(2, "0")}</strong>
              <i>/ {String(services.length).padStart(2, "0")}</i>
            </span>
          </div>
          <h3 className="svc__cover-title">{service.title}</h3>
          <p className="svc__cover-tagline">{service.tagline}</p>
        </div>

        <div className="svc__body">
          <p className="svc__desc">{service.description}</p>

          <p className="svc__label">What this covers</p>
          <ul className="svc__chips">
            {service.capabilities.map((capability) => (
              <li key={capability} className="svc__chip">
                {capability}
              </li>
            ))}
          </ul>

          <div className="svc__actions">
            <Link href={`/services/${service.slug}`} className="svc__cta">
              Explore {service.title}
              <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
            </Link>
            <Link
              href={
                type
                  ? `/contact?type=${encodeURIComponent(type)}#project-enquiry`
                  : "/contact#project-enquiry"
              }
              className="svc__cta svc__cta--ghost"
            >
              Start a brief
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
