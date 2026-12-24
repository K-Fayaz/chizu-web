"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/faqs";


export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-6xl scroll-mt-16 px-5 pb-20 sm:px-8 sm:pb-28">
      <div className="grid gap-9 border-t border-ink/15 pt-16 sm:pt-20 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.045em] sm:text-5xl">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-ink/15 border-b border-ink/15">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left font-medium tracking-tight transition hover:text-brand sm:text-lg"
                  aria-expanded={isOpen}
                  aria-controls={`answer-${index}`}
                >
                  {faq.question}
                  <ChevronDown
                    className={`size-5 shrink-0 text-brand transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <p
                  id={`answer-${index}`}
                  hidden={!isOpen}
                  className="pb-6 pr-6 text-[15px] leading-relaxed text-ink/70"
                >
                  {faq.answer}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
