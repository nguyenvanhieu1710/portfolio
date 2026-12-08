import type { Metadata } from "next";
import AboutIntro from "@/components/sections/About/AboutIntro";
import PersonalInfo from "@/components/sections/About/PersonalInfo";
import WhatIDo from "@/components/sections/About/WhatIDo";
import ExperienceTimeline from "@/components/sections/About/ExperienceTimeline";

export const metadata: Metadata = {
  title: "About — Full-stack Developer",
  description:
    "Full-stack developer at AI Academy with production experience in healthcare platforms, AI products, data connectors, and migrations.",
  keywords: [
    "about Nguyen Van Hieu",
    "full-stack developer Vietnam",
    "healthcare software developer",
    "AI product developer",
    "experience",
    "education",
  ],
  openGraph: {
    title: "About — Full-stack Developer | Nguyen Van Hieu",
    description:
      "Full-stack developer at AI Academy with production experience in healthcare platforms, AI products, data connectors, and migrations.",
    url: "/about",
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
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-indigo-50/30 to-white dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-950">
      <AboutIntro />
      <PersonalInfo />
      <WhatIDo />
      <ExperienceTimeline />
    </main>
  );
}
