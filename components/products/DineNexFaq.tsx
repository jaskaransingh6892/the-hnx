import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/dinenex";

/**
 * The FAQ list.
 *
 * Built on `<details>` rather than on component state: it is interactive
 * without JavaScript, the browser handles the open/closed semantics for
 * assistive technology, and the answers stay in the markup where a crawler
 * can read them whether or not the panel happens to be open.
 */
export function DineNexFaq() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-3">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          name="dinenex-faq"
          className="glass group rounded-2xl px-6 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-base font-bold text-mist-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hnx-cyan">
            {faq.question}
            <ChevronDown
              aria-hidden
              className="h-4 w-4 shrink-0 text-mist-400 transition-transform duration-300 group-open:-rotate-180"
              strokeWidth={2}
            />
          </summary>
          <p className="border-t border-slate-900/[0.07] pt-4 pb-6 text-[0.875rem] leading-relaxed text-mist-300">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
