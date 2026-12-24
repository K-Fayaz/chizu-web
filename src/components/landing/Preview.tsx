"use client";

import { useState } from "react";
import { usePreviewPlayback, formatTime } from "./usePreviewPlayback";
import { Film, PanelsTopLeft, Pause, Play } from "lucide-react";

export function Preview() {
  const [mapOnly, setMapOnly] = useState(false);
  const { videoProps, playing, togglePlayback, time, duration, seek } = usePreviewPlayback();

  return (
    <div className="rounded-[16px] border border-ink/15 bg-white/85 p-1 shadow-[0_24px_60px_-22px_#10382d40] sm:rounded-[23px] sm:p-2">
      <button
        type="button"
        aria-label={playing ? "Pause editor preview" : "Play editor preview"}
        className="group relative grid aspect-[1440/986] w-full cursor-pointer items-center overflow-hidden rounded-[11px] bg-[#0b1f1c] sm:rounded-[15px]"
        onClick={togglePlayback}
      >
        {/* The 1120 x 630 map starts 56px below the top of the 1440 x 986 recording.
            Cropping the same video keeps both views in sync, even while paused. */}
        <span className={mapOnly ? "relative block aspect-video w-full overflow-hidden" : "block"}>
          <video
            {...videoProps}
            aria-label="Chizu map video editor animating a route across Europe"
            width="1440"
            height="986"
            className={mapOnly ? "absolute top-[-8.889%] left-0 w-[128.571%] max-w-none" : "w-full"}
            poster="/europe.webp"
            src="/europe.mp4"
          />
        </span>
        <span className="absolute right-2 bottom-2 grid size-9 place-items-center rounded-full border border-white/30 bg-ink/85 text-white transition group-hover:bg-brand sm:right-4 sm:bottom-4 sm:size-11">
          {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </span>
      </button>
      <div className="flex items-center gap-3 px-1 pt-2 pb-1 sm:gap-6 sm:px-3 sm:pt-3">
        <div role="group" aria-label="Preview mode" className="flex shrink-0 rounded-lg bg-ink/5 p-1">
          {[
            { label: "Editor", icon: PanelsTopLeft, map: false },
            { label: "Map only", icon: Film, map: true },
          ].map(({ label, icon: Icon, map }) => (
            <button
              key={label}
              type="button"
              aria-pressed={mapOnly === map}
              onClick={() => setMapOnly(map)}
              className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-xs font-medium text-ink/65 hover:text-brand aria-pressed:bg-white aria-pressed:text-brand-dark aria-pressed:shadow-sm sm:px-3 sm:text-sm"
            >
              <Icon size={16} className="hidden min-[380px]:block" />
              {label}
            </button>
          ))}
        </div>
        <input
          aria-label="Preview time in seconds"
          type="range"
          min={0}
          max={duration}
          step={0.01}
          value={time}
          onChange={(event) => seek(event.currentTarget.valueAsNumber)}
          className="h-9 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent accent-brand [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-ink/15 [&::-webkit-slider-thumb]:-mt-1.5 [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-ink/15"
        />
        <span className="hidden font-mono text-xs text-ink/65 sm:block">
          {formatTime(time)} / {formatTime(duration)}
        </span>
      </div>
    </div>
  );
}
