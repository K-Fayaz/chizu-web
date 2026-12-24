import type { Metadata } from "next";
import { LegalPage, Section, SupportLink } from "@/components/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy policy — Chizu",
  description: "What Chizu collects, why, and who it's shared with.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="Chizu is a desktop app for making animated map videos. This page explains what we collect and why. We keep it to what's needed to run accounts and subscriptions."
    >
      <Section title="What stays on your computer">
        <p>
          Your projects, scenes, uploaded images, audio files and exported videos are stored on your computer. The app
          doesn&apos;t upload them to us.
        </p>
      </Section>
      <Section title="What we collect">
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Account details:</strong> your name, email address and profile picture, from the sign-in method you
            choose (email or Google).
          </li>
          <li>
            <strong>Subscription status:</strong> your plan, whether it&apos;s active, and when the current period ends.
          </li>
          <li>
            <strong>Connected computers:</strong> for each computer you sign in on, a device ID, the computer&apos;s name,
            its operating system and when it was last active. You can see these on your dashboard and sign a computer
            out there.
          </li>
          <li>
            <strong>Payments:</strong> handled by Dodo Payments. Your card details go to them, never to us. We receive
            a customer ID and your subscription status.
          </li>
        </ul>
        <p>We don&apos;t use advertising trackers and we don&apos;t sell your data.</p>
      </Section>
      <Section title="How we use it">
        <ul className="list-disc space-y-1 pl-5">
          <li>To sign you in and keep the desktop app connected to your account.</li>
          <li>To verify your account and enable the features included in your Free or Pro plan.</li>
          <li>To bill you, send receipts, and give you support.</li>
          <li>To keep the service secure, for example by limiting repeated sign-in attempts.</li>
        </ul>
      </Section>
      <Section title="Who we share it with">
        <p>These providers process data on our behalf to run Chizu:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Clerk: sign-in and accounts.</li>
          <li>Dodo Payments: payments and subscriptions.</li>
          <li>MongoDB Atlas: our database.</li>
          <li>Vercel: hosting for this website and its API.</li>
          <li>GitHub: hosting the app downloads and update files. Your IP address is visible to GitHub when the app downloads or checks for an update.</li>
        </ul>
        <p>We may also disclose information if the law requires it.</p>
      </Section>
      <Section title="Keeping and deleting data">
        <p>
          We keep your account and subscription records while your account exists and as long as needed for billing and
          legal reasons. To delete your account or ask what we hold about you, email <SupportLink />.
        </p>
      </Section>
      <Section title="Children">
        <p>Chizu isn&apos;t aimed at children under 13, and we don&apos;t knowingly collect their data.</p>
      </Section>
      <Section title="Changes and contact">
        <p>
          If we change this policy, we&apos;ll update the date at the top. Questions: <SupportLink />.
        </p>
      </Section>
    </LegalPage>
  );
}
