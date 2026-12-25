import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guidePath, guides } from "@/lib/guides";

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
      <div className="mt-10 grid gap-8">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={guidePath(guide.slug)}
            className="group grid items-center overflow-hidden rounded-3xl border border-ink/10 bg-white transition hover:shadow-lg md:grid-cols-2"
          >
            <Image
              src={guide.image}
              width={960}
              height={540}
              alt={guide.imageAlt}
              className="h-full w-full object-cover"
            />
            <div className="p-7 lg:p-12">
              <p className="text-sm font-bold text-brand">{guide.label}</p>
              <h2 className="my-4 text-3xl font-extrabold tracking-tight">{guide.heading}</h2>
              <p>{guide.summary}</p>
              <span className="mt-6 flex items-center gap-2 font-bold text-brand">
                Read guide <ArrowRight size={18} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
