export const PRO_PLANS = {
  weekly: { name: "Pro Weekly Pass", price: "$2" },
  monthly: { name: "Pro Monthly", price: "$5", period: "month" },
} as const;

export type ProPlan = keyof typeof PRO_PLANS;

export function getWeeklyProProductId() {
  return process.env.DODO_PRODUCT_ID_PRO_WEEKLY?.trim() || undefined;
}

export function getProProductId(plan: ProPlan = "monthly"): string {
  if (plan === "weekly") {
    const id = getWeeklyProProductId();
    if (!id) throw new Error("Missing DODO_PRODUCT_ID_PRO_WEEKLY environment variable");
    return id;
  }

  const id = process.env.DODO_PRODUCT_ID_PRO?.trim();
  if (!id) throw new Error("Missing DODO_PRODUCT_ID_PRO environment variable");
  return id;
}

export function getAvailableProPlans(): ProPlan[] {
  return getWeeklyProProductId() ? ["weekly", "monthly"] : ["monthly"];
}
