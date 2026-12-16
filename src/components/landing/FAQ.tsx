"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Eyebrow } from "./Scenery";

const faqs = [
  {
    question: "Which computers does Chizu run on?",
    answer:
      "Chizu is a desktop app for Windows 10/11 and Linux (Ubuntu, Debian, Mint and most other distributions). macOS support is coming later.",
  },
  {
    question: "Can I use my own audio?",
    answer:
      "Yes. Add your own narration or music track and Chizu will help you time your animation to the waveform.",
  },
  {
    question: "What export formats are supported?",
    answer:
      "Export MP4 videos at 30 fps in landscape (16:9) or portrait (9:16), with or without audio. Free exports are 480p with a Chizu watermark. Pro exports are 480p or 1080p without a watermark.",
  },
  {
    question: "Can I use Chizu for free?",
    answer:
      "Yes. Sign in to use all editing tools without a credit card. Free includes three local projects and unlimited watermarked 480p exports up to 45 seconds each, including audio. You can edit longer videos and upgrade to export them in full.",
  },
  {
    question: "How does the three-project limit work?",
    answer:
      "Chizu counts saved projects in the local app folder. Accounts using the same folder share that count. Deleting a project permanently removes it and frees a slot. Pro lets you keep unlimited projects.",
  },
  {
    question: "What happens to my projects if I cancel Pro?",
    answer:
      "You keep Pro through the paid period. After that, you can still open and edit every saved project. Free export limits apply, and you can create another project once you have fewer than three saved.",
  },
  {
    question: "Can I use the videos commercially?",
    answer:
      "Yes. Videos you export with Chizu are yours to use however you like, including commercial projects.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="pb-24">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <Eyebrow>QUESTIONS</Eyebrow>
        <h2 className="mt-4 text-4xl font-black tracking-tight text-foreground sm:text-5xl">
          Before you get started.
        </h2>

        <div className="mt-10 space-y-3 text-left">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`rounded-[1.25rem] bg-white px-5 ring-1 transition ${
                  isOpen
                    ? "shadow-lg shadow-foreground/5 ring-brand/25"
                    : "ring-foreground/5"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-base font-extrabold text-foreground"
                  aria-expanded={isOpen}
                >
                  {faq.question}
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                      isOpen ? "bg-brand text-white" : "bg-sand text-foreground/60"
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      strokeWidth={2.5}
                    />
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed font-medium text-foreground/65">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
