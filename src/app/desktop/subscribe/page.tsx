import { auth } from "@clerk/nextjs/server";
import { getAvailableProPlans, PRO_PLANS } from "@/lib/dodo/pricing";
import { PricingCard } from "@/components/landing/PricingCard";
import { getProAccess } from "@/lib/db/proAccess";
import { createDesktopCheckoutSession } from "@/app/dashboard/actions";
import { DesktopCard, primaryButtonClass } from "../DesktopCard";

// Opened by the desktop app's paywall. Checkout returns to
// /desktop/subscribed; the app is polling meanwhile and unlocks on its own.
export default async function DesktopSubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { userId } = await auth.protect();

  const access = await getProAccess(userId);
  if (access) {
    return (
      <DesktopCard title={`Your ${PRO_PLANS[access.plan].name} is active`}>
        <p>
          You can close this tab and return to Chizu.
        </p>
      </DesktopCard>
    );
  }

  const { plan } = await searchParams;
  const availablePlans = getAvailableProPlans();
  const plans = plan === "weekly" || plan === "monthly" ? [plan] as const : availablePlans;

  return (
    <div className="grid gap-6">
      {plans.map((plan) => (
        <PricingCard
          key={plan}
          plan={plan}
          cta={availablePlans.includes(plan) ? (
            <form action={createDesktopCheckoutSession.bind(null, plan)}>
              <button type="submit" className={`mt-6 ${primaryButtonClass}`}>
                Choose {PRO_PLANS[plan].name}
              </button>
            </form>
          ) : (
            <p className="mt-6 text-center text-sm font-semibold">Coming soon</p>
          )}
        />
      ))}
    </div>
  );
}
