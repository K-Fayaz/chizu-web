"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";

const VIDEO_ID = "dhCZGSITB2g";

// "Watch video" button that plays the demo in a modal on the same page.
// Uses a native <dialog>, so Escape, focus trapping and the backdrop come for
// free. The iframe only exists while the modal is open, which also stops the
// video when it closes.
export function WatchVideoButton({ className }: { className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        <Play className="h-4 w-4 text-coral" fill="currentColor" />
        Watch video
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Chizu demo video"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          // A click on the backdrop lands on the dialog element itself.
          if (event.target === dialogRef.current) setOpen(false);
        }}
        className="m-auto w-[min(92vw,64rem)] max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close video"
            className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black shadow-2xl">
            {open && (
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
                title="Chizu demo video"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
