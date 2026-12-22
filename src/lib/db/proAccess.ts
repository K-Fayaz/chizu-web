import { getActiveSubscriptionByClerkId } from "./collections/subscriptions";
import { getActiveWeeklyPassByClerkId } from "./collections/weeklyPasses";

export async function getProAccess(clerkUserId: string) {
  const subscription = await getActiveSubscriptionByClerkId(clerkUserId);
  if (subscription) return { plan: "monthly" as const, subscription };

  const pass = await getActiveWeeklyPassByClerkId(clerkUserId);
  return pass ? { plan: "weekly" as const, expiresAt: pass.expiresAt } : null;
}
