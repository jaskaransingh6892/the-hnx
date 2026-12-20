import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Author } from "@/lib/authors";
import { authorPath } from "@/lib/authors";
import { cn } from "@/lib/utils";

/**
 * Compact byline for the top of an article or a listing card.
 * The name links to the full bio: a byline that goes nowhere is a name, not
 * an expertise signal.
 */
export function AuthorByline({
  author,
  publishedAt,
  readTime,
  className,
}: {
  author: Author;
  publishedAt?: string;
  readTime?: string;
  className?: string;
}) {
  const Icon = author.icon;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-2", className)}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-slate-900/10 bg-slate-900/20">
        <Icon className="h-4 w-4 text-mist-400" strokeWidth={1.8} />
      </span>
      <span className="text-[0.8125rem] text-mist-300">
        By{" "}
        <Link
          href={authorPath(author)}
          rel="author"
          className="font-semibold text-mist-100 underline-offset-4 transition-colors duration-300 hover:text-hnx-cyan hover:underline"
        >
          {author.name}
        </Link>
        <span className="text-mist-400"> · {author.role}</span>
      </span>
      {(publishedAt || readTime) && (
        <span className="font-mono text-[0.75rem] tracking-[0.14em] text-mist-400 uppercase">
          {publishedAt}
          {publishedAt && readTime ? " · " : ""}
          {readTime}
        </span>
      )}
    </div>
  );
}

/**
 * Full author box for the end of an article. Credentials, years of
 * experience, and profile links each render only when the team record
 * actually carries them, so an unfilled field shows nothing rather than an
 * empty label.
 */
export function AuthorBox({ author, className }: { author: Author; className?: string }) {
  const Icon = author.icon;

  return (
    <aside
      className={cn("glass edge-glow rounded-2xl p-6 sm:p-7", className)}
      aria-label={`About the author, ${author.name}`}
    >
      <p className="font-mono text-[0.75rem] tracking-[0.24em] text-mist-400 uppercase">
        About the author
      </p>

      <div className="mt-4 flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-slate-900/10 bg-slate-900/20">
          <Icon className="h-5 w-5 text-mist-400" strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <h3 className="font-display text-lg font-bold text-mist-100">
            <Link
              href={authorPath(author)}
              rel="author"
              className="underline-offset-4 transition-colors duration-300 hover:text-hnx-cyan hover:underline"
            >
              {author.name}
            </Link>
          </h3>
          <p className="text-[0.8125rem] text-mist-400">
            {author.role}
            {typeof author.experienceYears === "number"
              ? ` · ${author.experienceYears}+ years' experience`
              : ""}
          </p>
        </div>
      </div>

      <p className="mt-4 text-[0.875rem] leading-relaxed text-mist-300">{author.bio}</p>

      {author.credentials.length > 0 && (
        <div className="mt-4">
          <p className="text-[0.75rem] font-semibold text-mist-400">Certifications</p>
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
        <div className="mt-4">
          <p className="text-[0.75rem] font-semibold text-mist-400">Works on</p>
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
        <Link
          href={authorPath(author)}
          className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold text-hnx-blue transition-colors duration-300 hover:text-hnx-cyan"
        >
          Full bio
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
        </Link>
      </div>
    </aside>
  );
}

/**
 * Names the specialist who leads a service area on that service's page.
 * Deliberately a narrower claim than the article author box: it says who
 * leads the practice, not who wrote or reviewed the page.
 */
export function PracticeLead({
  author,
  className,
}: {
  author: Author;
  className?: string;
}) {
  const Icon = author.icon;

  return (
    <div
      className={cn(
        "glass flex flex-wrap items-center gap-x-4 gap-y-3 rounded-2xl p-5",
        className,
      )}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-900/10 bg-slate-900/20">
        <Icon className="h-5 w-5 text-mist-400" strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <p className="font-mono text-[0.7rem] tracking-[0.22em] text-mist-400 uppercase">
          Practice lead
        </p>
        <p className="mt-1 text-[0.875rem] text-mist-300">
          <Link
            href={authorPath(author)}
            className="font-semibold text-mist-100 underline-offset-4 transition-colors duration-300 hover:text-hnx-cyan hover:underline"
          >
            {author.name}
          </Link>
          <span className="text-mist-400"> · {author.role}</span>
          {typeof author.experienceYears === "number" ? (
            <span className="text-mist-400">
              {" "}
              · {author.experienceYears}+ years
            </span>
          ) : null}
        </p>
      </div>
      {author.credentials.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {author.credentials.map((credential) => (
            <li
              key={credential}
              className="rounded-full border border-slate-900/10 px-3 py-1 text-[0.75rem] text-mist-300"
            >
              {credential}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
