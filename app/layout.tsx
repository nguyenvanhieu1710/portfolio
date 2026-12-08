import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { Providers } from "./_providers/providers";
import Navbar from "@/components/layout/Header/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import LanguageInitializer from "./_providers/LanguageInitializer";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nvhieu.id.vn";

const description =
  "Full-stack developer at AI Academy building healthcare and AI products with Next.js, NestJS, PostgreSQL, and Redis.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | Nguyen Van Hieu",
    default: "Nguyen Van Hieu — Full-stack Developer",
  },
  description,
  keywords: [
    "Nguyen Van Hieu",
    "Full-stack Developer",
    "Next.js",
    "NestJS",
    "TypeScript",
    "React",
    "PostgreSQL",
    "Redis",
    "Healthcare software",
    "AI integration",
    "Portfolio",
    "Web Developer Vietnam",
  ],
  authors: [{ name: "Nguyen Van Hieu", url: siteUrl }],
  creator: "Nguyen Van Hieu",
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["vi_VN"],
    siteName: "Nguyen Van Hieu",
    title: "Nguyen Van Hieu — Full-stack Developer",
    description,
    url: "/",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nguyen Van Hieu — Full-stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyen Van Hieu — Full-stack Developer",
    description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Nguyen Van Hieu",
      url: siteUrl,
      image: `${siteUrl}/avatar.webp`,
      jobTitle: "Full-stack Developer",
      email: "hieunv.dev.work@gmail.com",
      worksFor: {
        "@type": "Organization",
        name: "AI Academy Joint Stock Company",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Hung Yen University of Technology and Education",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hung Yen",
        addressCountry: "VN",
      },
      sameAs: [
        "https://github.com/nguyenvanhieu1710",
        "https://linkedin.com/in/nguyen-van-hieu-5bb863313",
      ],
      knowsAbout: [
        "Next.js",
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Prisma",
        "Healthcare software",
        "AI integration",
        "Data migration",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Nguyen Van Hieu — Full-stack Developer",
      description,
      publisher: { "@id": `${siteUrl}/#person` },
      inLanguage: ["en", "vi"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white print:hidden"
        >
          Skip to content
        </a>

        <Script
          id="person-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <Providers>
          <LanguageInitializer />
          <Navbar />
          <div id="main-content" className="pt-20 print:pt-0">
            {children}
          </div>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
