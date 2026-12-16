import { auth } from "@clerk/nextjs/server";
import { PricingCard, PRO_PRICE } from "@/components/landing/PricingCard";
import { getActiveSubscriptionByClerkId } from "@/lib/db/collections/subscriptions";
import { createDesktopCheckoutSession } from "@/app/dashboard/actions";
import { DesktopCard, primaryButtonClass } from "../DesktopCard";

// Opened by the desktop app's paywall. Checkout returns to
// /desktop/subscribed; the app is polling meanwhile and unlocks on its own.
export default async function DesktopSubscribePage() {
  const { userId } = await auth.protect();

  const subscription = await getActiveSubscriptionByClerkId(userId);
  if (subscription) {
    return (
      <DesktopCard title="You already have Pro">
        <p>
          Your subscription is active. Return to Chizu. Pro unlocks within a
          few seconds. You can close this tab.
        </p>
      </DesktopCard>
    );
  }

  return (
    <PricingCard
      plan="pro"
      cta={
        <form action={createDesktopCheckoutSession}>
          <button type="submit" className={`mt-6 ${primaryButtonClass}`}>
            Upgrade to Pro · {PRO_PRICE}/mo
          </button>
        </form>
      }
    />
  );
}
