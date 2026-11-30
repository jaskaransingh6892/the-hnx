import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { workRowFar, workRowNear, type WorkTile } from "@/lib/live-work";
import { cn } from "@/lib/utils";

/**
 * Two lanes of real product screenshots drifting across a tilted plane.
 *
 * The plane is CSS-only: each lane translates by exactly -50% of its own
 * width, and the tiles are rendered twice, so the loop is seamless without a
 * single frame of JavaScript. Hovering or tabbing into the wall stops the
 * drift and lifts the tile it belongs to out of the tilt, square to the
 * reader. Under `prefers-reduced-motion` the whole thing collapses to a
 * static grid.
 */

const DESKTOP = { width: 1280, height: 800 };
const PHONE = { width: 780, height: 1560 };

function Lift() {
  return (
    <span className="lw-lift" aria-hidden>
      Open live site
      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
    </span>
  );
}

function Caption({ product, meta }: { product: string; meta: string }) {
  return (
    <span className="lw-cap">
      <span className="lw-cap__dot" aria-hidden />
      <span className="lw-cap__name">{product}</span>
      <span className="lw-cap__meta">{meta}</span>
    </span>
  );
}

function Tile({ tile, cloned }: { tile: WorkTile; cloned?: boolean }) {
  const external = tile.href.startsWith("http");
  const label =
    tile.kind === "fact"
      ? `${tile.label}: ${tile.value}`
      : `Open ${tile.product} — ${tile.meta} — in a new tab`;

  const inner =
    tile.kind === "fact" ? (
      <span className={cn("lw-fact", `bg-gradient-to-br ${tile.accent}`)}>
        <span className="lw-fact__label">{tile.label}</span>
        <span className="lw-fact__value">{tile.value}</span>
        <span className="lw-fact__note">{tile.note}</span>
        <span className="lw-fact__go" aria-hidden>
          <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
        </span>
      </span>
    ) : tile.kind === "browser" ? (
      <>
        <span className="lw-browser">
          <span className="lw-browser__bar" aria-hidden>
            <span className="lw-browser__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="lw-browser__url">{tile.domain}</span>
          </span>
          <span className="lw-browser__shot">
            <Image
              src={tile.src}
              alt={tile.alt}
              width={DESKTOP.width}
              height={DESKTOP.height}
              sizes="(max-width: 640px) 280px, 420px"
              className="lw-shot"
            />
          </span>
        </span>
        <Caption product={tile.product} meta={tile.meta} />
        <Lift />
      </>
    ) : (
      <>
        <span className="lw-phone">
          <span className="lw-phone__notch" aria-hidden />
          <Image
            src={tile.src}
            alt={tile.alt}
            width={PHONE.width}
            height={PHONE.height}
            sizes="(max-width: 640px) 130px, 190px"
            className="lw-shot"
          />
        </span>
        <Caption product={tile.product} meta={tile.meta} />
        <Lift />
      </>
    );

  const className = cn("lw-tile", `lw-tile--${tile.kind}`);
  // The duplicated set is announced once, through the originals. It stays
  // clickable — half of what is on screen at any moment belongs to it — but
  // leaves the tab order and the accessibility tree. (`inert` would also kill
  // pointer events, which is why it is not used here.)
  const hidden = cloned ? { tabIndex: -1, "aria-hidden": true } : { "aria-label": label };

  return external ? (
    <a href={tile.href} target="_blank" rel="noreferrer noopener" className={className} {...hidden}>
      {inner}
    </a>
  ) : (
    <Link href={tile.href} className={className} {...hidden}>
      {inner}
    </Link>
  );
}

/** Rendered twice so the -50% translate loops without a seam. */
function Lane({
  tiles,
  depth,
  reverse,
  seconds,
}: {
  tiles: WorkTile[];
  depth: "far" | "near";
  reverse?: boolean;
  seconds: number;
}) {
  return (
    <div className={cn("lw-lane", `lw-lane--${depth}`)}>
      <div
        className={cn("lw-row", reverse && "lw-row--reverse")}
        style={{ ["--lw-duration" as string]: `${seconds}s` }}
      >
        {[0, 1].map((pass) => (
          <div className="lw-group" key={pass}>
            {tiles.map((tile) => (
              <Tile key={`${pass}-${tile.id}`} tile={tile} cloned={pass === 1} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function LiveWorkWall() {
  return (
    <section className="lw" aria-labelledby="live-work-heading">
      <div className="lw__field" aria-hidden />

      <div className="shell relative flex flex-col items-center text-center">
        <span className="lw__pill">
          <span className="lw__dot" aria-hidden />
          Everything here is live
        </span>
        <h2 id="live-work-heading" className="lw__title">
          No mockups.{" "}
          <span className="text-gradient-accent">Open anything.</span>
        </h2>
        <p className="lw__sub">
          Screenshots of software we built and still run. Every tile opens the real
          thing in a new tab — go and press the buttons.
        </p>
      </div>

      <div className="lw__stage">
        <div className="lw__plane">
          <Lane tiles={workRowFar} depth="far" seconds={86} />
          <Lane tiles={workRowNear} depth="near" reverse seconds={64} />
        </div>
        <span className="lw__curtain lw__curtain--left" aria-hidden />
        <span className="lw__curtain lw__curtain--right" aria-hidden />
      </div>

      <div className="shell relative flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <Link href="/products" className="lw__link">
          Read how they were built
          <ArrowRight className="h-4 w-4" strokeWidth={1.9} />
        </Link>
        <span className="lw__note">Hover to stop the wall · tap a tile to open it</span>
      </div>
    </section>
  );
}
