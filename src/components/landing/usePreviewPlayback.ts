"use client";

import { useEffect, useRef, useState, type SyntheticEvent } from "react";

export function usePreviewPlayback() {
  const video = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const player = video.current!;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      // The browser may have loaded metadata before hydration.
      if (Number.isFinite(player.duration)) setDuration(player.duration);
      if (!entry.isIntersecting) player.pause();
      else if (!reducedMotion.matches && !pausedByUser.current) {
        void player.play().catch(() => {});
      }
    });
    observer.observe(player);
    return () => observer.disconnect();
  }, []);

  function togglePlayback() {
    const player = video.current!;
    pausedByUser.current = !player.paused;
    if (player.paused) void player.play().catch(() => {});
    else player.pause();
  }

  function seek(seconds: number) {
    video.current!.currentTime = seconds;
    setTime(seconds);
  }

  function syncTime(event: SyntheticEvent<HTMLVideoElement>) {
    const player = event.currentTarget;
    setTime(player.currentTime);
    if (Number.isFinite(player.duration)) setDuration(player.duration);
  }

  const videoProps = {
    ref: video,
    muted: true,
    playsInline: true,
    loop: true,
    preload: "metadata" as const,
    onLoadedMetadata: syncTime,
    onTimeUpdate: syncTime,
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
  };

  return { videoProps, playing, togglePlayback, time, duration, seek };
}

export function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}
