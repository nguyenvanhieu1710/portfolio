import type { Metadata } from "next";
import AchievementsList from "./AchievementsList";

export const metadata: Metadata = {
  title: "Achievements & Certifications",
  description:
    "Academic honors, professional certifications, and career milestones of Nguyen Van Hieu.",
  keywords: [
    "achievements",
    "certifications",
    "excellent student",
    "SQL certification",
    "JavaScript certification",
    "career milestones",
    "Nguyen Van Hieu",
  ],
  openGraph: {
    title: "Achievements & Certifications | Nguyen Van Hieu",
    description:
      "Academic honors, professional certifications, and career milestones of Nguyen Van Hieu.",
    url: "/achievements",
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
    canonical: "/achievements",
  },
};

export default function AchievementsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <AchievementsList />
    </main>
  );
}
