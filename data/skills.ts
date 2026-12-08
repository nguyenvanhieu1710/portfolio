import {
  Code2,
  Database,
  Server,
  Boxes,
  Wrench,
  Globe,
  type LucideIcon,
} from "lucide-react";

export type Skill = {
  name: string;
  category: "Frontend" | "Backend" | "Database" | "Tools";
  icon: LucideIcon;
};

/**
 * The technologies shown as the primary stack on the skills page and homepage.
 * Keep this list focused: it should represent what is used on production work.
 */
export const coreSkills: Skill[] = [
  // Frontend
  { name: "TypeScript", category: "Frontend", icon: Code2 },
  { name: "React", category: "Frontend", icon: Code2 },
  { name: "Next.js", category: "Frontend", icon: Code2 },
  { name: "TailwindCSS", category: "Frontend", icon: Globe },

  // Backend
  { name: "Node.js", category: "Backend", icon: Server },
  { name: "NestJS", category: "Backend", icon: Server },
  { name: "FastAPI", category: "Backend", icon: Server },
  { name: "Python", category: "Backend", icon: Code2 },

  // Database
  { name: "PostgreSQL", category: "Database", icon: Database },
  { name: "Prisma", category: "Database", icon: Database },
  { name: "Redis", category: "Database", icon: Database },

  // Tools
  { name: "Docker", category: "Tools", icon: Boxes },
  { name: "Git", category: "Tools", icon: Wrench },
];

/**
 * Technologies that are useful context but not part of the day-to-day core.
 */
export const familiarSkills = [
  "MySQL",
  "SQL Server",
  "MongoDB",
  "Firebase",
  "ASP.NET",
  "C#",
  "Figma",
  "Postman",
] as const;

/**
 * Backwards-compatible alias used by the About page tag list.
 */
export const skills: Skill[] = coreSkills;
