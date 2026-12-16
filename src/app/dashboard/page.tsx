import Link from "next/link";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import { auth, currentUser } from "@clerk/nextjs/server";
import { getActiveSubscriptionByClerkId } from "@/lib/db/collections/subscriptions";
import { PricingCard, PRO_PRICE } from "@/components/landing/PricingCard";
import { createBillingPortalSession, createCheckoutSession } from "./actions";
import { CheckoutStatusBanner } from "./CheckoutStatusBanner";
import { DevicesCard } from "./DevicesCard";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { userId } = await auth.protect();
  const user = await currentUser();
  const { status } = await searchParams;
  const checkoutStatus = status === "active" || status === "failed" ? status : undefined;

  const subscription = await getActiveSubscriptionByClerkId(userId);

  const confirming = checkoutStatus === "active" && !subscription;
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
            hasPro={Boolean(subscription)}
          />

          {subscription ? (
            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-xl shadow-black/5">
              <h2 className="text-lg font-semibold">Chizu Pro</h2>
              <p className="mt-2 text-sm text-[#16140f]/70">
                {PRO_PRICE}/month ·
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
          ) : !confirming ? (
            <>
              <section className="mb-6 rounded-2xl bg-brand/5 p-6">
                <h2 className="text-lg font-semibold">Your plan · Free</h2>
                <p className="mt-2 text-sm text-foreground/75">
                  Keep three projects on this computer and export watermarked 480p videos up to 45 seconds, including audio.
                </p>
                <Link href="/download" className="mt-3 inline-block font-bold text-brand hover:underline">Download Chizu</Link>
              </section>
              <PricingCard
                plan="pro"
                cta={
                  <form action={createCheckoutSession}>
                    <button
                      type="submit"
                      className="mt-6 flex w-full items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-brand/30 transition hover:bg-brand-dark"
                    >
                      Upgrade to Pro · {PRO_PRICE}/mo
                    </button>
                  </form>
                }
              />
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
