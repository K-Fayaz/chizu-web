import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { getProAccess } from "@/lib/db/proAccess";
import { PRO_PLANS } from "@/lib/dodo/pricing";
import { DesktopCard, primaryButtonClass } from "../DesktopCard";

// Dodo's checkout return_url for checkouts started from the desktop app.
// Access itself is granted by the Dodo webhook, not this page -- the app
// unlocks on its next license poll once that lands.
export default async function DesktopSubscribedPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; plan?: string }>;
}) {
  const { userId } = await auth.protect();
  const { status, plan } = await searchParams;

  if (status === "failed" || status === "cancelled") {
    const retryHref = plan === "weekly" || plan === "monthly"
      ? `/desktop/subscribe?plan=${plan}`
      : "/desktop/subscribe";

    return (
      <DesktopCard title="Your checkout didn't complete">
        <p>You can try again with the same or a different card.</p>
        <Link href={retryHref} className={primaryButtonClass}>
          Try again
        </Link>
      </DesktopCard>
    );
  }

  const selectedPlan = plan === "weekly" || plan === "monthly" ? PRO_PLANS[plan].name : "Pro access";

  if (status === "active" || status === "succeeded") {
    const access = await getProAccess(userId);
    return (
      <DesktopCard title="Payment received 🎉">
        <p>
          {access
            ? `Your ${PRO_PLANS[access.plan].name} is active.`
            : `Your ${selectedPlan} will activate once Chizu verifies the payment.`}{" "}
          You can close this tab and return to Chizu.
        </p>
      </DesktopCard>
    );
  }

  return (
    <DesktopCard title="Confirming your payment">
      <p>
        Your {selectedPlan} will activate once Chizu verifies the payment. You can close this tab and return to Chizu.
      </p>
    </DesktopCard>
  );
}
