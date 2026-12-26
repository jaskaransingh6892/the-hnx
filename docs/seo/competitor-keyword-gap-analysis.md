# Competitor keyword gap analysis — local IT services, SAS Nagar

Prepared 2026-12-26. Covers the audit item "Conduct Competitor Keyword Gap
Analysis": find keywords competing IT providers in SAS Nagar rank for that
thehnx.com does not, and prioritise the gaps for new content.

## What this is, and what it is not

This analysis was built from **observable competitor content** — live sitemaps,
page titles, navigation labels and service taxonomies — compared against the
full keyword surface of this repository.

It carries **no search-volume, keyword-difficulty, or competitor-ranking
figures**, because producing those requires a paid data source (Ahrefs, SEMrush
or Ubersuggest) that was not available. Any number of that kind in a document
like this that was not pulled from such a tool would be invented, so none
appear here. The gaps below are real and verifiable; their *traffic value* is
the open question, and "Closing the data gap" at the end says exactly which
reports to run once a seat is available.

Treat this as the qualitative half of the analysis: it tells you where to look
and what to build. The tool tells you what it is worth.

## Competitor set

Selected as the providers that actually surface for Mohali/SAS Nagar IT
queries, across two tiers:

| Competitor | Tier | Observed positioning |
| --- | --- | --- |
| [Seasia Infotech](https://www.seasiainfotech.com/) | Enterprise, CMMI L5, Mohali | Enterprise AI, cloud modernisation, managed IT, data/BI, QA |
| [Solutions 1313](https://solutions1313.com/) | Local SMB, Mohali, since 2008 | Programmatic city-landing pages at very large scale |
| [IT Company Mohali](https://itcompanymohali.in/) | Local SMB | Web, software, SEO, digital marketing, apps |
| [Nodewap Technology](https://nodewaptechnology.com/locations/mohali) | Local SMB | Dedicated `/locations/mohali` landing page |
| [Core Tech IT Services](https://www.coretechitservices.com/web-development-services-in-mohali/) | Local SMB | Stack-named web dev (WordPress, Magento) + city |
| [Fortec Web Solutions](https://fortecwebsolutions.com/web-development-company/) | Local SMB | "Mohali, Chandigarh & Panchkula" tri-city targeting |
| [BugRaptors](https://www.bugraptors.com/) | Niche, Mohali | Third-party QA and software testing |

## The HNX's current keyword surface

Taken from `lib/service-pages.ts`, `lib/guides.ts`, `lib/blog.ts` and
`lib/content.ts` — this is everything the site currently targets:

- **Services (9):** web development · custom software development · ERP & CRM
  development · VAPT / security audits · mobile app development · desktop app
  development · AI development (RAG, private LLMs) · cloud & API development ·
  UI/UX design
- **Products (4):** Nabz · MyInventory · GrowthAI · EducationCloud
- **Guides (3) and journal posts (5):** redesign-without-losing-SEO, retail ERP
  planning, website/API VAPT, custom ERP vs off-the-shelf, AI assistants that
  cite sources, Nabz clinic OS

Two structural facts drive everything below:

1. **Every service title is nationally generic.** "Web Development Company —
   Sites & Web Apps", "Custom Software Development Company". Not one carries a
   city modifier.
2. **The only local signal on the entire site is invisible to readers.** SAS
   Nagar and Punjab appear solely inside `areaServed` schema on service pages
   and the `address` block in `lib/site.ts`. There is no on-page local copy, no
   location page, and no local landing page of any kind.

So for the whole class of "&lt;service&gt; in Mohali / SAS Nagar" queries, the site
is not competing weakly — it is absent.

## Gap tiers

### Tier 1 — Local intent (the actual audit finding)

Every competitor in the set treats the city modifier as the primary commercial
keyword; The HNX targets none of them. This is the gap with the shortest path
to revenue, because the intent is explicitly "hire someone near me".

| Gap keyword family | Who targets it | The HNX |
| --- | --- | --- |
| `it company in mohali` / `sas nagar` | Solutions 1313, IT Company Mohali, Fortec | none |
| `software development company in mohali` | Solutions 1313, Nodewap, Seasia | none |
| `web development company in mohali` | Core Tech, Fortec, Baseline, Nodewap | none |
| `app development company in mohali` | Solutions 1313, Nodewap | none |
| `erp software company in mohali / punjab` | Solutions 1313 | none |
| Tri-city variants (`chandigarh`, `panchkula`, `zirakpur`, `kharar`) | Fortec, Solutions 1313 | none |

**A warning that matters more than the gap itself.** Solutions 1313's inventory
is ~320 pages of near-duplicate `<service>-<city>` permutations — the same copy
spun across Ambala, Kaithal, Nabha, Cheeka and dozens more. That is a textbook
doorway-page pattern and it is explicitly against Google's spam policies. **Do
not replicate it.** The correct version of this play is a small number of
genuinely distinct pages — one real location/service-area page, plus city
variants only for services where there is actual local delivery, local proof
and locally specific copy. Three substantial pages will outrank thirty thin
ones and cannot earn a manual action.

### Tier 2 — Service lines competitors sell that this site does not

Legitimate IT-services categories, ordered by fit with existing capability:

| Gap | Evidence | Fit |
| --- | --- | --- |
| QA & software testing services | BugRaptors built a business on it; Seasia lists Quality Engineering | **High** — adjacent to the existing VAPT practice |
| Data analytics & BI (Power BI, Tableau, dashboards) | Seasia's full category | **High** — GrowthAI and MyInventory already produce the data |
| IT staff augmentation / dedicated developers | Seasia (IT Outsourcing); common across the set | **High** — pure capacity sale, no new capability |
| Managed IT services / IT support / AMC | Seasia; most local SMB providers | Medium — recurring revenue, but a different operating model |
| Legacy modernisation & cloud migration | Seasia | Medium — *already performed*, only named inside custom-software copy |
| Workflow automation (RPA/BPM), Zoho/CRM implementation | Seasia, Solutions 1313 | Medium — overlaps the AI-automation page |

Note the cheapest win in that table: **legacy modernisation and cloud migration
are things The HNX already does**, currently buried as a sentence inside the
custom-software page rather than being a page anyone can find.

### Tier 3 — Technology-stack keywords

Local buyers search by stack, and competitors rank on it (an entire third-party
listicle ranks ".NET development companies in Mohali"; Core Tech names
WordPress and Magento in its title). The HNX names no technology in any title
or H1 — the copy is deliberately outcome-led, which reads well but forfeits
every `<technology> development` query: `.net`, `laravel`/`php`, `react`,
`node`, `wordpress`, `shopify`, `flutter`, `react native`.

Lowest-risk form: a stack section on the relevant existing service page, not
nine new pages.

### Tier 4 — Vertical / industry pages

The HNX has **shipped products** in healthcare (Nabz), education
(EducationCloud), retail-inventory (MyInventory) and marketing (GrowthAI), but
has no industry landing pages. Competitors target verticals generically; The
HNX could target them with real case studies behind each — the one area where
it holds strictly better material than anyone in the set and currently does not
monetise it.

Candidates: `clinic management software`, `school/college ERP software`,
`retail inventory software`, `manufacturing ERP` — each able to link straight
to a written case study.

### Tier 5 — Deliberate non-gaps (do not chase)

Recorded so they are not mistaken for oversights later. Competitors rank
heavily here, and The HNX should stay out:

- **Digital marketing / SEO / PPC services** — a different business.
- **Training, courses, industrial training, internships** — a large Mohali
  category and a different business entirely.
- **Blockchain / crypto / NFT / metaverse / MLM software** — a large share of
  Solutions 1313's inventory; reputationally misaligned.
- **Clone-app verticals** (`uber clone`, `food delivery clone`, `tiktok
  clone`) — the volume is real, the positioning is commodity.

## Prioritised plan

Ranked by expected return against effort:

1. **A real location/service-area page** (`/contact` expansion or a dedicated
   page) with visible SAS Nagar / Punjab copy, consistent NAP matching the
   Google Business Profile, and `LocalBusiness` schema. The single highest-value
   item: it converts the invisible schema signal into a crawlable, rankable
   page.
2. **Two or three genuine city-service pages** for the strongest lines — custom
   software, ERP/CRM, web development — with locally specific copy and proof.
   Not a permutation generator.
3. **Claim and complete the Google Business Profile.** Most Tier-1 queries
   return a map pack; without a profile the site cannot appear in it regardless
   of on-page work. This outranks most on-page effort for local intent.
4. **Promote what already exists** — legacy modernisation / cloud migration and
   QA-testing into first-class service pages.
5. **Vertical pages backed by the existing case studies** (clinic, school,
   retail inventory).
6. **Stack sections** on the existing service pages.

Items 1–3 are local-SEO foundations; 4–6 are content expansion and can run in
parallel with the journal.

## Closing the data gap

When an Ahrefs, SEMrush or Ubersuggest seat is available, run exactly these and
fold the numbers back into this document:

- **Ahrefs** Site Explorer → Competing Domains, then Content Gap with
  `thehnx.com` against the competitor set above.
- **SEMrush** Keyword Gap, same set, filtered to "Missing" and "Weak".
- **Ubersuggest** Keywords by Traffic per competitor domain (the budget option).
- In all three, filter to India / Punjab geography — national-volume figures
  will badly overstate local opportunity.
- Cross-check against **Search Console** Performance (the property is already
  verified; see `googleSiteVerification` in `lib/site.ts`) for queries already
  earning impressions but ranking 8–20. Those are cheaper wins than anything
  net-new in this document, and that data is free and specific to this site.

A note on sequencing: start with the Search Console check. It costs nothing,
needs no seat, and routinely surfaces a handful of near-miss queries that are
faster to capture than any gap identified above.
