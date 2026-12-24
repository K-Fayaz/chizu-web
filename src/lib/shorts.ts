export type Short = { id: string; title: string };

// The channel's Shorts playlist excludes regular uploads.
const feedUrl =
  "https://www.youtube.com/feeds/videos.xml?playlist_id=UUSHZtTiSctrHOCxRXpVL4fO9Q";
const tutorialId = "71XdkWbHi9c";

const fallback: Short[] = [
  { id: "Nqvu6tEuUQg", title: "Countries split in two" },
  { id: "y7vxxKb5PAo", title: "Beaches in landlocked countries" },
  { id: "d7QY6BeYNY0", title: "Borders that almost touch" },
  { id: "9nfGu5ERXsM", title: "Who’s most at risk if the dollar falls?" },
  { id: "iUXwzcwhVzw", title: "Who’s most at risk in a world war?" },
  { id: "Ujc7f8Zr1fc", title: "India’s next decade of growth" },
  { id: "9do_hinaSAk", title: "U.S. laws that sound made up" },
  { id: "rBkfrwjgfh8", title: "The world’s most extreme countries" },
];

const captions = new Map(fallback.map(({ id, title }) => [id, title]));

function galleryTitle(title: string) {
  return title
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+#[\p{L}\p{N}_]+/gu, "")
    .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

export async function getLatestShorts(): Promise<Short[]> {
  try {
    const response = await fetch(feedUrl, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error(`YouTube returned ${response.status}`);

    const xml = await response.text();
    const shorts: Short[] = [];
    for (const [entry] of xml.matchAll(/<entry>[\s\S]*?<\/entry>/g)) {
      const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
      if (!id || id === tutorialId) continue;
      const title = captions.get(id) ?? galleryTitle(entry.match(/<title>([^<]+)<\/title>/)?.[1] ?? "");
      if (!title || shorts.some((short) => short.id === id)) continue;
      shorts.push({ id, title });
      if (shorts.length === 8) return shorts;
    }
    throw new Error("Incomplete YouTube Shorts feed");
  } catch (error) {
    console.warn("Using saved Chizu Shorts", error);
    return fallback;
  }
}
