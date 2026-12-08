import type { Metadata } from "next";
import Hero from "@/components/sections/Hero/Hero";
import FeaturedProjects from "@/components/sections/Home/FeaturedProjects";
import ExperienceSnapshot from "@/components/sections/Home/ExperienceSnapshot";
import CoreStack from "@/components/sections/Home/CoreStack";
import ContactCta from "@/components/sections/Home/ContactCta";

export const metadata: Metadata = {
  title: { absolute: "Nguyen Van Hieu — Full-stack Developer" },
  description:
    "Full-stack developer at AI Academy building healthcare and AI products with Next.js, NestJS, PostgreSQL, and Redis.",
  openGraph: {
    title: "Nguyen Van Hieu — Full-stack Developer",
    description:
      "Full-stack developer at AI Academy building healthcare and AI products with Next.js, NestJS, PostgreSQL, and Redis.",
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
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-white via-indigo-50/40 to-white transition-colors dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Hero />
      <FeaturedProjects />
      <ExperienceSnapshot />
      <CoreStack />
      <ContactCta />
    </main>
  );
}
