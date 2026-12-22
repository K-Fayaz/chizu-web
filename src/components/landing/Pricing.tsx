import Link from "next/link";
import { PricingCard } from "./PricingCard";
import { getAvailableProPlans, PRO_PLANS } from "@/lib/dodo/pricing";
import { Eyebrow } from "./Scenery";

export function Pricing() {
  const availablePlans = getAvailableProPlans();
  return (
    <section id="pricing" className="scroll-mt-14 py-16" style={{ fontFamily: "var(--font-nunito, system-ui), system-ui, sans-serif" }}>
      <div className="mx-auto max-w-6xl px-6 text-center">
        <Eyebrow>PRICING</Eyebrow>
        <h2 className="mt-4 text-4xl font-black tracking-tight text-foreground sm:text-5xl">
          Start free. <span className="text-brand">Go Pro for Full HD.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg font-medium text-foreground/70">
          All plans include every map style and animation, custom images, flags and audio.
          Export vertical or landscape videos at 30 fps on Windows and Linux.
        </p>
        <div className="mx-auto mt-10 grid max-w-md gap-8 lg:max-w-none lg:grid-cols-3 xl:gap-10">
          <PricingCard plan="free" cta={
            <Link href="/download" className="mt-4 block rounded-full bg-brand/10 px-5 py-3.5 text-center font-extrabold text-brand transition hover:bg-brand/20">
              Download free
            </Link>
          } />
          {(["weekly", "monthly"] as const).map((plan) => (
            <PricingCard
              key={plan}
              plan={plan}
              cta={availablePlans.includes(plan) ? (
                <Link href="/dashboard" className={`mt-4 block rounded-full px-5 py-3.5 text-center font-extrabold transition ${plan === "weekly" ? "bg-amber-200 text-amber-950 hover:bg-amber-300" : "bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-dark"}`}>
                  Choose {PRO_PLANS[plan].name}
                </Link>
              ) : (
                <p className="mt-4 rounded-full bg-amber-100 px-5 py-3.5 text-center font-extrabold text-amber-900">
                  Coming soon
                </p>
              )}
            />
          ))}
        </div>
        <p className="mt-7 text-sm text-foreground/70">
          You can request a refund within 14 days of your first Pro payment.{" "}
          <Link href="/refund" className="font-bold text-brand hover:underline">Refund policy</Link>
        </p>
      </div>
    </section>
  );
}
