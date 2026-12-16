"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export function CheckoutStatusBanner({
  status,
  hasPro,
}: {
  status: "active" | "failed" | undefined;
  hasPro: boolean;
}) {
  useEffect(() => {
    if (status === "active" && hasPro) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.3 },
      });
    }
  }, [status, hasPro]);

  if (status === "active") {
    return (
      <div className="mb-6 rounded-xl border border-brand/30 bg-brand/10 p-4 text-sm font-medium text-brand">
        {hasPro
          ? "Welcome to Pro! You can now export in Full HD without a watermark."
          : "We’re confirming your payment. Refresh in a moment to see your plan."}
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-700">
        Your payment didn&apos;t go through. No charge was made — please try
        again below.
      </div>
    );
  }

  return null;
}
