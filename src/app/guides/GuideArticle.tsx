import Link from "next/link";
import { ChevronRight, Download } from "lucide-react";
import { JsonLd } from "@/lib/jsonld";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { type Guide, guidePath } from "@/lib/guides";
import styles from "./guide.module.css";

export function guideMetadata(guide: Guide) {
  const { title, description, image } = guide;
  const url = guidePath(guide.slug);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "article",
      images: [image],
    },
    twitter: {
      title,
      description,
      card: "summary_large_image",
      images: [image],
    },
  };
}

function Contents({ chapters }: { chapters: string[][] }) {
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
          {i < chapters.length - 2 && (
            <span className="mr-3 text-brand">0{i + 1}</span>
          )}
          {label}
        </a>
      ))}
    </nav>
  );
}

export function GuideArticle({
  guide,
  chapters,
  intro,
  hero,
  action,
  children,
}: {
  guide: Guide;
  chapters: string[][];
  intro: string;
  hero: React.ReactNode;
  action: string;
  children: React.ReactNode;
}) {
  const { description, image } = guide;
  const url = guidePath(guide.slug);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.heading,
          description,
          mainEntityOfPage: SITE_URL + url,
          image: SITE_URL + image,
          datePublished: guide.published,
          dateModified: guide.updated,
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
              <ChevronRight size={15} /> {guide.label}
            </div>
            <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] font-extrabold tracking-[-0.04em] text-balance">
              {guide.heading}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/80">{intro}</p>
          </header>
          {hero}
          <details className="mt-6 rounded-xl border border-ink/10 p-4 lg:hidden">
            <summary className="cursor-pointer font-bold">On this page</summary>
            <Contents chapters={chapters} />
          </details>
          <div className={styles.body}>{children}</div>
          <div className="mt-12 rounded-2xl bg-ink p-8 text-white">
            <h2 className="text-2xl font-extrabold">{action}</h2>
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
          <Contents chapters={chapters} />
        </aside>
      </div>
    </>
  );
}
