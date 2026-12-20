import { team, type TeamMember } from "@/lib/content";
import { site } from "@/lib/site";

/**
 * Authors are the team members themselves — one record per person, not a
 * parallel list that can drift out of sync with /about and /about/team.
 */
export type Author = TeamMember;

export const authors: Author[] = team;

/** Where a person's full bio lives. Every byline links here. */
export const TEAM_PAGE = "/about/team";

export function authorPath(author: Author) {
  return `${TEAM_PAGE}#${author.slug}`;
}

export function getAuthor(slug: string): Author | undefined {
  return authors.find((author) => author.slug === slug);
}

/**
 * Stable @id for the Person node so a byline, the team page, and any future
 * reference all point at one entity instead of describing it repeatedly.
 */
export function authorId(author: Author) {
  return `${site.url}${TEAM_PAGE}#${author.slug}`;
}

/**
 * schema.org Person. `sameAs` and `hasCredential` only appear once the real
 * profile URLs and certifications are filled in on the team record — an empty
 * `sameAs` is worse than none, because it asserts an identity with nothing
 * to corroborate it.
 */
export function personSchema(author: Author) {
  const profiles = author.profiles.map((profile) => profile.href);

  return {
    "@type": "Person",
    "@id": authorId(author),
    name: author.name,
    url: `${site.url}${authorPath(author)}`,
    jobTitle: author.role,
    description: author.bio,
    knowsAbout: author.focus,
    worksFor: { "@id": `${site.url}/#organization` },
    ...(profiles.length ? { sameAs: profiles } : {}),
    ...(author.credentials.length
      ? {
          hasCredential: author.credentials.map((credential) => ({
            "@type": "EducationalOccupationalCredential",
            name: credential,
          })),
        }
      : {}),
  };
}

/**
 * Which specialist leads each service area, matched to the role each person
 * already publishes on the team page. This drives the "practice lead" block
 * on service pages so a visitor can see a named human behind the offering
 * rather than an anonymous company.
 *
 * It states who leads the practice — not who wrote the page and not who
 * reviewed it. Keep it that way unless you can back the stronger claim.
 */
const serviceLeads: Record<string, string> = {
  "web-development": "aanya-desai",
  "custom-software": "aanya-desai",
  "erp-business-systems": "aanya-desai",
  "mobile-applications": "aanya-desai",
  "desktop-applications": "aanya-desai",
  "cloud-api": "aanya-desai",
  cybersecurity: "ishaan-verma",
  "ai-automation": "neha-rao",
  "ui-ux-design": "kabir-sharma",
};

export function getServiceLead(serviceSlug: string): Author | undefined {
  const slug = serviceLeads[serviceSlug];
  return slug ? getAuthor(slug) : undefined;
}
