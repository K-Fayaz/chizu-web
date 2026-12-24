import Link from "next/link";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import { auth, currentUser } from "@clerk/nextjs/server";
import { getProAccess } from "@/lib/db/proAccess";
import { getAvailableProPlans, PRO_PLANS } from "@/lib/dodo/pricing";
import { PricingCard } from "@/components/landing/PricingCard";
import { createBillingPortalSession, createCheckoutSession } from "./actions";
import { CheckoutStatusBanner } from "./CheckoutStatusBanner";
import { DevicesCard } from "./DevicesCard";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; plan?: string }>;
}) {
  const { userId } = await auth.protect();
  const user = await currentUser();
  const { status, plan: requestedPlan } = await searchParams;
  const checkoutStatus = status === "active" || status === "succeeded"
    ? "active"
    : status === "failed" || status === "cancelled"
      ? "failed"
      : undefined;

  const access = await getProAccess(userId);
  const subscription = access?.plan === "monthly" ? access.subscription : null;
  const availablePlans = getAvailableProPlans();
  const selected = availablePlans.find((plan) => plan === requestedPlan);
  const plans = selected ? [selected] : availablePlans;
  const confirming = checkoutStatus === "active" && !access;
  const name = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

  return (
    <div className="min-h-screen bg-white px-6 py-10 text-[#16140f]">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <UserButton />
        </div>

        <div className="mt-8 flex items-center gap-4 rounded-2xl border border-black/10 bg-white p-6 shadow-xl shadow-black/5">
          {user?.imageUrl && (
            <Image
              src={user.imageUrl}
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 rounded-full"
            />
          )}
          <div>
            {name && <p className="font-semibold">{name}</p>}
            <p className="text-sm text-[#16140f]/60">
              {user?.primaryEmailAddress?.emailAddress}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <CheckoutStatusBanner
            status={checkoutStatus}
            planName={access ? PRO_PLANS[access.plan].name : undefined}
          />

          {subscription ? (
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-xl shadow-black/5">
              <h2 className="text-lg font-semibold">{PRO_PLANS.monthly.name}</h2>
              <p className="mt-2 text-sm text-[#16140f]/70">
                {PRO_PLANS.monthly.price}/{PRO_PLANS.monthly.period} ·
                Status:{" "}
                <span className="font-medium">{subscription.status}</span>
                {subscription.status === "cancelled"
                  ? ` · Access until ${subscription.currentPeriodEnd.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`
                  : subscription.cancelAtNextBillingDate &&
                    " (cancels at period end)"}
              </p>
              <form action={createBillingPortalSession} className="mt-4">
                <button
                  type="submit"
                  className="rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-brand/30 transition hover:bg-brand-dark"
                >
                  Manage billing
                </button>
              </form>
            </div>
          ) : access?.plan === "weekly" ? (
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-xl shadow-black/5">
              <h2 className="text-lg font-semibold">{PRO_PLANS.weekly.name}</h2>
              <p className="mt-2 text-sm text-[#16140f]/70">
                Access until {access.expiresAt.toLocaleString("en-US", {
                  dateStyle: "long",
                  timeStyle: "short",
                  timeZone: "UTC",
                })} UTC. This pass expires automatically.
              </p>
            </div>
          ) : !confirming ? (
            <>
              <section className="mb-6 rounded-2xl bg-brand/5 p-6">
                <h2 className="text-lg font-semibold">Your plan · Free</h2>
                <p className="mt-2 text-sm text-foreground/75">
                  Keep three projects on this computer and export watermarked 480p videos up to 45 seconds, including audio.
                </p>
                <Link href="/download" className="mt-3 inline-block font-bold text-brand hover:underline">Download Chizu</Link>
              </section>
              {selected && availablePlans.length > 1 && (
                <Link href="/dashboard" className="mb-4 inline-block text-sm font-medium text-brand underline underline-offset-4">
                  Compare both Pro options
                </Link>
              )}
              <div className={`grid gap-6 ${plans.length === 2 ? "sm:grid-cols-2" : ""}`}>
                {plans.map((plan) => (
                  <PricingCard
                    key={plan}
                    plan={plan}
                    cta={
                      <form action={createCheckoutSession.bind(null, plan)}>
                        <button
                          type="submit"
                          className="mt-6 flex w-full items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-brand/30 transition hover:bg-brand-dark"
                        >
                          Choose {PRO_PLANS[plan].name}
                        </button>
                      </form>
                    }
                  />
                ))}
              </div>
            </>
          ) : null}
        </div>

        <div className="mt-6">
          <DevicesCard clerkUserId={userId} />
        </div>
      </div>
    </div>
  );
}
