import type { Metadata } from "next";
import { Geist_Mono, Nunito } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Chizu — Animated map video maker for Windows and Linux",
  description:
    "Chizu is a free desktop app for making animated map videos. Fly between places, highlight countries, add your voiceover and export MP4 for YouTube, Shorts and TikTok.",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Chizu — Make maps move",
    description: "Create animated map videos. Fly between places, highlight countries and time every move to your voiceover.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chizu — Make maps move",
    description: "Create animated map videos. Free for Windows and Linux.",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${nunito.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col bg-background text-foreground">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
