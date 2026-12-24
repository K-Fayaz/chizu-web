"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  ["Examples", "/#examples"],
  ["Features", "/#features"],
  ["Pricing", "/#pricing"],
  ["Guides", "/guides"],
  ["Changelog", "/changelog"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-ink/8 bg-[#fafbf8]/95 backdrop-blur-md"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-3 min-[360px]:px-5 sm:h-[76px] sm:px-8">
        <Link href="/" aria-label="Chizu home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <div className="flex items-center gap-1 min-[360px]:gap-3 md:contents">
          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="navigation"
            className="order-last grid size-10 cursor-pointer place-items-center md:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav
            id="navigation"
            className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-ink/10 bg-[#fafbf8] px-6 py-3 text-[15px] font-medium text-ink/80 md:static md:flex md:flex-row md:gap-9 md:border-0 md:bg-transparent md:p-0 md:text-sm`}
          >
            {links.map(([label, href]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="py-3 transition hover:text-brand"
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link
            href="/download"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-lg bg-ink px-3 py-2.5 whitespace-nowrap sm:px-4 text-sm font-medium text-white transition hover:bg-brand-dark"
          >
            Get Chizu <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </header>
  );
}
