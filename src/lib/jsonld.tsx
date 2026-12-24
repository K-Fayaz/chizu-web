import { faqs } from "@/lib/faqs";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const softwareApplicationLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.png`,
  description:
    "Desktop app to create animated map videos: fly between places, highlight countries and time every move to your voiceover.",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Windows 10, Windows 11, Linux",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/chizu-logo.png`,
  sameAs: ["https://www.youtube.com/@chizu-app"],
};

export const faqPageLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};
