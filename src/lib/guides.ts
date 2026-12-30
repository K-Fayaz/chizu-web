// Single list of guides. The /guides index, sitemap.ts and each guide's
// metadata all read from here, so adding a guide means adding one entry
// (plus its page at src/app/guides/<slug>/page.tsx).
//
// `updated` must be the date the guide's content actually changed — never
// the build date. Google ignores lastmod once it learns it's unreliable.

export type Guide = {
  slug: string;
  /** <title> and og:title. */
  title: string;
  /** On-page H1, card heading and Article headline. */
  heading: string;
  /** Meta description, ideally 150–160 characters. */
  description: string;
  /** Short blurb on the /guides card. */
  summary: string;
  label: string;
  image: string;
  imageAlt: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD */
  updated: string;
};

export const guides: Guide[] = [
  {
    slug: "animate-a-route-on-a-map",
    title: "How to Animate a Route on a Map with Moving Vehicles — Chizu",
    heading: "How to animate a route on a map",
    description:
      "Draw a travel route in Chizu, add a moving 3D car, switch to a train at a checkpoint and follow the journey with the camera. Export your map video as an MP4.",
    summary:
      "Draw a trip through Switzerland, switch from car to train at a checkpoint and follow the route with the camera.",
    label: "Beginner · 8 steps",
    image: "/route/geneva-zurich.webp",
    imageAlt: "A blue train on the orange route from Geneva to Zurich in Chizu’s Terrain view",
    published: "2026-12-29",
    updated: "2026-12-29",
  },
  {
    slug: "highlight-country-map-video",
    title: "How to Highlight a Country on a Map Video (Step by Step) — Chizu",
    heading: "How to highlight a country on a map video",
    description:
      "Highlight any country on an animated map video: pick a color or flag, add a fade or wipe reveal, and export an MP4 for YouTube, Shorts or TikTok.",
    summary:
      "Try different fills and reveal animations, then time the highlight to your narration and export an MP4.",
    label: "Beginner · 8 steps",
    image: "/add-scenes.webp",
    imageAlt: "Switzerland and Italy filled with their flags",
    published: "2026-12-24",
    updated: "2026-12-24",
  },
];

export const guidePath = (slug: string) => `/guides/${slug}`;

export function getGuide(slug: string): Guide {
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) throw new Error(`Unknown guide: ${slug}`);
  return guide;
}
