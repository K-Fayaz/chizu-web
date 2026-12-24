"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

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
      "Export MP4 videos at 30 or 60 fps in landscape (16:9) or portrait (9:16), with or without audio. Free exports are 480p with a Chizu watermark. Pro exports are 480p or 1080p without a watermark.",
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
