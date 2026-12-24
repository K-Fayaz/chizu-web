import Link from "next/link";
import { getAvailableProPlans, PRO_PLANS } from "@/lib/dodo/pricing";
import { PricingCard } from "./PricingCard";
import { PlanLink } from "./PlanLink";

export function Pricing() {
  const availablePlans = getAvailableProPlans();
  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20 text-center sm:px-8 sm:py-28">
      <h2 className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
        Start free. Go Pro for Full HD.
      </h2>
      <p className="mx-auto mt-5 max-w-xl leading-relaxed text-balance text-ink/70">
        Every plan includes all map styles, flags, custom images, animations, and audio tools. Export portrait
        or landscape videos at 30 or 60 fps.
      </p>
      <div className="mx-auto mt-12 grid max-w-md gap-5 lg:max-w-none lg:grid-cols-3">
        <PricingCard
          plan="free"
          landing
          cta={
            <Link href="/download" className="mt-6 block rounded-lg border border-ink/20 px-4 py-3 text-center text-sm font-semibold transition hover:border-brand hover:text-brand">
              Download free
            </Link>
          }
        />
        {(["weekly", "monthly"] as const).map((plan) => (
          <PricingCard
            key={plan}
            plan={plan}
            landing
            cta={
              availablePlans.includes(plan) ? (
                <PlanLink plan={plan} name={PRO_PLANS[plan].name} />
              ) : (
                <p className="mt-6 rounded-lg bg-ink/5 px-4 py-3 text-center text-sm font-medium">
                  Coming soon
                </p>
              )
            }
          />
        ))}
      </div>
      <p className="mt-7 text-sm text-ink/70">
        You can request a refund within 14 days of your first Pro payment.{" "}
        <Link href="/refund" className="font-medium text-brand underline underline-offset-4">
          Refund policy
        </Link>
      </p>
    </section>
  );
}
