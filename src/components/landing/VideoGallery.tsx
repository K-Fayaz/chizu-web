"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X } from "lucide-react";
import type { Short } from "@/lib/shorts";
import styles from "./VideoGallery.module.css";

export function VideoGallery({ videos }: { videos: Short[] }) {
  const gallery = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const active = selected === null ? null : videos[selected];

  function scroll(direction: number) {
    const row = gallery.current!;
    const end = row.scrollWidth - row.clientWidth;
    const next = row.scrollLeft + direction * row.clientWidth;
    const atStart = direction < 0 && row.scrollLeft <= 1;
    const atEnd = direction > 0 && row.scrollLeft >= end - 1;
    row.scrollTo({ left: atStart ? end : atEnd ? 0 : next });
  }

  function switchVideo(direction: number) {
    if (selected === null) return;
    setSelected((selected + direction + videos.length) % videos.length);
  }

  return (
    <section id="examples" aria-labelledby="examples-title" className={styles.examples}>
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-y-6 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_auto_auto] md:gap-y-9">
        <h2
          id="examples-title"
          className="text-[clamp(1.4rem,7.4vw,1.875rem)] font-semibold tracking-[-0.045em] sm:text-5xl"
        >
          Made with{" "}
          <em className="font-[family-name:var(--font-display)] text-[1.18em] leading-none font-normal text-brand">
            Chizu
          </em>
        </h2>
        <a
          href="https://www.youtube.com/@chizu-app/shorts"
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-full row-start-3 inline-flex min-h-10 items-center gap-1.5 justify-self-center text-sm font-medium text-brand hover:underline hover:underline-offset-4 md:col-span-1 md:row-auto md:mr-7 md:text-[15px]"
        >
          View all on YouTube <ArrowUpRight size={17} />
        </a>
        <div className="flex gap-2">
          {[-1, 1].map((direction) => {
            const Icon = direction < 0 ? ArrowLeft : ArrowRight;
            return (
              <button
                key={direction}
                type="button"
                aria-label={direction < 0 ? "Previous examples" : "Next examples"}
                onClick={() => scroll(direction)}
                className="grid size-10 cursor-pointer place-items-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-white sm:size-11"
              >
                <Icon size={19} />
              </button>
            );
          })}
        </div>
        <div
          ref={gallery}
          className="col-span-full grid auto-cols-[calc((100%-12px)/2)] grid-flow-col snap-x snap-mandatory gap-3 overflow-x-auto motion-safe:scroll-smooth [scrollbar-width:none] md:auto-cols-[calc((100%-32px)/3)] md:gap-4 lg:auto-cols-[calc((100%-60px)/4)] lg:gap-5"
        >
          {videos.map((video, index) => (
            <button
              key={video.id}
              type="button"
              aria-haspopup="dialog"
              aria-label={`Play ${video.title}`}
              onClick={() => {
                setSelected(index);
                dialog.current?.showModal();
              }}
              className="group cursor-pointer snap-start self-start rounded-2xl text-left focus-visible:outline-offset-[-3px]"
            >
              <ShortPreview id={video.id} />
              <span className="mt-3 line-clamp-2 text-sm leading-snug font-medium tracking-[-0.025em] text-balance transition-colors group-hover:text-brand min-[360px]:text-[15px] sm:text-base lg:text-[17px]">
                {video.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={active?.title}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") switchVideo(-1);
          if (event.key === "ArrowRight") switchVideo(1);
        }}
        className={styles.dialog}
      >
        <div className="flex items-center justify-between pb-2">
          {active && (
            <a
              href={`https://www.youtube.com/shorts/${active.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 py-2 text-sm font-medium hover:underline"
            >
              Open on YouTube <ArrowUpRight size={16} />
            </a>
          )}
          <button
            type="button"
            aria-label="Close video"
            onClick={() => dialog.current?.close()}
            className={styles.control}
          >
            <X size={20} />
          </button>
        </div>
        {active && (
          <>
            <iframe
              key={active.id}
              className={styles.player}
              src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&playsinline=1&rel=0`}
              title={active.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
            <div className="flex items-center justify-between gap-3 pt-3">
              <button type="button" aria-label="Previous video" onClick={() => switchVideo(-1)} className={styles.control}>
                <ArrowLeft size={19} />
              </button>
              <span aria-live="polite" className="line-clamp-2 text-center text-sm leading-snug font-medium text-balance">
                {active.title}
              </span>
              <button type="button" aria-label="Next video" onClick={() => switchVideo(1)} className={styles.control}>
                <ArrowRight size={19} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}

// YouTube provides three portrait stills per Short. Only fetch the other
// two after a deliberate hover, keeping the player out of the carousel.
function ShortPreview({ id }: { id: string }) {
  const [hovering, setHovering] = useState(false);
  const [preview, setPreview] = useState(false);
  const base = `https://i.ytimg.com/vi/${id}`;

  useEffect(() => {
    if (!hovering) return;
    const timeout = setTimeout(() => setPreview(true), 250);
    return () => clearTimeout(timeout);
  }, [hovering]);

  return (
    <span
      aria-hidden
      className={styles.cover}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
          setHovering(true);
        }
      }}
      onPointerLeave={() => {
        setHovering(false);
        setPreview(false);
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${base}/oar2.jpg`}
        alt=""
        loading="lazy"
        onError={(event) => {
          if (!event.currentTarget.src.endsWith("hqdefault.jpg")) {
            event.currentTarget.src = `${base}/hqdefault.jpg`;
          }
        }}
        className="size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
      />
      {preview && [3, 1].map((frame) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={frame}
          src={`${base}/oar${frame}.jpg`}
          alt=""
          className={styles.frame}
          onError={(event) => { event.currentTarget.hidden = true; }}
        />
      ))}
      <span className="absolute bottom-2.5 left-2.5 grid size-9 place-items-center rounded-full border border-white/50 bg-ink/60 text-white shadow-sm backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-ink sm:bottom-4 sm:left-4 sm:size-11">
        <Play size={16} fill="currentColor" className="ml-0.5 size-3.5 sm:size-4" />
      </span>
    </span>
  );
}
