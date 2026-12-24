"use client";

import { useAuth } from "@clerk/nextjs";
import Link from "next/link";
import type { ProPlan } from "@/lib/dodo/pricing";

export function PlanLink({ plan, name }: { plan: ProPlan; name: string }) {
  const { isSignedIn } = useAuth();
  const destination = `/dashboard?plan=${plan}`;
  return (
    <Link
      href={isSignedIn ? destination : `/sign-in?redirect_url=${encodeURIComponent(destination)}`}
      className={`mt-6 block rounded-lg px-4 py-3 text-center text-sm font-semibold transition ${plan === "monthly" ? "bg-brand text-white hover:bg-brand-dark" : "border border-ink/20 hover:border-brand hover:text-brand"}`}
    >
      Choose {name}
    </Link>
  );
}
