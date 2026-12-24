import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { VideoGallery } from "@/components/landing/VideoGallery";
import { CloserLook } from "@/components/landing/CloserLook";
import { Pricing } from "@/components/landing/Pricing";
import { FAQ } from "@/components/landing/FAQ";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { getLatestShorts } from "@/lib/shorts";
import { JsonLd, faqPageLd, organizationLd, softwareApplicationLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Chizu",
    url: "/",
    title: "Chizu — Make maps move",
    description: "Create animated map videos. Fly between places, highlight countries and time every move to your voiceover.",
  },
};

const geist = Geist({ subsets: ["latin"] });

const serif = Instrument_Serif({
  weight: "400",
  style: "italic",
  subsets: ["latin"],
  variable: "--font-display",
});

export default async function Home() {
  const shorts = await getLatestShorts();

  return (
    <div
      className={`${geist.className} ${serif.variable} bg-[#fafbf8] text-[#122521] [--foreground:#122521]`}
    >
      <JsonLd data={softwareApplicationLd} />
      <JsonLd data={organizationLd} />
      <JsonLd data={faqPageLd} />
      <Navbar />
      <main>
        <Hero />
        <VideoGallery videos={shorts} />
        <CloserLook />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
