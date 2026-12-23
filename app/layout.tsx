import type { Metadata } from "next";

import { Barlow_Semi_Condensed, Inter } from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/components/Providers";
import { SiteShell } from "@/components/layout/SiteShell";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const barlow = Barlow_Semi_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-barlow" });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://nexmora.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nexmora Engineering | Metal Fabrication & Manufacturing",
    template: "%s | Nexmora Engineering",
  },
  description:
    "Custom metal chairs, grills, gates, railings and furniture. Laser cutting, laser welding, pipe bending and powder coating. Request a quote.",
  keywords: "metal fabrication, powder coating, CNC cutting, industrial manufacturing",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Nexmora Engineering",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${barlow.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Nexmora Engineering",
              url: siteUrl,
              foundingDate: "2026",
              description: metadata.description,
              knowsAbout: ["Metal fabrication", "Laser cutting", "Laser welding", "Pipe bending", "Powder coating"],
            }),
          }}
        />
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
