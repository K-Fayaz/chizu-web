import type { Metadata } from "next";
import { LegalPage, Section, SupportLink } from "@/components/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of service — Chizu",
  description: "The terms for using Chizu.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      intro="By creating an account or using Chizu, you agree to these terms. If you don't agree, please don't use it."
    >
      <Section title="The service">
        <p>
          Chizu is a desktop app for creating animated map videos, plus a website for your account and subscription. We
          may add, change or remove features over time.
        </p>
      </Section>
      <Section title="Your account">
        <p>
          You need an account to use Chizu. Keep your sign-in details safe and don&apos;t share your account. You&apos;re
          responsible for activity on it. You can sign computers out from your dashboard.
        </p>
      </Section>
      <Section title="Free and Pro plans">
        <ul className="list-disc space-y-1 pl-5">
          <li>Free includes all editing tools and up to three saved projects per local installation.
            Free exports are watermarked 480p videos up to 45 seconds long, including audio.</li>
          <li>Pro includes unlimited projects and watermark-free exports
            at 480p or 1080p with no plan limit on video duration.</li>
          <li>The Pro Weekly Pass is a one-time payment for seven days of access. It expires automatically.</li>
          <li>Payments are processed by Dodo Payments. Prices are shown at checkout.</li>
          <li>Pro Monthly renews automatically until you cancel. You can cancel any time from your dashboard.</li>
          <li>After cancellation, Pro continues through the paid period. Free limits then apply. You can still edit existing projects, even if you have more than three.</li>
          <li>Refunds follow our <a href="/refund" className="font-semibold text-brand hover:underline">refund policy</a>.</li>
        </ul>
      </Section>
      <Section title="Your projects and videos">
        <p>
          You own the projects you create and the videos you export, and you can use them however you like, including
          commercially. Your projects are stored on your computer; you&apos;re responsible for backing them up.
        </p>
        <p>
          You&apos;re responsible for the images, audio and other material you add, and for having the right to use
          them.
        </p>
      </Section>
      <Section title="Acceptable use">
        <p>Please don&apos;t:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>break, reverse engineer or bypass the licensing and subscription checks;</li>
          <li>resell, share or redistribute the app or your account access;</li>
          <li>use Chizu to break the law or to infringe other people&apos;s rights;</li>
          <li>disrupt or attack our servers or other users.</li>
        </ul>
      </Section>
      <Section title="Third-party software">
        <p>
          Chizu includes open-source software, including FFmpeg under the GNU GPL v3. Licenses and source links are in
          the app under account menu → Open-source licenses.
        </p>
        <p>
          Map data and borders are shown for illustration only and may not match every country&apos;s or organisation&apos;s
          view of boundaries. Chizu isn&apos;t affiliated with any mapping provider.
        </p>
      </Section>
      <Section title="Updates">
        <p>Chizu checks for updates and offers to install them. Keeping it up to date helps with security and fixes.</p>
      </Section>
      <Section title="No warranty and limits on liability">
        <p>
          Chizu is provided &quot;as is&quot;, without warranties of any kind. We don&apos;t promise it will be
          uninterrupted or error-free. To the extent the law allows, we aren&apos;t liable for indirect or consequential
          losses, and our total liability for any claim is limited to the amount you paid us in the 12 months before it.
        </p>
      </Section>
      <Section title="Ending your use">
        <p>
          You can stop using Chizu and cancel at any time. We may suspend or end accounts that break these terms. You can
          keep your local project files. Access to editing and export requires a signed-in account and follows your current plan.
        </p>
      </Section>
      <Section title="Changes and contact">
        <p>
          We may update these terms; the date above shows the latest version, and continued use means you accept
          the changes. Questions: <SupportLink />.
        </p>
      </Section>
    </LegalPage>
  );
}
