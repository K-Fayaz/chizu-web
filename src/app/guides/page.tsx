import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const title = "Animated map video guides — Chizu";
const description =
  "Learn how to make animated maps in Chizu with step-by-step guides, annotated screenshots and interactive examples.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/guides" },
  openGraph: { title, description, url: "/guides" },
  twitter: { title, description, card: "summary_large_image" },
};

export default function Guides() {
  return (
    <>
      <h1 className="text-5xl font-extrabold tracking-tight">Chizu guides</h1>
      <Link
        href="/guides/highlight-country-map-video"
        className="group mt-10 grid items-center overflow-hidden rounded-3xl border border-ink/10 bg-white transition hover:shadow-lg md:grid-cols-2"
      >
        <Image
          src="/add-scenes.webp"
          width={960}
          height={540}
          alt="Switzerland and Italy filled with their flags"
          className="h-full w-full object-cover"
        />
        <div className="p-7 lg:p-12">
          <p className="text-sm font-bold text-brand">Beginner · 8 steps</p>
          <h2 className="my-4 text-3xl font-extrabold tracking-tight">
            How to highlight a country on a map video
          </h2>
          <p>
            Try different fills and reveal animations, then time the highlight
            to your narration and export an MP4.
          </p>
          <span className="mt-6 flex items-center gap-2 font-bold text-brand">
            Read guide <ArrowRight size={18} />
          </span>
        </div>
      </Link>
    </>
  );
}
