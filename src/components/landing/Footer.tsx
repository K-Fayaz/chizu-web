import Link from "next/link";
import { SUPPORT_EMAIL } from "@/lib/site";
import { Logo } from "./Logo";

type FooterLink = { label: string; href: string };

const productLinks: FooterLink[] = [
  { label: "Examples", href: "/#examples" },
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

const companyLinks: FooterLink[] = [
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Refunds", href: "/refund" },
];

const moreLinks: FooterLink[] = [
  { label: "Guides", href: "/guides" },
  { label: "Changelog", href: "/changelog" },
  { label: "Download", href: "/download" },
];

export function Footer() {
  return (
    <footer className="bg-ink pt-14">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-3 gap-x-3 gap-y-10 pb-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-3 md:col-span-1">
            <Link href="/" aria-label="Chizu home" className="inline-block">
              <Logo light />
            </Link>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-4 block text-sm text-white/70 transition hover:text-white"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>

          <FooterColumn title="Product" links={productLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="More" links={moreLinks} />
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/65 sm:flex-row">
          <p>© 2026 Chizu. Maps for better stories.</p>
          <p>Not affiliated with any mapping provider.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-sm text-white/70 transition hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
