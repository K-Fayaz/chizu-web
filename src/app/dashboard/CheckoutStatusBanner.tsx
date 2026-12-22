"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";

export function CheckoutStatusBanner({
  status,
  planName,
}: {
  status: "active" | "failed" | undefined;
  planName: string | undefined;
}) {
  useEffect(() => {
    if (status === "active" && planName) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.3 },
      });
    }
  }, [status, planName]);

  if (status === "active") {
    return (
      <div className="mb-6 rounded-xl border border-brand/30 bg-brand/10 p-4 text-sm font-medium text-brand">
        {planName
          ? `Your ${planName} is active. You can now export in Full HD without a watermark.`
          : "We’re confirming your payment. Refresh in a moment to see your plan."}
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="mb-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-700">
        Your checkout didn&apos;t complete. You can try again below.
      </div>
    );
  }

  return null;
}
