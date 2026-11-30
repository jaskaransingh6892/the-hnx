"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, ChevronDown, Loader2, Plus, TriangleAlert } from "lucide-react";
import { products, projectTypes } from "@/lib/content";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Values = {
  name: string;
  company: string;
  projectType: string;
  email: string;
  detail: string;
  website: string;
};

type FieldKey = "name" | "company" | "projectType" | "email" | "detail";
type Status = "idle" | "submitting" | "success" | "error";

const empty: Values = {
  name: "",
  company: "",
  projectType: "",
  email: "",
  detail: "",
  website: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/** Shown under the sentence while a blank has focus — one hint at a time. */
const hints: Record<FieldKey, string> = {
  name: "Just a first name is fine.",
  company: "Optional — company, team, or project name.",
  projectType: "Pick the closest one. We can change it later.",
  email: "Where the reply should land.",
  detail: "One or two lines of context. Please keep passwords out of it.",
};

/** Opening line seeded by the scope planner's `?stage=` shortcut. */
const stageIntros: Record<string, string> = {
  planning: "We are planning a new project.",
  live: "We want to improve something already live.",
  problem: "We need to solve a specific problem.",
};

/** The blanks that must be filled, in reading order, for focus-on-error. */
const required: FieldKey[] = ["name", "projectType", "email"];

function validate(values: Values) {
  const errors: Partial<Record<FieldKey, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Add your name so we know who we are replying to.";
  if (!values.projectType) errors.projectType = "Pick what you need — the closest option is enough.";
  if (!EMAIL.test(values.email.trim())) errors.email = "That email does not look right yet.";
  return errors;
}

/** Composed server payload. The API wants a message, so the sentence becomes one. */
function composeMessage(values: Values) {
  const lines = [
    `Quick brief — ${values.projectType}`,
    `${values.name.trim()}${values.company.trim() ? ` · ${values.company.trim()}` : ""}`,
    "",
    values.detail.trim() ||
      `Looking for help with ${values.projectType}. Happy to share the full context on a call.`,
    "",
    "Sent from the one-sentence brief on /contact.",
  ];
  return lines.join("\n");
}

function emailFallback(values: Values) {
  const subject = `Project enquiry: ${values.projectType || "New project"}`;
  return `mailto:${site.salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    composeMessage(values),
  )}`;
}

/* ------------------------------------------------------------------
   Blank — an input that is exactly as wide as the text inside it.
   A mirror span in normal flow sets the width; the input sits on top
   of it. No measuring in JavaScript, so nothing shifts on hydration.
------------------------------------------------------------------ */

type BlankProps = {
  value: string;
  placeholder: string;
  label: string;
  invalid?: boolean;
  type?: string;
  name: string;
  autoComplete?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onEnter: () => void;
};

function Blank({
  value,
  placeholder,
  label,
  invalid,
  type = "text",
  name,
  autoComplete,
  inputRef,
  onChange,
  onFocus,
  onBlur,
  onEnter,
}: BlankProps) {
  const id = useId();
  return (
    <span className="qb-blank" data-filled={value ? "true" : "false"} data-invalid={invalid ? "true" : "false"}>
      <span className="qb-blank__mirror" aria-hidden>
        {value || placeholder}
      </span>
      <input
        id={id}
        ref={inputRef}
        className="qb-blank__input"
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        aria-label={label}
        aria-invalid={invalid ? true : undefined}
        autoComplete={autoComplete}
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            onEnter();
          }
        }}
      />
    </span>
  );
}

/* ------------------------------------------------------------------
   Picker — the "pick one" blank. A real listbox so the keyboard and
   screen readers get the same affordance the pointer does.
------------------------------------------------------------------ */

type PickerProps = {
  value: string;
  invalid?: boolean;
  buttonRef?: React.RefObject<HTMLButtonElement | null>;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
};

function Picker({ value, invalid, buttonRef, onChange, onFocus, onBlur }: PickerProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapper = useRef<HTMLSpanElement>(null);
  const listId = useId();

  const close = useCallback((focusTrigger = false) => {
    setOpen(false);
    if (focusTrigger) buttonRef?.current?.focus();
  }, [buttonRef]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  /** Opening always lands on the current choice, so arrows start somewhere sensible. */
  const openMenu = useCallback(() => {
    setActive(Math.max(0, projectTypes.indexOf(value as (typeof projectTypes)[number])));
    setOpen(true);
  }, [value]);

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      close(true);
      return;
    }
    if (!open && (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openMenu();
      return;
    }
    if (!open) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (index + 1) % projectTypes.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (index - 1 + projectTypes.length) % projectTypes.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(projectTypes.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onChange(projectTypes[active]);
      close(true);
    }
  }

  return (
    <span className="qb-picker" ref={wrapper}>
      <button
        type="button"
        ref={buttonRef}
        className="qb-blank qb-blank--button"
        data-filled={value ? "true" : "false"}
        data-invalid={invalid ? "true" : "false"}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label="What you need"
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        <span className="qb-blank__value">{value || "pick one"}</span>
        <ChevronDown
          className={cn("qb-picker__caret", open && "qb-picker__caret--open")}
          strokeWidth={2.4}
          aria-hidden
        />
      </button>

      {open ? (
        <ul className="qb-menu" id={listId} role="listbox" aria-label="Project type" tabIndex={-1}>
          {projectTypes.map((option, index) => (
            <li key={option} role="none">
              <button
                type="button"
                role="option"
                aria-selected={option === value}
                className="qb-menu__item"
                data-active={index === active ? "true" : "false"}
                onPointerEnter={() => setActive(index)}
                onClick={() => {
                  onChange(option);
                  close(true);
                }}
              >
                <span>{option}</span>
                {option === value ? <Check className="h-4 w-4 shrink-0" strokeWidth={2.4} /> : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </span>
  );
}

/* ------------------------------------------------------------------
   QuickBrief
------------------------------------------------------------------ */

export function QuickBrief() {
  const [values, setValues] = useState<Values>(empty);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [focused, setFocused] = useState<FieldKey | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [serverMessage, setServerMessage] = useState("");
  const [sent, setSent] = useState({ name: "", email: "" });

  const nameRef = useRef<HTMLInputElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);
  const typeRef = useRef<HTMLButtonElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const detailRef = useRef<HTMLTextAreaElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);

  // Product pages and the scope planner link here with context in the URL.
  // The key also re-seeds when a visitor picks another shortcut while already
  // on this page.
  const params = useSearchParams();
  const requestedType = params.get("type");
  const requestedProduct = params.get("product");
  const requestedStage = params.get("stage");
  const product = products.find((item) => item.name === requestedProduct)?.name ?? null;
  const starter = [
    ...(product ? [`I would like to talk about ${product}.`] : []),
    ...(requestedStage && stageIntros[requestedStage] ? [stageIntros[requestedStage]] : []),
  ].join(" ");

  const seedKey = `${requestedType ?? ""}|${product ?? ""}|${requestedStage ?? ""}`;
  const [lastSeed, setLastSeed] = useState<string | null>(null);
  if (seedKey !== lastSeed) {
    setLastSeed(seedKey);
    setValues((current) => ({
      ...current,
      projectType:
        requestedType && (projectTypes as readonly string[]).includes(requestedType)
          ? requestedType
          : current.projectType,
      detail: starter || current.detail,
    }));
    if (starter) setDetailOpen(true);
  }

  const filled = required.filter((key) => {
    if (key === "name") return values.name.trim().length >= 2;
    if (key === "email") return EMAIL.test(values.email.trim());
    return Boolean(values.projectType);
  }).length;

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((current) => {
      const next = { ...current, [key]: value };
      // Clear an error as soon as the blank it belongs to is fixed.
      if (key in errors) setErrors(validate(next));
      return next;
    });
  }

  /** Enter inside a blank moves to the next one instead of submitting early. */
  function advance(from: FieldKey) {
    const order: Array<[FieldKey, () => void]> = [
      ["name", () => companyRef.current?.focus()],
      ["company", () => typeRef.current?.focus()],
      ["projectType", () => emailRef.current?.focus()],
      ["email", () => (detailOpen ? detailRef.current?.focus() : submitRef.current?.click())],
      ["detail", () => submitRef.current?.click()],
    ];
    order.find(([key]) => key === from)?.[1]();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstBad = required.find((key) => found[key]);
    if (firstBad) {
      if (firstBad === "name") nameRef.current?.focus();
      if (firstBad === "projectType") typeRef.current?.focus();
      if (firstBad === "email") emailRef.current?.focus();
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          company: values.company.trim(),
          projectType: values.projectType,
          budget: "",
          message: composeMessage(values),
          website: values.website,
        }),
      });
      const data = (await response.json()) as { message?: string };
      if (!response.ok) throw new Error(data.message ?? "We could not send that.");

      setSent({ name: values.name.trim().split(" ")[0], email: values.email.trim() });
      setStatus("success");
      setValues(empty);
      setDetailOpen(false);
    } catch (error) {
      setStatus("error");
      setServerMessage(
        error instanceof Error ? error.message : "We could not send that. Please try again.",
      );
    }
  }

  const activeError = focused ? errors[focused] : undefined;
  const firstError = errors.name ?? errors.projectType ?? errors.email;
  const caption = activeError ?? firstError ?? (focused ? hints[focused] : null);

  if (status === "success") {
    return (
      <section className="qb-panel qb-panel--done" aria-live="polite">
        <span className="qb-panel__bg" aria-hidden />
        <div className="qb-panel__inner">
          <span className="qb-pill qb-pill--done">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
            Brief received
          </span>
          <p className="qb-sentence qb-sentence--done">
            Thanks, <span className="qb-token">{sent.name || "there"}</span>. We have it.
          </p>
          <p className="qb-sub">
            A reply goes to <strong className="text-white">{sent.email}</strong>, usually within one
            business day. Need it sooner?{" "}
            <a
              className="qb-link"
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              Message us on WhatsApp
            </a>
            .
          </p>
          <div className="qb-actions">
            <button type="button" className="qb-send qb-send--ghost" onClick={() => setStatus("idle")}>
              Send another brief
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="qb-panel">
      <span className="qb-panel__bg" aria-hidden />
      <form onSubmit={handleSubmit} noValidate className="qb-panel__inner">
        <div className="qb-head">
          <span className="qb-pill">
            <span className="qb-dot" aria-hidden />
            Replies within one business day
          </span>
          <span className="qb-progress" aria-hidden>
            {[0, 1, 2].map((index) => (
              <span key={index} className="qb-progress__seg" data-on={index < filled ? "true" : "false"} />
            ))}
            <span className="qb-progress__label">{filled} of 3</span>
          </span>
        </div>

        <h2 className="qb-title">One sentence is enough.</h2>
        <p className="qb-sub">
          Fill in the blanks — that is the whole form. A real engineer reads every one.
        </p>

        {/* A div, not a p: the project-type listbox is a descendant. */}
        <div className="qb-sentence">
          <Word>Hi, I&rsquo;m</Word>
          <Blank
            name="name"
            label="Your name"
            placeholder="your name"
            autoComplete="given-name"
            inputRef={nameRef}
            value={values.name}
            invalid={Boolean(errors.name)}
            onChange={(value) => update("name", value)}
            onFocus={() => setFocused("name")}
            onBlur={() => setFocused(null)}
            onEnter={() => advance("name")}
          />
          <Word>from</Word>
          <Blank
            name="company"
            label="Your company (optional)"
            placeholder="your company"
            autoComplete="organization"
            inputRef={companyRef}
            value={values.company}
            onChange={(value) => update("company", value)}
            onFocus={() => setFocused("company")}
            onBlur={() => setFocused(null)}
            onEnter={() => advance("company")}
          />
          <Word tight>, and I need</Word>
          <Picker
            value={values.projectType}
            invalid={Boolean(errors.projectType)}
            buttonRef={typeRef}
            onChange={(value) => update("projectType", value)}
            onFocus={() => setFocused("projectType")}
            onBlur={() => setFocused(null)}
          />
          <Word tight>. Reach me at</Word>
          <Blank
            name="email"
            type="email"
            label="Your email"
            placeholder="you@company.com"
            autoComplete="email"
            inputRef={emailRef}
            value={values.email}
            invalid={Boolean(errors.email)}
            onChange={(value) => update("email", value)}
            onFocus={() => setFocused("email")}
            onBlur={() => setFocused(null)}
            onEnter={() => advance("email")}
          />
          <Word tight>.</Word>
        </div>

        {detailOpen ? (
          <div className="qb-detail">
            <label htmlFor="qb-detail" className="qb-detail__label">
              Here is the detail
            </label>
            <textarea
              id="qb-detail"
              ref={detailRef}
              name="detail"
              rows={3}
              maxLength={1200}
              className="qb-detail__input"
              placeholder="What are you building, who is it for, and what does a good outcome look like?"
              value={values.detail}
              onFocus={() => setFocused("detail")}
              onBlur={() => setFocused(null)}
              onChange={(event) => update("detail", event.target.value)}
            />
          </div>
        ) : (
          <button type="button" className="qb-more" onClick={() => {
            setDetailOpen(true);
            requestAnimationFrame(() => detailRef.current?.focus());
          }}>
            <Plus className="h-4 w-4" strokeWidth={2.2} />
            Add a line of context
            <span className="qb-more__hint">optional</span>
          </button>
        )}

        <p className="qb-caption" data-tone={activeError || firstError ? "warn" : "muted"} aria-live="polite">
          {caption ?? "Nothing else required. Everything above stays between us."}
        </p>

        {/* honeypot: hidden from people, irresistible to bots */}
        <div aria-hidden className="qb-honeypot">
          <label htmlFor="qb-website">Website</label>
          <input
            id="qb-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => update("website", event.target.value)}
          />
        </div>

        {status === "error" ? (
          <div role="alert" className="qb-alert">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.9} />
            <span>
              {serverMessage}{" "}
              <a className="qb-link" href={emailFallback(values)}>
                Open an email draft
              </a>{" "}
              or write to {site.salesEmail}.
            </span>
          </div>
        ) : null}

        <div className="qb-actions">
          <button ref={submitRef} type="submit" className="qb-send" disabled={status === "submitting"}>
            {status === "submitting" ? (
              <>
                Sending
                <Loader2 className="h-[18px] w-[18px] animate-spin" strokeWidth={2} />
              </>
            ) : (
              <>
                Send it
                <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2} />
              </>
            )}
          </button>
          <span className="qb-alt">
            or{" "}
            <a
              className="qb-link"
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer noopener"
            >
              WhatsApp us
            </a>{" "}
            ·{" "}
            <a className="qb-link" href={`mailto:${site.salesEmail}`}>
              email us instead
            </a>
          </span>
        </div>
      </form>
    </section>
  );
}

function Word({ children, tight }: { children: ReactNode; tight?: boolean }) {
  return <span className={cn("qb-word", tight && "qb-word--tight")}>{children}</span>;
}
