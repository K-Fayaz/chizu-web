import type { Metadata } from "next";
import { LegalPage, Section, SupportLink } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund policy — Chizu",
  description: "Chizu's 14-day refund policy and how cancelling works.",
};

export default function RefundPage() {
  return (
    <LegalPage title="Refund policy" intro="If Chizu isn't right for you, we'll make it easy to get your money back.">
      <Section title="14-day refund">
        <p>
          If you&apos;re not happy, email <SupportLink /> within <strong>14 days of your first payment</strong> and
          we&apos;ll refund that payment in full. No lengthy questions.
        </p>
        <p>
          Refunds go back to the original payment method. Payments are processed by Dodo Payments, and the time it
          takes for the money to show up depends on your bank or card issuer.
        </p>
      </Section>
      <Section title="Cancelling">
        <p>
          You can cancel at any time from your dashboard (Manage billing). After you cancel, you keep access until the
          end of the period you already paid for, and you won&apos;t be charged again.
        </p>
        <p>
          Renewal payments after the first 14 days aren&apos;t refunded, but you can cancel before the next one to avoid
          it. If you were charged by mistake, email us and we&apos;ll sort it out.
        </p>
      </Section>
      <Section title="Founding rate">
        <p>
          The founding-member price is kept for as long as your subscription stays active. If you cancel, your spot is
          released, and subscribing again later may be at the standard rate.
        </p>
      </Section>
      <Section title="Your projects">
        <p>
          Projects are stored on your computer. Cancelling or being refunded doesn&apos;t delete them, and you can still
          open, play and export them.
        </p>
      </Section>
    </LegalPage>
  );
}
