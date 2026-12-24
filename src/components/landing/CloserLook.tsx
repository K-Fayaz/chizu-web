"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize, Minimize, Pause, Play } from "lucide-react";
import { formatTime, usePreviewPlayback } from "./usePreviewPlayback";

const steps = [
  {
    title: "Choose your canvas",
    description: "Frame your map in portrait for Shorts and Reels or in widescreen for YouTube.",
    video: "/select-aspect-ratio",
  },
  {
    title: "Add your voiceover",
    description: "Import your audio and use the waveform to see exactly where each scene should start.",
    video: "/import-audio",
  },
  {
    title: "Animate the map",
    description: "Reveal each flag as you fly from the Swiss Alps to Italy. Export the result as an MP4.",
    video: "/add-scenes",
  },
];

export function CloserLook() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section id="features" className="scroll-mt-16 bg-ink text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <h2 className="text-4xl leading-[1.08] font-semibold tracking-[-0.045em] sm:text-5xl">
            From map to animated video
          </h2>
          <div className="mt-8 divide-y divide-white/15 border-y border-white/15">
            {steps.map(({ title, description }, index) => (
              <button
                type="button"
                key={title}
                aria-pressed={index === active}
                aria-controls="step-video"
                className="flex w-full cursor-pointer gap-5 py-5 text-left text-white/65 transition hover:text-white aria-pressed:text-white"
                onClick={() => setActive(index)}
              >
                <span className="mt-1.5 font-mono text-sm text-teal-300">0{index + 1}</span>
                <span>
                  <span className="text-xl font-medium tracking-tight">{title}</span>
                  {index === active && (
                    <span className="mt-2 block text-[15px] leading-relaxed text-white/70">
                      {description}
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
        <StepVideo key={step.video} step={step} />
      </div>
    </section>
  );
}

function StepVideo({ step }: { step: (typeof steps)[number] }) {
  const { videoProps, playing, togglePlayback, time, duration, seek } = usePreviewPlayback();
  const container = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    const sync = () => setFullscreen(document.fullscreenElement === container.current);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  function toggleFullscreen() {
    const video = videoProps.ref.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (fullscreen) void document.exitFullscreen().catch(() => {});
    else if (document.fullscreenEnabled) void container.current?.requestFullscreen().catch(() => {});
    else video.webkitEnterFullscreen?.();
  }

  const PlaybackIcon = playing ? Pause : Play;
  const SizeIcon = fullscreen ? Minimize : Maximize;

  return (
    <div
      ref={container}
      className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-[#081e1b] shadow-xl ring-1 ring-white/20 fullscreen:rounded-none fullscreen:bg-black"
    >
      <video
        {...videoProps}
        id="step-video"
        aria-label={step.title}
        src={`${step.video}.mp4`}
        poster={`${step.video}.webp`}
        onClick={togglePlayback}
        className="aspect-video min-h-0 w-full flex-1 cursor-pointer object-contain"
      />
      <div className="flex items-center gap-2 border-t border-white/10 px-1 sm:gap-3 sm:px-2">
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={`${playing ? "Pause" : "Play"} ${step.title}`}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg hover:text-teal-300"
        >
          <PlaybackIcon size={16} fill="currentColor" />
        </button>
        <input
          aria-label="Walkthrough time in seconds"
          type="range"
          min={0}
          max={duration}
          step={0.01}
          value={time}
          onChange={(event) => seek(event.currentTarget.valueAsNumber)}
          className="h-9 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent accent-teal-300 [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-white/25 [&::-webkit-slider-thumb]:-mt-1.5 [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-white/25"
        />
        <span className="font-mono text-xs text-white/80">
          {formatTime(time)} / {formatTime(duration)}
        </span>
        <button
          type="button"
          aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          onClick={toggleFullscreen}
          className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg hover:text-teal-300"
        >
          <SizeIcon size={17} />
        </button>
      </div>
    </div>
  );
}
