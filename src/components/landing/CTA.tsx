import Image from "next/image";
import Link from "next/link";
import { Download, Globe2 } from "lucide-react";

function Stamp() {
  return (
    <div aria-hidden className="relative h-48 w-64 shrink-0 scale-90 sm:scale-100">
      <div className="absolute right-3 -top-2 rotate-[9deg] drop-shadow-[0_8px_10px_#0e3d3526]">
        <div
          className="bg-[#fffdf2] p-3"
          style={{
            mask: "radial-gradient(circle at 5px 5px, #000 4.8px, transparent 5px) 0 0/10px 10px, linear-gradient(#000 0 0) center/calc(100% - 10px) calc(100% - 10px) no-repeat",
          }}
        >
          <div className="flex h-[176px] w-[146px] flex-col items-center justify-between border border-ink/30 bg-[#b8ded4] bg-[url(/contours.svg)] bg-cover px-2 py-2 text-brand-dark">
            <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[.16em] uppercase">
              Chizu <Globe2 size={15} strokeWidth={1.5} />
            </div>
            <Image src="/chizu-mascot.png" alt="" width={126} height={105} className="h-auto w-full" />
            <span className="font-mono text-[10px] tracking-[.14em] uppercase">Maps in motion</span>
          </div>
        </div>
      </div>
      <svg
        className="absolute -left-2 bottom-1 w-44 -rotate-12 text-ink/75"
        viewBox="0 0 176 100"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="50" cy="50" r="47" strokeWidth="2" />
        <circle cx="50" cy="50" r="42" />
        <path d="M13 34H87M13 66H87" />
        <g
          fill="currentColor"
          stroke="none"
          textAnchor="middle"
          fontFamily="var(--font-geist-mono), monospace"
          fontSize="10"
          letterSpacing="1.5"
        >
          <text x="50" y="28">
            TYO
          </text>
          <text x="50" y="79">
            SFO
          </text>
          <text x="50" y="55" fontSize="13" fontWeight="600">
            AIR MAIL
          </text>
        </g>
        {[34, 44, 54, 64].map((y) => (
          <path key={y} d={`M101 ${y} q18 -10 36 0 t36 0`} strokeWidth="1.5" />
        ))}
      </svg>
    </div>
  );
}

export function CTA() {
  return (
    <section className="bg-[#e7f3ed] bg-[url(/contours.svg)] bg-center bg-no-repeat px-5 py-16 [background-size:cover] sm:py-20">
      <div className="mx-auto flex max-w-4xl flex-col-reverse items-center justify-between gap-10 text-center md:flex-row md:text-left">
        <div>
          <h2 className="text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">
            Where to{" "}
            <em className="font-[family-name:var(--font-display)] text-[1.16em] leading-none font-normal tracking-[-0.02em] text-brand">
              next?
            </em>
          </h2>
          <p className="mt-4 max-w-sm text-lg text-balance text-ink/70">
            Make your first map video for free on Windows or Linux. No credit card required.
          </p>
          <Link
            href="/download"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-[10px] bg-brand px-6 py-3.5 font-semibold text-white shadow-sm transition hover:bg-brand-dark"
          >
            <Download size={18} /> Download free
          </Link>
        </div>
        <Stamp />
      </div>
    </section>
  );
}
