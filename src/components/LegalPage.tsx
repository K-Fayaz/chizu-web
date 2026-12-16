import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { SUPPORT_EMAIL } from "@/lib/site";

export const LEGAL_UPDATED = "December 14, 2026";

// Shared shell for the plain-text pages (Privacy, Terms, Refunds, Contact).
export function LegalPage({
  title,
  intro,
  updated = true,
  children,
}: {
  title: string;
  intro?: string;
  updated?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1 bg-white">
        <div className="mx-auto max-w-3xl px-6 pt-16 pb-20">
          <h1 className="text-4xl font-semibold tracking-tight text-[#16140f]">{title}</h1>
          {updated && <p className="mt-2 text-sm text-[#16140f]/50">Last updated {LEGAL_UPDATED}</p>}
          {intro && <p className="mt-6 text-[#16140f]/70">{intro}</p>}
          <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#16140f]/75">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-[#16140f]">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

export function SupportLink() {
  return (
    <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-brand hover:underline">
      {SUPPORT_EMAIL}
    </a>
  );
}
