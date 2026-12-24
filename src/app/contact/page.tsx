import type { Metadata } from "next";
import { LegalPage, Section, SupportLink } from "@/components/LegalPage";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact — Chizu",
  description: "Get in touch with the Chizu team.",
};

export default function ContactPage() {
  return (
    <LegalPage title="Contact" updated={false} intro="Questions, bug reports, billing help or feedback — we read every message.">
      <Section title="Email">
        <p>
          <SupportLink />
        </p>
        <p>We usually reply within a few business days.</p>
      </Section>
      <Section title="Helpful to include">
        <ul className="list-disc space-y-1 pl-5">
          <li>The email address you signed up with.</li>
          <li>Your Chizu version (account menu in the app) and your operating system.</li>
          <li>For a bug: what you did, what you expected, and what happened instead.</li>
        </ul>
      </Section>
      <Section title="Refunds and billing">
        <p>
          Refund requests go to the same address. See the{" "}
          <a href="/refund" className="font-semibold text-brand hover:underline">
            refund policy
          </a>
          . You can also manage or cancel your subscription any time from your{" "}
          <a href="/dashboard" className="font-semibold text-brand hover:underline">
            dashboard
          </a>
          .
        </p>
      </Section>
    </LegalPage>
  );
}
