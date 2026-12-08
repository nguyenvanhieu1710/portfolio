import type { Metadata } from "next";
import ProjectGrid from "@/components/sections/Projects/ProjectGrid";

export const metadata: Metadata = {
  title: "Projects — Full-stack Developer",
  description:
    "Selected work by Nguyen Van Hieu — healthcare platforms, AI products, real-time systems, and data-heavy web applications built with Next.js, NestJS, and PostgreSQL.",
  keywords: [
    "projects",
    "portfolio",
    "healthcare platform",
    "Next.js projects",
    "NestJS",
    "data migration",
    "Nguyen Van Hieu",
    "full-stack projects",
  ],
  openGraph: {
    title: "Projects — Full-stack Developer | Nguyen Van Hieu",
    description:
      "Selected work by Nguyen Van Hieu — healthcare platforms, AI products, real-time systems, and data-heavy web applications.",
    url: "/projects",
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
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-indigo-50/20 to-white dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-950">
      <ProjectGrid />
    </main>
  );
}
