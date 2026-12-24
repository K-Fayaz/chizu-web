import Link from "next/link";
import { ChevronRight, Download } from "lucide-react";
import { JsonLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import Image from "next/image";
import { Snapshot } from "./Snapshot";
import { Demo } from "./Demo";
import styles from "./guide.module.css";

const title =
  "How to Highlight a Country on a Map Video (Step by Step) — Chizu";
const description =
  "Highlight any country on an animated map video: pick a color or flag, add a fade or wipe reveal, and export an MP4 for YouTube, Shorts or TikTok.";
const url = "/guides/highlight-country-map-video";
export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: SITE_NAME,
    type: "article",
    images: ["/add-scenes.webp"],
  },
  twitter: {
    title,
    description,
    card: "summary_large_image",
    images: ["/add-scenes.webp"],
  },
};

const chapters = [
  ["format", "Choose your format"],
  ["camera", "Frame the map"],
  ["highlight", "Add a highlight"],
  ["fill", "Choose a fill"],
  ["reveal", "Animate the reveal"],
  ["countries", "Add more countries"],
  ["audio", "Sync your voiceover"],
  ["export", "Export your video"],
  ["tips", "Tips"],
  ["faq", "FAQ"],
];

function Contents() {
  return (
    <nav
      aria-label="On this page"
      className="grid gap-1 text-[15px] font-semibold text-ink/80"
    >
      {chapters.map(([id, label], i) => (
        <a
          key={id}
          href={"#" + id}
          className="rounded-lg px-3 py-2 hover:bg-brand/10 hover:text-brand"
        >
          {i < 8 && <span className="mr-3 text-brand">0{i + 1}</span>}
          {label}
        </a>
      ))}
    </nav>
  );
}

export default function HighlightGuide() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "How to highlight a country on a map video",
          description,
          mainEntityOfPage: SITE_URL + url,
          image: SITE_URL + "/add-scenes.webp",
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        }}
      />
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_245px] lg:gap-20">
        <article className="min-w-0">
          <header className="mb-7">
            <div className="mb-5 flex items-center gap-2 text-sm font-bold text-brand">
              <Link href="/guides" className="hover:underline">
                Guides
              </Link>
              <ChevronRight size={15} /> Beginner · 8 steps
            </div>
            <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-extrabold tracking-[-0.04em] text-balance">
              How to highlight a country on a map video
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">
              Fill a country with its flag, a solid color or your own image. In
              about two minutes, you can animate the reveal in Chizu and export
              an MP4 for YouTube, Shorts or TikTok.
            </p>
          </header>
          <Image
            src="/add-scenes.webp"
            width={960}
            height={540}
            className="w-full rounded-2xl"
            alt="Switzerland and Italy highlighted with their flags on a terrain map"
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 763px"
          />
          <details className="mt-6 rounded-xl border border-ink/10 p-4 lg:hidden">
            <summary className="cursor-pointer font-bold">On this page</summary>
            <Contents />
          </details>
          <div className={styles.body}>
            <h2>What you’ll need</h2>
            <p>
              <Link href="/download">Download Chizu free</Link> for Windows
              10/11 or Linux. If you want to sync your map to narration, have
              your voiceover ready.
            </p>
            <p>
              Free exports are 480p, up to 45 seconds long, with a small
              watermark. Pro removes the watermark and adds 1080p.
            </p>
            <h2 id={chapters[0][0]}>
              <span>1</span>Create a project and choose your format
            </h2>
            <p>
              Click <strong>New project</strong>, enter a name and click{" "}
              <strong>Next</strong>. Choose <strong>Terrain</strong> for the
              look in the example above, or <strong>Political</strong> for
              bright country colors. Click <strong>Create</strong>. You can
              change the style later.
            </p>
            <p>
              Choose your <strong>Export aspect ratio</strong>. The dimensions
              below are for 1080p exports.
            </p>
            <ul>
              <li>
                <strong>9:16</strong> (1080 × 1920) for YouTube Shorts, TikTok
                and Instagram Reels
              </li>
              <li>
                <strong>16:9</strong> (1920 × 1080) for regular YouTube videos
              </li>
            </ul>
            <p>
              Choose this first, because it decides how much of the map fits in
              the frame.
            </p>
            <Snapshot
              file="select-aspect-ratio"
              crop={[275, 18, 365, 131]}
              marks={[
                [
                  414,
                  55,
                  466,
                  65,
                  "Pick 9:16 for vertical video or 16:9 for widescreen.",
                ],
                [414, 112, 466, 127, "Choose Terrain under Map style."],
              ]}
            />
            <h2 id={chapters[1][0]}>
              <span>2</span>Frame the map with a camera keyframe
            </h2>
            <p>
              The camera decides what the viewer sees. Pan and zoom the map
              until the country you want sits nicely in the frame. Leave some
              space around it, because a country that touches the edges of the
              screen looks cramped.
            </p>
            <p>
              Then click <strong>+ Add key frame</strong> on the timeline. The
              first keyframe starts at 0:00.
            </p>
            <p>
              Want the camera to fly in from somewhere else first? Frame a wider
              view at 0:00, move the playhead forward a few seconds, frame the
              country, and add a second keyframe. Chizu moves the camera between
              keyframes automatically.
            </p>
            <Snapshot
              file="import-audio"
              crop={[0, 20, 435, 180]}
              marks={[
                [84, 46, 110, 82, "Click + Add key frame to save this view."],
                [
                  293,
                  144,
                  244,
                  170,
                  "Each diamond marks a saved camera position.",
                ],
              ]}
            />
            <h2 id={chapters[2][0]}>
              <span>3</span>Add a highlight
            </h2>
            <p>In the panel to the right of the map, follow these steps.</p>
            <ol>
              <li>
                Set <strong>Animation</strong> to <strong>Highlight</strong>.
              </li>
              <li>
                In <strong>Entity</strong>, search for the country and pick it
                from the list. States and provinces work too.
              </li>
              <li>
                Set <strong>Highlight duration (seconds)</strong>, which is how
                long the country stays highlighted.
              </li>
            </ol>
            <p>
              The country lights up on the map straight away, so you can see the
              result before adding it.
            </p>
            <Snapshot
              file="select-aspect-ratio"
              crop={[291, 140, 349, 145]}
              marks={[
                [410, 160, 466, 174, "Select Highlight."],
                [410, 205, 466, 220, "Search for the country under Entity."],
                [410, 250, 466, 266, "Enter the duration in seconds."],
              ]}
            />
            <h2 id={chapters[3][0]}>
              <span>4</span>Choose how it looks
            </h2>
            <p>
              This is where your video gets its style. You have three options
              for the fill.
            </p>
            <p>
              <strong>A solid color.</strong> Use{" "}
              <strong>Highlight color</strong> to pick any color, or type a hex
              code to match your channel’s branding. Strong, saturated colors
              read best on a phone screen.
            </p>
            <p>
              <strong>The country’s flag.</strong> Search in{" "}
              <strong>Flags</strong> and click a flag to fill the country with
              it. If the flag’s main symbol gets cut off by the country’s shape,
              use <strong>Flag position</strong> to slide it horizontally or
              vertically until it sits well.
            </p>
            <p>
              <strong>Your own image.</strong> Click{" "}
              <strong>Upload Image</strong> to fill the country with any
              picture, such as a landmark, a texture or a portrait. Use{" "}
              <strong>Image position</strong> and <strong>Scale</strong> to
              frame it.
            </p>
            <p>
              You can also turn on <strong>Add border</strong> to outline the
              country, and set the border’s color and width. A thin white or
              dark border helps the country stand out against neighbors with
              similar colors.
            </p>
            <p>
              <strong>Try it on Switzerland.</strong> Switch between a color and
              the Swiss flag, then replay the reveal.
            </p>
            <Demo />
            <h2 id={chapters[4][0]}>
              <span>5</span>Add a reveal animation
            </h2>
            <p>
              A country that just appears looks flat. Choose an effect under{" "}
              <strong>Paint animation</strong>.
            </p>
            <ul>
              <li>
                <strong>Fade in</strong>: soft and simple. It works with almost
                anything.
              </li>
              <li>
                <strong>Directional wipe</strong>: paints across the country
                left to right, right to left, top to bottom or bottom to top.
                Good for showing movement, such as an army advancing or a trade
                route spreading.
              </li>
              <li>
                <strong>Radial fill</strong>: grows outward from the center.
                Good for “this is where it started”.
              </li>
              <li>
                <strong>Split reveal</strong>: opens from the middle. A dramatic
                choice for a big reveal.
              </li>
            </ul>
            <p>
              Set <strong>Animation duration</strong> to control how fast the
              reveal plays, and pick <strong>Easing</strong>.{" "}
              <strong>Ease in out</strong> feels smooth and natural, while{" "}
              <strong>Linear</strong> feels mechanical.
            </p>
            <p>
              Then click <strong>Add to Timeline</strong>.
            </p>
            <Snapshot
              file="europe"
              crop={[344, 215, 296, 124]}
              marks={[
                [
                  454,
                  234,
                  504,
                  242,
                  "Choose Radial fill to reveal the country from the center.",
                ],
                [454, 289, 504, 302, "Select Ease in out."],
                [
                  454,
                  324,
                  504,
                  324,
                  "Click Preview animation to check the timing.",
                ],
              ]}
            />
            <h2 id={chapters[5][0]}>
              <span>6</span>Highlight more countries (optional)
            </h2>
            <p>
              Repeat steps 3 to 5 for each country. Each highlight is its own
              scene on the timeline, so you can combine them in several ways.
            </p>
            <ul>
              <li>
                show countries one after another, such as “first France, then
                Spain, then Portugal”
              </li>
              <li>
                drag a scene’s edge on the timeline to change how long it lasts
              </li>
              <li>
                add tracks above or below to show several highlights at once
              </li>
            </ul>
            <p>
              A common pattern for comparison videos is two countries in
              contrasting colors, revealed a second apart.
            </p>
            <p>
              To draw just the outline, set <strong>Animation</strong> to{" "}
              <strong>Border animation</strong> to trace its outline clockwise
              or counterclockwise. It’s good for “where exactly is the border”
              videos.
            </p>
            <Snapshot
              file="europe"
              crop={[0, 300, 401, 138]}
              marks={[
                [
                  172,
                  321,
                  126,
                  319,
                  "Click + Add track to layer another highlight.",
                ],
                [
                  365,
                  359,
                  334,
                  381,
                  "Drag the right edge to adjust when a highlight ends.",
                ],
              ]}
            />
            <h2 id={chapters[6][0]}>
              <span>7</span>Time it to your voiceover
            </h2>
            <p>
              If your video has narration, add your audio track. The waveform
              appears on the timeline under the scenes, so you can see where
              each sentence starts.
            </p>
            <p>
              Line each highlight up with the moment you say the country’s name.
              The reveal should start just as the word begins, not after it.
              Viewers’ eyes go to the map when they hear the name.
            </p>
            <Snapshot
              file="import-audio"
              crop={[0, 148, 532, 212]}
              marks={[
                [
                  84,
                  236,
                  141,
                  219,
                  "Drag the highlight block to the start of the country’s name.",
                ],
                [
                  77,
                  291,
                  145,
                  323,
                  "Use the waveform to locate the first sound.",
                ],
              ]}
            />
            <h2 id={chapters[7][0]}>
              <span>8</span>Export
            </h2>
            <p>
              Press play to preview, then click <strong>Export</strong>. Choose
              the resolution and frame rate.
            </p>
            <ul>
              <li>
                <strong>Resolution</strong>: 480p on the free plan, or 1080p
                with Pro
              </li>
              <li>
                <strong>Frame rate</strong>: 30 or 60 fps. 60 fps makes camera
                moves look smoother. 30 fps is fine for mostly static shots.
              </li>
            </ul>
            <p>
              Chizu saves an MP4 you can upload directly to YouTube, TikTok or
              Instagram.
            </p>
            <Snapshot
              file="import-audio"
              crop={[0, 10, 406, 124]}
              marks={[
                [76, 40, 40, 81, "Press Play to preview the sequence."],
                [291, 40, 341, 81, "Click the download icon to open Export."],
              ]}
            />
            <h2 id={chapters[8][0]}>Tips for highlights that look good</h2>
            <ul>
              <li>
                <strong>Small countries need a closer camera.</strong> Zoom in
                more for places like Luxembourg or Singapore, or the highlight
                will be a few pixels on a phone.
              </li>
              <li>
                <strong>Check contrast against the map style.</strong> A green
                highlight on a green map style disappears. If it’s hard to see
                in the editor, it will be worse on a phone.
              </li>
              <li>
                <strong>Don’t fill too many countries at once.</strong> Three or
                four is usually the most a viewer can follow in a Short.
              </li>
              <li>
                <strong>Give the reveal time to finish.</strong> If the
                highlight lasts 3 seconds, a reveal of about 0.5–1 second leaves
                time for the viewer to register it.
              </li>
            </ul>
            <h2 id={chapters[9][0]}>FAQ</h2>
            <details>
              <summary>
                <strong>
                  Can I highlight states or provinces, not just countries?
                </strong>
              </summary>
              <p>Yes. The search covers states as well as countries.</p>
            </details>
            <details>
              <summary>
                <strong>Can I fill a country with its flag?</strong>
              </summary>
              <p>
                Yes. Pick any flag in the Flags section and adjust its position
                inside the country’s shape.
              </p>
            </details>
            <details>
              <summary>
                <strong>Is Chizu free?</strong>
              </summary>
              <p>
                You can download it and use every editing tool for free. Free
                exports are 480p, up to 45 seconds, with a watermark. Pro
                removes the watermark and adds 1080p export.
              </p>
            </details>
            <details>
              <summary>
                <strong>Does it work on Mac?</strong>
              </summary>
              <p>
                Not yet. Chizu runs on Windows 10/11 and Linux, and macOS
                support is planned.
              </p>
            </details>
          </div>
          <div className="mt-12 rounded-2xl bg-ink p-8 text-white">
            <h2 className="text-2xl font-extrabold">
              Make your first highlighted map video
            </h2>
            <Link
              href="/download"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-bold text-ink hover:bg-cream"
            >
              <Download size={18} />
              Download Chizu free
            </Link>
          </div>
        </article>
        <aside className="sticky top-28 hidden border-l border-ink/10 pl-5 lg:block">
          <p className="mb-3 px-3 text-xs font-extrabold tracking-widest uppercase">
            On this page
          </p>
          <Contents />
        </aside>
      </div>
    </>
  );
}
