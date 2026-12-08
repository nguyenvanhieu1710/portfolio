import type { Metadata } from "next";
import SkillGrid from "@/components/sections/Skills/SkillGrid";

export const metadata: Metadata = {
  title: "Skills — Full-stack Developer",
  description:
    "Core stack and tools used by Nguyen Van Hieu — TypeScript, React, Next.js, NestJS, PostgreSQL, Prisma, Redis, Docker, and more.",
  keywords: [
    "skills",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "PostgreSQL",
    "Prisma",
    "Redis",
    "Docker",
    "full-stack developer",
  ],
  openGraph: {
    title: "Skills — Full-stack Developer | Nguyen Van Hieu",
    description:
      "Core stack and tools used by Nguyen Van Hieu — TypeScript, React, Next.js, NestJS, PostgreSQL, Prisma, Redis, Docker, and more.",
    url: "/skills",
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
    canonical: "/skills",
  },
};

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-indigo-50/20 to-white dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-950">
      <SkillGrid />
    </main>
  );
}
