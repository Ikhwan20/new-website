import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { FloatingContact } from "@/components/floating-contact";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://northengineering.my"),
  title: {
    default: "North Engineering Works | Acoustic Products & Industrial Fabrication",
    template: "%s | North Engineering Works",
  },
  description:
    "Butterworth-based manufacturer and supplier of industrial acoustic panels, noise control enclosures, acoustic louvres, and custom engineering fabrication in Malaysia.",
  openGraph: {
    type: "website",
    locale: "en_MY",
    siteName: "North Engineering Works",
    title: "North Engineering Works | Acoustic Products & Industrial Fabrication",
    description:
      "Modular perforated acoustic panels, weatherproof acoustic louvres, ceiling baffles, and custom steel machine enclosures in Butterworth, Penang.",
    images: [
      {
        url: "/images/hero-workshop.jpg",
        width: 1200,
        height: 675,
        alt: "North Engineering Works industrial acoustic panel installation",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-900">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingContact />
      </body>
    </html>
  );
}
