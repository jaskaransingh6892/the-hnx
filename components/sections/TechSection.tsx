"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ChevronDown } from "lucide-react";
import { hasFinePointer, hideUntilGsap, prefersReducedMotion, withGsap } from "@/lib/gsap";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechGlyph } from "@/components/ui/TechGlyph";
import {
  technologies,
  techCategories,
  techCategoryAccents,
  type Tech,
  type TechCategory,
} from "@/lib/content";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * THE STACK — an interactive ecosystem rather than a logo wall.
 *
 * Three rings of technology nodes orbit the HNX hub at different speeds and
 * in alternating directions, each node wired back to the centre by a glowing
 * spoke with packets of energy running along it.
 *
 * The orbital motion is pure CSS: a ring rotates, and every node inside it is
 * put back upright by two cancelling rotations (one for the ring, one for its
 * own offset angle). Because the innermost element ends up square with the
 * page again, the float, the hover scale and the magnetic pull can all be
 * ordinary translations — and the connection lines, drawn inside the same
 * rotating container, stay attached to their nodes for free.
 *
 * The only thing JavaScript writes per frame is the pointer parallax.
 */

type RingSpec = {
  ring: 0 | 1 | 2;
  /** Orbit radius as a share of the stage. */
  radius: number;
  /** Seconds per revolution. */
  duration: number;
  reverse: boolean;
  /** Pointer-parallax multiplier — the outer ring travels furthest. */
  depth: number;
  /** Rotates the whole ring so the rings do not line up into spokes. */
  offset: number;
};

const RINGS: RingSpec[] = [
  { ring: 0, radius: 24, duration: 46, reverse: false, depth: 0.4, offset: 0 },
  { ring: 1, radius: 32, duration: 64, reverse: true, depth: 0.8, offset: 42 },
  { ring: 2, radius: 39.5, duration: 86, reverse: false, depth: 1.25, offset: 21 },
];

/** Viewbox units per stage percent — the web SVGs are drawn on a 1000 grid. */
const UNIT = 10;

type Placed = Tech & { angle: number; x: number; y: number };

/** Lays a ring's technologies out evenly, and resolves each to SVG coordinates. */
function place(spec: RingSpec): Placed[] {
  const items = technologies.filter((tech) => tech.ring === spec.ring);
  return items.map((tech, index) => {
    const angle = (360 / items.length) * index + spec.offset;
    const radians = ((angle - 90) * Math.PI) / 180;
    const radius = spec.radius * UNIT;
    return {
      ...tech,
      angle,
      // Rounded because Math.cos/sin are not required to agree to the last bit
      // across engines, and an unrounded coordinate renders as a different
      // string on the server than in the browser — a hydration mismatch.
      x: Number((500 + radius * Math.cos(radians)).toFixed(2)),
      y: Number((500 + radius * Math.sin(radians)).toFixed(2)),
    };
  });
}

/** Deterministic jitter, so float timings differ without hydration drift. */
function jitter(seed: string, spread: number, base = 0) {
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 997;
  }
  return base + (hash / 997) * spread;
}

type CardState = {
  tech: Tech;
  x: number;
  y: number;
  flip: boolean;
};

type NodeState = "on" | "near" | "off" | null;

/* ------------------------------------------------------------------ */

function Hub() {
  return (
    <div className="eco-hub">
      <span className="eco-hub__halo" aria-hidden />
      <span className="eco-hub__ring" aria-hidden />
      <span className="eco-enter">
        <span className="eco-hub__core">
          <LogoMark className="eco-hub__mark h-[46%] w-[46%]" animated />
          <span className="eco-hub__name">The HNX</span>
          <span className="eco-hub__sub">Core</span>
        </span>
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Ring({
  spec,
  nodes,
  stateOf,
  onEnter,
  onToggle,
  onLeave,
  magnetic,
  lastPointer,
  cardId,
  activeName,
}: {
  spec: RingSpec;
  nodes: Placed[];
  stateOf: (tech: Tech) => NodeState;
  onEnter: (tech: Tech, element: HTMLElement) => void;
  onToggle: (tech: Tech, element: HTMLElement) => void;
  onLeave: () => void;
  magnetic: React.RefObject<boolean>;
  lastPointer: React.RefObject<string>;
  cardId: string;
  activeName: string | null;
}) {
  const mesh = nodes.map((node) => `${node.x.toFixed(1)},${node.y.toFixed(1)}`).join(" ");

  const style = {
    "--eco-dur": `${spec.duration}s`,
    "--eco-dir": spec.reverse ? "reverse" : "normal",
    "--eco-dir-rev": spec.reverse ? "normal" : "reverse",
  } as React.CSSProperties;

  function pull(event: ReactPointerEvent<HTMLButtonElement>) {
    if (!magnetic.current) return;
    const element = event.currentTarget;
    const box = element.getBoundingClientRect();
    const dx = event.clientX - (box.left + box.width / 2);
    const dy = event.clientY - (box.top + box.height / 2);
    element.style.setProperty("--eco-mag-x", `${(dx * 0.3).toFixed(2)}px`);
    element.style.setProperty("--eco-mag-y", `${(dy * 0.3).toFixed(2)}px`);
  }

  function release(element: HTMLElement) {
    element.style.setProperty("--eco-mag-x", "0px");
    element.style.setProperty("--eco-mag-y", "0px");
  }

  return (
    <div className="eco-layer" style={{ "--eco-depth": spec.depth } as React.CSSProperties}>
      <div className="eco-orbit" style={style}>
        <svg
          className="eco-web"
          viewBox="0 0 1000 1000"
          aria-hidden="true"
          focusable="false"
          preserveAspectRatio="xMidYMid meet"
        >
          <circle className="eco-web__ring" cx="500" cy="500" r={spec.radius * UNIT} />
          {nodes.length > 2 ? <polygon className="eco-web__mesh" points={mesh} /> : null}

          {nodes.map((node, index) => {
            const accent = techCategoryAccents[node.category];
            const state = stateOf(node);
            return (
              <g key={node.name} style={{ "--eco-accent": accent } as React.CSSProperties}>
                <line
                  className="eco-web__spoke"
                  data-state={state ?? undefined}
                  x1="500"
                  y1="500"
                  x2={node.x}
                  y2={node.y}
                />
                {/* Packets running the spoke: one out, one back. */}
                <g transform={`rotate(${node.angle} 500 500)`}>
                  {[0, 1].map((pass) => (
                    <circle
                      key={pass}
                      className="eco-spark"
                      cx="500"
                      cy="500"
                      r={pass === 0 ? 5 : 3.4}
                      data-state={state ?? undefined}
                      style={
                        {
                          "--eco-run": `-${spec.radius * UNIT}px`,
                          "--eco-spark-dur": `${3.2 + index * 0.35 + pass * 0.9}s`,
                          "--eco-spark-dir": pass === 1 ? "reverse" : "normal",
                          "--eco-delay": `-${index * 0.7 + pass * 1.6}s`,
                        } as React.CSSProperties
                      }
                    />
                  ))}
                </g>
              </g>
            );
          })}
        </svg>

        {nodes.map((node) => {
          const accent = techCategoryAccents[node.category];
          const state = stateOf(node);
          const isActive = activeName === node.name;
          return (
            <div
              key={node.name}
              className="eco-slot"
              style={{ "--eco-a": `${node.angle}deg` } as React.CSSProperties}
            >
              <div className="eco-anchor" style={{ "--eco-r": `${spec.radius}%` } as React.CSSProperties}>
                <div className="eco-counter" style={style}>
                  <div className="eco-upright" style={{ "--eco-a": `${node.angle}deg` } as React.CSSProperties}>
                    <div
                      className="eco-floater"
                      style={
                        {
                          "--eco-fdur": `${jitter(node.name, 3.5, 6)}s`,
                          "--eco-fdelay": `-${jitter(node.category + node.name, 5)}s`,
                        } as React.CSSProperties
                      }
                    >
                      <span className="eco-enter">
                        <button
                          type="button"
                          className="eco-node"
                          data-state={state ?? undefined}
                          data-cursor={node.category}
                          aria-describedby={isActive ? cardId : undefined}
                          style={{ "--eco-accent": accent } as React.CSSProperties}
                          onPointerEnter={(event) => {
                            if (event.pointerType !== "mouse") return;
                            onEnter(node, event.currentTarget);
                          }}
                          onPointerDown={(event) => {
                            lastPointer.current = event.pointerType;
                          }}
                          onPointerMove={pull}
                          onPointerLeave={(event) => {
                            release(event.currentTarget);
                            if (event.pointerType !== "mouse") return;
                            onLeave();
                          }}
                          onFocus={(event) => onEnter(node, event.currentTarget)}
                          onBlur={(event) => {
                            release(event.currentTarget);
                            onLeave();
                          }}
                          onClick={(event) => {
                            if (lastPointer.current === "mouse" || event.detail === 0) return;
                            onToggle(node, event.currentTarget);
                          }}
                        >
                          <span className="eco-node__disc">
                            <span className="eco-node__glyph">
                              <TechGlyph tech={node} />
                            </span>
                          </span>
                          <span className="eco-node__name">{node.name}</span>
                          <span className="sr-only">{` — ${node.category}`}</span>
                        </button>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/** The glassmorphism readout, anchored to whichever node is being read. */
function Card({ card, tech, id }: { card: CardState | null; tech: Tech | null; id: string }) {
  if (!tech) return null;

  return (
    <div
      id={id}
      className="eco-card"
      data-show={card ? "true" : "false"}
      data-flip={card?.flip ? "true" : "false"}
      style={
        {
          left: card ? `${card.x}px` : "50%",
          top: card ? `${card.y}px` : "50%",
          "--eco-accent": techCategoryAccents[tech.category],
        } as React.CSSProperties
      }
    >
      <div className="eco-card__head">
        <span className="eco-card__glyph">
          <TechGlyph tech={tech} />
        </span>
        <span>
          <span className="eco-card__cat">{tech.category}</span>
          <span className="eco-card__title">{tech.name}</span>
        </span>
      </div>
      <p className="eco-card__blurb">{tech.blurb}</p>
      <div className="eco-card__rows">
        <div className="eco-card__row">
          <span className="eco-card__label">Purpose</span>
          <p className="eco-card__value">{tech.purpose}</p>
        </div>
        <div className="eco-card__row">
          <span className="eco-card__label">At The HNX</span>
          <p className="eco-card__value">{tech.usage}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/**
 * Below the tablet breakpoint the orbit becomes a vertical network: one spine
 * running down from the hub, every technology branching off it, and the
 * details opening in place rather than floating beside a node you cannot
 * hover on a touch screen.
 */
function Network({ filter }: { filter: TechCategory | null }) {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="eco-net md:hidden">
      <div className="eco-net__hub">
        <LogoMark className="h-9 w-9" animated />
        <span>
          <strong>The HNX</strong>
          <span className="eco-net__hub-sub">Core — ecosystem hub</span>
        </span>
      </div>

      <ul className="eco-net__list">
        <span className="eco-net__pulse" aria-hidden />
        {technologies.map((tech) => {
          const isOpen = open === tech.name;
          const dim = filter !== null && tech.category !== filter;
          return (
            <li
              key={tech.name}
              className="eco-net__item"
              data-open={isOpen ? "true" : "false"}
              data-dim={dim ? "true" : "false"}
              style={{ "--eco-accent": techCategoryAccents[tech.category] } as React.CSSProperties}
            >
              <button
                type="button"
                className="eco-net__row"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : tech.name)}
              >
                <span className="eco-net__glyph">
                  <TechGlyph tech={tech} />
                </span>
                <span className="eco-net__text">
                  <span className="eco-net__name">{tech.name}</span>
                  <span className="eco-net__cat">{tech.category}</span>
                </span>
                <ChevronDown className="eco-net__chevron h-4 w-4" strokeWidth={2.2} aria-hidden />
              </button>

              <div className="eco-net__panel">
                <div>
                  <div className="eco-net__body">
                    <p className="eco-net__blurb">{tech.blurb}</p>
                    <div className="eco-net__meta">
                      <span>Purpose</span>
                      <p>{tech.purpose}</p>
                    </div>
                    <div className="eco-net__meta">
                      <span>At The HNX</span>
                      <p>{tech.usage}</p>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */

const DUST = [
  { left: "12%", top: "72%", size: 3, dur: 15, delay: 0, dx: 22, tint: "#5b86ff" },
  { left: "26%", top: "86%", size: 2, dur: 19, delay: -4, dx: -16, tint: "#21c4d8" },
  { left: "41%", top: "68%", size: 3, dur: 13, delay: -8, dx: 12, tint: "#9b72f8" },
  { left: "57%", top: "90%", size: 2, dur: 21, delay: -2, dx: -24, tint: "#5b86ff" },
  { left: "69%", top: "74%", size: 3, dur: 16, delay: -11, dx: 18, tint: "#21c4d8" },
  { left: "83%", top: "88%", size: 2, dur: 18, delay: -6, dx: -10, tint: "#9b72f8" },
  { left: "91%", top: "62%", size: 3, dur: 23, delay: -14, dx: 14, tint: "#5b86ff" },
  { left: "6%", top: "58%", size: 2, dur: 17, delay: -9, dx: 20, tint: "#21c4d8" },
];

export function TechSection() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const magnetic = useRef(false);
  /** Which input opened the last interaction — see the node onClick. */
  const lastPointer = useRef("mouse");
  const cardId = useId();

  const [card, setCard] = useState<CardState | null>(null);
  // Survives the fade-out, so the card empties only once it has gone rather
  // than blanking out mid-transition.
  const [detail, setDetail] = useState<Tech | null>(null);
  const [filter, setFilter] = useState<TechCategory | null>(null);

  const rings = useMemo(() => RINGS.map((spec) => ({ spec, nodes: place(spec) })), []);
  const active = card?.tech ?? null;

  /* Pointer-driven effects only exist on a device that has a pointer. */
  useEffect(() => {
    magnetic.current = hasFinePointer() && !prefersReducedMotion();
  }, []);

  /* Anchors the card to the node being read. Orbits are already frozen by the
     time this runs — the stage is marked held from the same state — so the
     measured position stays put for as long as the card is up. */
  const measure = useCallback((tech: Tech, element: HTMLElement): CardState | null => {
    const box = stage.current?.getBoundingClientRect();
    if (!box) return null;
    const node = element.getBoundingClientRect();
    const x = node.left + node.width / 2 - box.left;
    const y = node.top + node.height / 2 - box.top;
    return {
      tech,
      x,
      y: Math.min(Math.max(y, 120), box.height - 120),
      // The card opens towards the middle of the stage, which is the only
      // direction with room for it at every breakpoint.
      flip: x > box.width * 0.52,
    };
  }, []);

  const open = useCallback(
    (tech: Tech, element: HTMLElement) => {
      const next = measure(tech, element);
      if (!next) return;
      setDetail(tech);
      setCard(next);
    },
    [measure],
  );

  const close = useCallback(() => setCard(null), []);

  /* A tap has no hover to leave, so the same node closes what it opened. */
  const toggle = useCallback(
    (tech: Tech, element: HTMLElement) => {
      const next = measure(tech, element);
      if (!next) return;
      setDetail(tech);
      setCard((current) => (current?.tech.name === tech.name ? null : next));
    },
    [measure],
  );

  /* Spotlight and 3D parallax. One rAF loop, only while the pointer moves. */
  useEffect(() => {
    const node = root.current;
    if (!node || prefersReducedMotion() || !hasFinePointer()) return;

    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let running = false;

    const tick = () => {
      x += (targetX - x) * 0.09;
      y += (targetY - y) * 0.09;
      node.style.setProperty("--eco-px", `${(-x * 30).toFixed(2)}px`);
      node.style.setProperty("--eco-py", `${(-y * 30).toFixed(2)}px`);
      node.style.setProperty("--eco-ry", `${(x * 7).toFixed(2)}deg`);
      node.style.setProperty("--eco-rx", `${(-y * 7).toFixed(2)}deg`);
      if (Math.abs(targetX - x) > 0.0008 || Math.abs(targetY - y) > 0.0008) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      const box = node.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width;
      const py = (event.clientY - box.top) / box.height;
      node.style.setProperty("--eco-mx", `${(px * 100).toFixed(1)}%`);
      node.style.setProperty("--eco-my", `${(py * 100).toFixed(1)}%`);
      targetX = px - 0.5;
      targetY = py - 0.5;
      start();
    };

    const onOut = () => {
      targetX = 0;
      targetY = 0;
      start();
    };

    node.addEventListener("pointermove", onMove, { passive: true });
    node.addEventListener("pointerleave", onOut);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", onOut);
      cancelAnimationFrame(frame);
    };
  }, []);

  /* Everything stops while the section is off screen. */
  useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        node.dataset.inview = entry.isIntersecting ? "true" : "false";
      },
      { rootMargin: "160px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /* Scroll-triggered entrance. The hidden state is applied synchronously so
     the server still sends a visible, crawlable section, and it is dropped
     again if GSAP never arrives. */
  useIsomorphicLayoutEffect(() => {
    const node = stage.current;
    if (!node || prefersReducedMotion()) return;

    const hub = node.querySelector<HTMLElement>(".eco-hub .eco-enter");
    const webs = [...node.querySelectorAll<SVGElement>(".eco-web")];
    const pods = [...node.querySelectorAll<HTMLElement>(".eco-floater .eco-enter")];
    const targets = [hub, ...pods].filter(Boolean) as HTMLElement[];
    if (!targets.length) return;

    const cancel = hideUntilGsap([...targets, ...(webs as unknown as HTMLElement[])], {
      opacity: "0",
    });

    const stop = withGsap(({ gsap }) => {
      cancel();
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: node, start: "top 88%", once: true },
      });

      timeline
        .fromTo(
          hub,
          { opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.65, ease: "expo.out", clearProps: "opacity,transform" },
        )
        .fromTo(
          webs,
          { opacity: 0 },
          { opacity: 1, duration: 0.85, stagger: 0.14, ease: "power2.out", clearProps: "opacity" },
          "-=0.3",
        )
        .fromTo(
          pods,
          { opacity: 0, scale: 0.45 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            ease: "back.out(1.7)",
            stagger: { each: 0.055, from: "random" },
            clearProps: "opacity,transform",
          },
          "-=0.65",
        );

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    return () => {
      cancel();
      stop();
    };
  }, []);

  /**
   * One rule drives every node: the one being read is lit, its category mates
   * stay legible, everything else recedes. A chosen category behaves the same
   * way with no node hovered.
   */
  const stateOf = useCallback(
    (tech: Tech): NodeState => {
      if (active) {
        if (active.name === tech.name) return "on";
        return active.category === tech.category ? "near" : "off";
      }
      if (filter) return tech.category === filter ? "near" : "off";
      return null;
    },
    [active, filter],
  );

  return (
    <section
      ref={root}
      data-chapter="Stack"
      data-inview="true"
      className="eco relative overflow-hidden py-20 sm:py-24"
    >
      <div className="eco-bg" aria-hidden>
        <span className="eco-bg__grid" />
        <span className="eco-bg__glow eco-bg__glow--a" />
        <span className="eco-bg__glow eco-bg__glow--b" />
        <span className="eco-bg__glow eco-bg__glow--c" />
        <span className="eco-bg__spot" />
        <span className="eco-dust">
          {DUST.map((dust) => (
            <i
              key={dust.left + dust.top}
              style={
                {
                  left: dust.left,
                  top: dust.top,
                  "--eco-size": `${dust.size}px`,
                  "--eco-dur": `${dust.dur}s`,
                  "--eco-delay": `${dust.delay}s`,
                  "--eco-dx": `${dust.dx}px`,
                  "--eco-tint": dust.tint,
                } as React.CSSProperties
              }
            />
          ))}
        </span>
      </div>

      <div className="shell relative z-[1] flex flex-col gap-10 sm:gap-12">
        <SectionHeading
          eyebrow="Our stack"
          title="An Ecosystem, Not"
          highlight="a Logo Wall."
          highlightClassName="text-gradient-flow"
          description="Intelligently connected technologies. Seamlessly engineered solutions. One powerful ecosystem built for scalability, security, and innovation."
        />

        <Reveal delay={0.06} direction="none">
          <div className="flex justify-center">
            <span className="eco-status">
              <span className="eco-status__dot" aria-hidden />
              Technology Ecosystem Active
              <span className="eco-status__bars" aria-hidden>
                <i />
                <i />
                <i />
              </span>
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1} direction="none">
          <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <li>
              <button
                type="button"
                onClick={() => setFilter(null)}
                aria-pressed={filter === null}
                className="eco-chip"
                style={{ "--eco-accent": "#3e63e9" } as React.CSSProperties}
              >
                <span className="eco-chip__dot" aria-hidden />
                All
              </button>
            </li>
            {techCategories.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  onClick={() => setFilter(filter === category ? null : category)}
                  aria-pressed={filter === category}
                  className="eco-chip"
                  style={{ "--eco-accent": techCategoryAccents[category] } as React.CSSProperties}
                >
                  <span className="eco-chip__dot" aria-hidden />
                  {category}
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <div
          ref={stage}
          className="eco-stage hidden md:block"
          data-held={card ? "true" : "false"}
          onPointerLeave={close}
        >
          <span className="eco-stage__aura" aria-hidden />
          <div className="eco-stage__tilt">
            {rings.map(({ spec, nodes }) => (
              <Ring
                key={spec.ring}
                spec={spec}
                nodes={nodes}
                stateOf={stateOf}
                onEnter={open}
                onToggle={toggle}
                onLeave={close}
                magnetic={magnetic}
                lastPointer={lastPointer}
                cardId={cardId}
                activeName={active?.name ?? null}
              />
            ))}
            <Hub />
          </div>
          <Card card={card} tech={card?.tech ?? detail} id={cardId} />
        </div>

        <Network filter={filter} />

        <p className="eco-hint hidden md:block">
          Hover, tap or tab through any node to read what it does and where we run it.
        </p>
      </div>
    </section>
  );
}
