import Link from "next/link";
import { Download } from "lucide-react";
import { Pacific } from "./Pacific";
import { Preview } from "./Preview";
import { WatchVideoButton } from "./WatchVideoButton";

export function Hero() {
  return (
    <section className="isolate text-center">
      <div className="relative px-4 pt-12 sm:px-8 sm:pt-16">
        <Pacific />
        <h1 className="text-[clamp(2.25rem,11.2vw,6.625rem)] leading-[1.03] font-semibold tracking-[-0.055em] sm:text-[clamp(4rem,8vw,6.625rem)]">
          <span className="mb-3 block text-sm font-semibold tracking-[0.02em] text-brand sm:mb-4 sm:text-lg">
            Animated map video maker
          </span>
          Make maps{" "}
          <em className="font-[family-name:var(--font-display)] font-normal text-[1.16em] leading-[0.85] tracking-[-0.035em] text-brand">
            move.
          </em>
        </h1>
        <p className="mx-auto mt-5 max-w-[35rem] text-base leading-relaxed text-balance text-[#50645f] sm:text-[19px]">
          The free map animation maker for YouTube, Shorts and TikTok. Fly between places, highlight countries,
          and time every move to your voiceover.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 sm:mt-7">
          <Link
            href="/download"
            className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-brand px-2.5 text-sm min-[380px]:px-4 font-semibold text-white shadow-sm transition hover:bg-brand-dark sm:h-[52px] sm:px-6 sm:text-base"
          >
            <Download size={18} /> Download free
          </Link>
          <WatchVideoButton className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-[10px] border border-ink/15 bg-white/90 px-2.5 text-sm min-[380px]:px-4 font-medium shadow-xs transition hover:border-brand/50 hover:bg-white sm:h-[52px] sm:px-6 sm:text-base" />
        </div>
        <p className="mt-3 text-[13px] text-[#57706a]">Available for Windows and Linux</p>
      </div>
      <div className="relative mx-auto mt-[96px] max-w-[1152px] px-4 sm:px-8 md:mt-11">
        <Preview />
      </div>
    </section>
  );
}
