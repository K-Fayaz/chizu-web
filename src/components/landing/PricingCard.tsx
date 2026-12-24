import type { ReactNode } from "react";
import Image from "next/image";
import { PRO_PLANS, type ProPlan } from "@/lib/dodo/pricing";
import { Cloud, Hills } from "./Scenery";
import { Clock3, Folders, MonitorPlay, Stamp, Video } from "lucide-react";

const planFeatures = [
  { icon: MonitorPlay, label: "Video quality", free: "480p", pro: "480p or 1080p Full HD" },
  { icon: Stamp, label: "Watermark", free: "Yes", pro: "No" },
  { icon: Clock3, label: "Video length", free: "Up to 45 seconds", pro: "Unlimited" },
  { icon: Folders, label: "Saved projects", free: "3 per computer", pro: "Unlimited" },
  {
    icon: Video,
    label: "MP4 exports",
    free: "Unlimited",
    pro: "Unlimited",
  },
];

type Props = {
  plan: "free" | ProPlan;
  cta: ReactNode;
  landing?: boolean;
};

const themes = {
  free: {
    border: "ring-1 ring-foreground/10",
    header: "bg-linear-to-br from-[#d9ecfb] to-[#eff8e5]",
    mascot: "/chizu-logo.png",
    accent: "text-brand",
  },
  weekly: {
    border: "ring-2 ring-amber-400",
    header: "bg-linear-to-br from-amber-100 to-orange-200 text-amber-950 [--ocean:#f59e0b] [--land:#ea8c2d]",
    mascot: "/chizu-mascot.png",
    accent: "text-amber-800",
  },
  monthly: {
    border: "ring-2 ring-brand",
    header: "bg-linear-to-br from-ink to-brand text-white",
    mascot: "/Chizu%20Earth%20Mascot%20with%20Crowned%20Star.png",
    accent: "text-brand-dark",
  },
};

export function PricingCard({ plan, cta, landing }: Props) {
  const pro = plan === "free" ? null : PRO_PLANS[plan];
  const free = !pro;
  const theme = themes[plan];
  const period = plan === "weekly" ? "for 7 days" : "/ month";
  return (
    <article
      style={landing ? undefined : { fontFamily: "var(--font-nunito, system-ui), system-ui, sans-serif" }}
      className={
        landing
          ? `flex h-full flex-col rounded-2xl border bg-white text-left ${plan === "monthly" ? "border-brand ring-1 ring-brand" : "border-ink/15"}`
          : `flex h-full flex-col overflow-hidden rounded-[2rem] bg-white text-left text-foreground shadow-xl shadow-foreground/5 ${theme.border}`
      }
    >
      {landing ? (
        <div className="px-5 pt-7 sm:px-7">
          <h3 className="text-lg font-semibold tracking-tight">{pro?.name ?? "Free"}</h3>
          <p className="mt-4 flex items-baseline gap-2">
            <span className="text-5xl font-semibold tracking-[-0.05em]">{pro?.price ?? "$0"}</span>
            <span className="text-sm text-ink/65">{period}</span>
          </p>
        </div>
      ) : (
        <div className={`relative isolate overflow-hidden px-5 pt-6 pb-10 sm:px-7 ${theme.header}`}>
          <Hills className="absolute inset-x-0 bottom-0 -z-10 h-16 w-full" />
          {free ? <Cloud className="absolute top-4 left-[45%] -z-10 w-14 opacity-80" /> : null}
          <Image
            src={theme.mascot}
            alt=""
            width={180}
            height={150}
            className="absolute right-2 bottom-2 -z-10 h-auto w-[38%] max-w-36 sm:right-4"
          />
          <h3 className="text-2xl font-black tracking-tight">{pro?.name ?? "Free"}</h3>
          <p className="mt-2 flex items-baseline gap-2">
            <span className="text-5xl font-black tracking-tight">{pro?.price ?? "$0"}</span>
            <span className="text-sm font-bold opacity-80">{period}</span>
          </p>
        </div>
      )}

      <div className="flex flex-1 flex-col px-5 pt-5 pb-6 sm:px-7">
        <p className="text-base leading-snug font-semibold">
          {free ? "Create short map clips for free." : "Export longer videos in Full HD."}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-foreground/75">
          {free
            ? "Try every editing tool. Your audio counts toward the 45-second export limit."
            : "Save as many projects as you like and publish without the Chizu watermark."}
        </p>
        <dl className="mt-4 flex-1 divide-y divide-foreground/10 text-sm">
          {planFeatures.map(({ icon: Icon, label, ...values }) => (
            <div key={label} className="flex items-center justify-between gap-3 py-3">
              <dt className="flex items-center gap-2 font-semibold text-foreground/75">
                <Icon aria-hidden className={`size-4 shrink-0 ${landing ? "text-brand" : theme.accent}`} />
                {label}
              </dt>
              <dd className={`text-right font-semibold ${free || landing ? "" : theme.accent}`}>
                {values[free ? "free" : "pro"]}
              </dd>
            </div>
          ))}
        </dl>
        {cta}
        <p className="mt-3 text-center text-xs font-medium text-foreground/65">
          {plan === "weekly"
            ? "One-time payment in USD · No auto-renewal"
            : free
              ? "No credit card required"
              : "Billed monthly in USD · Cancel anytime"}
        </p>
      </div>
    </article>
  );
}
