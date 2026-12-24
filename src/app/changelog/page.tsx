import type { Metadata } from "next";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/changelog" },
  title: "Changelog — Chizu",
  description: "Every update to Chizu, from day one.",
};

type Entry = {
  version: string;
  date: string;
  latest?: boolean;
  description: string;
  features: string[];
  changes?: string[];
  fixes?: string[];
};

// Newest first, with one sentence per feature.
const entries: Entry[] = [
  {
    version: "0.0.4",
    date: "December 22, 2026",
    latest: true,
    description: "Rotate and tilt the map, undo timeline edits, and export at up to 60 fps.",
    features: [
      "Rotate and tilt the map, save the angle in camera keyframes, and double right-click to return to a flat, north-up view.",
      "Edit a camera keyframe in place or duplicate it before or after its original time.",
      "Undo and redo edits to camera keyframes, animation blocks, highlight styles, and timeline tracks.",
      "Preview at up to 60 fps and choose 30 or 60 fps for MP4 exports on Free and Pro.",
      "Get all Pro features for seven days with a one-time $2 Pro Weekly Pass.",
    ],
    changes: [
      "Drag a camera keyframe past others. The playhead follows it, and the other keyframes stay at their original times.",
      "Pause the camera by placing two identical keyframes. Existing Hold blocks keep their timing.",
      "Choose Weekly Pass, Pro Monthly, or Free after sign-in. Each paid choice opens its own checkout page, and the account menu shows your active plan.",
    ],
    fixes: [
      "The timeline offers Edit keyframe when a keyframe already exists at the playhead, so you can avoid overwriting its saved view.",
      "Clicking a region selects the area under your pointer when the map is rotated and tilted.",
      "Terrain tiles load into the visible corners of rotated and tilted maps.",
    ],
  },
  {
    version: "0.0.3",
    date: "December 16, 2026",
    description: "Start for free and bring highlights and borders to life.",
    features: [
      "Fade in a highlight, wipe across a region, spread colour from the centre or reveal it in two halves.",
      "Trace a border clockwise or anticlockwise, on its own or over a highlight.",
      "Adjust the timing and easing of each animation, then preview it without moving the playhead.",
      "Choose your video quality and check the exact dimensions before exporting.",
    ],
    changes: [
      "Free includes all editing tools and space for three saved projects on this computer.",
      "Export as often as you like on Free at 480p with a Chizu watermark, up to 45 seconds per video including audio.",
      "Pro removes the project and duration limits and lets you export at 480p or 1080p without a watermark.",
    ],
  },
  {
    version: "0.0.2",
    date: "December 13, 2026",
    description: "More control over your camera, timeline and highlights.",
    features: [
      "Pick a Political or Terrain map for each project.",
      "Set camera keyframes to move the map exactly how you want.",
      "Arrange your scenes on multiple timeline tracks.",
      "Drag the end of a scene to change how long it lasts.",
      "Add a border to a highlight, in your own colour and width.",
      "Resize the timeline to give the map or your scenes more room.",
    ],
    changes: [
      "Highlighting a place no longer moves the camera. Use keyframes for that, which also replace Pan and Start from world view.",
      "A highlight now stays for exactly the duration you set.",
      "On the Terrain map, highlights are see-through so the land shows underneath.",
    ],
  },
  {
    version: "0.0.1",
    date: "December 2, 2026",
    description: "The first public release of Chizu.",
    features: [
      "Animate stories across a world map of countries and states.",
      "Highlight places with colours, flags or your own images.",
      "Smooth camera flights, pans and zooms between scenes.",
      "Add narration or music and time your scenes to it.",
      "Export MP4 videos in 9:16 or 16:9.",
      "Available for Windows and Linux, with automatic updates.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-3xl px-6 pt-16 pb-20">
          <h1 className="text-4xl font-semibold tracking-tight text-[#16140f]">
            Changelog
          </h1>
          <p className="mt-2 text-[#16140f]/60">
            Every update to Chizu, from day one.
          </p>

          <div className="mt-10 space-y-6">
            {entries.map((entry) => (
              <div
                key={entry.version}
                className={
                  entry.latest
                    ? "rounded-2xl border-2 border-brand bg-white p-8"
                    : "rounded-2xl border border-black/10 bg-white p-8"
                }
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xl font-bold tracking-tight text-[#16140f]">
                    {entry.version}
                  </span>
                  {entry.latest && (
                    <span className="rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-white">
                      LATEST
                    </span>
                  )}
                  <span className="text-sm text-[#16140f]/40">
                    {entry.date}
                  </span>
                </div>

                <p className="mt-4 text-sm text-[#16140f]/70">
                  {entry.description}
                </p>

                {[
                  { title: "FEATURES", items: entry.features },
                  { title: "CHANGES", items: entry.changes },
                  { title: "FIXES", items: entry.fixes },
                ].map(
                  ({ title, items }) =>
                    items && (
                      <div key={title}>
                        <p className="mt-6 text-xs font-semibold tracking-[0.15em] text-[#16140f]/40">
                          {title}
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {items.map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                              <span className="text-sm text-[#16140f]/70">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ),
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
