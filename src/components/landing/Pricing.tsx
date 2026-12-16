import Link from "next/link";
import { PricingCard } from "./PricingCard";
import { Eyebrow } from "./Scenery";

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-14 py-16" style={{ fontFamily: "var(--font-nunito, system-ui), system-ui, sans-serif" }}>
      <div className="mx-auto max-w-5xl px-6 text-center">
        <Eyebrow>PRICING</Eyebrow>
        <h2 className="mt-4 text-4xl font-black tracking-tight text-foreground sm:text-5xl">
          Start free. <span className="text-brand">Go Pro for Full HD.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg font-medium text-foreground/70">
          Both plans include every map style and animation, custom images, flags and audio.
          Export vertical or landscape videos at 30 fps on Windows and Linux.
        </p>
        <div className="mx-auto mt-10 grid max-w-md gap-6 md:max-w-none md:grid-cols-2">
          <PricingCard plan="free" cta={
            <Link href="/download" className="mt-4 block rounded-full bg-brand/10 px-5 py-3.5 text-center font-extrabold text-brand transition hover:bg-brand/20">
              Download free
            </Link>
          } />
          <PricingCard
            plan="pro"
            cta={
              <Link href="/dashboard" className="mt-4 block rounded-full bg-brand px-5 py-3.5 text-center font-extrabold text-white shadow-lg shadow-brand/25 transition hover:bg-brand-dark">
                Upgrade to Pro
              </Link>
            }
          />
        </div>
        <p className="mt-7 text-sm text-foreground/70">
          You can request a refund within 14 days of your first Pro payment.{" "}
          <Link href="/refund" className="font-bold text-brand hover:underline">Refund policy</Link>
        </p>
      </div>
    </section>
  );
}
