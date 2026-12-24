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
