import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import ScrollProgress from "@/components/nav/ScrollProgress";
import { AmbientBackground } from "@/components/ui/AmbientBackground";
import { PremiumCursor } from "@/components/ui/PremiumCursor";
import { Analytics } from "@/components/Analytics";
import { site } from "@/lib/content";

// Note: Inter removed — Geist Sans ships with the 'geist' package (no network
// fetch at build time). --font-inter is aliased to Geist in globals.css.

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://priyanshu-chauhan.vercel.app";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF8" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1413" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Priyanshu Chauhan — Founder & Director, Beyond Bound®",
    template: "%s · Priyanshu Chauhan",
  },
  description:
    "Priyanshu Chauhan is a healthcare founder building evidence-driven wellness products for India. Founder & Director of Beyond Bound® and creator of Glycomics™.",
  keywords: [
    "Priyanshu Chauhan",
    "Beyond Bound",
    "Glycomics",
    "metabolic wellness",
    "healthcare founder",
    "Ayurveda evidence-based",
  ],
  authors: [{ name: "Priyanshu Chauhan" }],
  creator: "Priyanshu Chauhan",
  alternates: { canonical: SITE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    title: "Priyanshu Chauhan — Founder & Director, Beyond Bound®",
    description: "Building wellness India can measure — not marketed, not faked.",
    siteName: "Priyanshu Chauhan",
    images: [{ url: "/og/og.png", width: 1200, height: 630, alt: "Priyanshu Chauhan" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Priyanshu Chauhan — Founder & Director, Beyond Bound®",
    description: "Building wellness India can measure — not marketed, not faked.",
    images: ["/og/og.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Priyanshu Chauhan",
  jobTitle: "Founder & Director",
  worksFor: {
    "@type": "Organization",
    name: "Beyond Bound®",
    url: site.company,
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "K J Somaiya Institute of Management" },
    { "@type": "CollegeOrUniversity", name: "Mahatma Jyotiba Phule Rohilkhand University" },
  ],
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin, site.company],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      style={{ "--font-geist": "var(--font-geist-sans)" } as React.CSSProperties}
    >
      <head>
        <link rel="dns-prefetch" href="https://www.instagram.com" />
        <link rel="preconnect" href="https://www.instagram.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <AmbientBackground />
          <PremiumCursor />
          <ScrollProgress />
          {children}
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}