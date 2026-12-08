import type { Metadata } from "next";
import { Github, Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import PrintButton from "@/components/sections/Cv/PrintButton";

export const metadata: Metadata = {
  title: "CV — Full-stack Developer",
  description:
    "CV of Nguyen Van Hieu — Full-stack Developer at AI Academy, building healthcare and AI products with Next.js, NestJS, PostgreSQL, and Redis.",
  robots: {
    index: false,
    follow: true,
  },
};

const experience = [
  {
    role: "Full-stack Developer",
    company: "AI Academy Joint Stock Company",
    period: "Nov 2025 – Present",
    location: "Hung Yen, Vietnam",
    bullets: [
      "Build the Next.js admin dashboard and NestJS/Prisma/PostgreSQL/Redis backend for SETA Longevity, a healthcare platform covering patients, clinical alerts, care tickets, appointments, lab results, and RBAC.",
      "Integrated the AI service for chat/triage and real-time alerts over Socket.IO.",
      "Built a connector pipeline that ingests, normalizes, quarantines, and migrates patient and medical-staff data from other healthcare facilities, with audit logging and encrypted connector secrets.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "Xepo Technology Joint Stock Company",
    period: "Sep 2025 – Nov 2025",
    location: "Vietnam",
    bullets: [
      "Built automated crawling modules for job postings and company data.",
      "Supported technical documentation and joined internal planning discussions.",
    ],
  },
];

const projects = [
  {
    name: "SETA Longevity — Healthcare Platform",
    description:
      "Next.js admin dashboard and NestJS backend for patient management, clinical alerts, care coordination, AI-assisted triage, RBAC, and healthcare data migration.",
  },
  {
    name: "Production Progress Tracking System",
    description:
      "Real-time production tracking with department-scoped roles, live status updates over WebSocket, and a NestJS/PostgreSQL backend.",
  },
  {
    name: "SETA Vietnam — Homepage & Admin Dashboard",
    description:
      "Professional homepage and integrated admin dashboard for dynamic content and role-based department access.",
  },
];

const certifications = [
  "JavaScript, NodeJS & ReactJS Certification — Tek4 (2025)",
  "SQL Certification — Code Learn (2024)",
  "HTML & CSS Certification — F8 (2023)",
  "Python Certification — Tek4 (2022)",
];

export default function CvPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100 print:bg-white print:text-black">
      <div className="mx-auto max-w-3xl px-6 py-16 print:max-w-none print:px-0 print:py-0">
        {/* Header */}
        <header className="border-b border-gray-200 pb-6 dark:border-gray-800 print:border-gray-300">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Nguyen Van Hieu
              </h1>
              <p className="mt-1 text-base font-medium text-indigo-600 dark:text-indigo-400 print:text-black">
                Full-stack Developer
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-gray-600 dark:text-gray-400 print:text-gray-700">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} />
                  Hung Yen, Vietnam
                </span>
                <a
                  href="tel:0984605263"
                  className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  <Phone size={13} />
                  0984 605 263
                </a>
                <a
                  href="mailto:hieunv.dev.work@gmail.com"
                  className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  <Mail size={13} />
                  hieunv.dev.work@gmail.com
                </a>
                <a
                  href="https://nvhieu.id.vn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  <Globe size={13} />
                  nvhieu.id.vn
                </a>
                <a
                  href="https://github.com/nguyenvanhieu1710"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  <Github size={13} />
                  github.com/nguyenvanhieu1710
                </a>
                <a
                  href="https://linkedin.com/in/nguyen-van-hieu-5bb863313"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  <Linkedin size={13} />
                  linkedin.com/in/nguyen-van-hieu-5bb863313
                </a>
              </div>
            </div>
            <PrintButton />
          </div>
        </header>

        {/* Summary */}
        <section className="mt-7">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 print:text-black">
            Summary
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300 print:text-gray-800">
            Full-stack developer with production experience in healthcare
            platforms and AI products. I build features end to end across
            Next.js, NestJS, PostgreSQL, Redis, and real-time systems, with a
            focus on data-heavy workflows, RBAC, and reliable migrations.
          </p>
        </section>

        {/* Experience */}
        <section className="mt-7">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 print:text-black">
            Experience
          </h2>
          <div className="mt-3 space-y-5">
            {experience.map((job) => (
              <div key={`${job.role}-${job.company}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="text-sm font-semibold">{job.role}</h3>
                  <span className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-600">
                    {job.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 print:text-black">
                  {job.company}
                  <span className="font-normal text-gray-500 dark:text-gray-400 print:text-gray-600">
                    {" "}
                    · {job.location}
                  </span>
                </p>
                <ul className="mt-2 space-y-1.5">
                  {job.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300 print:text-gray-800"
                    >
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-indigo-400 print:bg-black" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mt-7">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 print:text-black">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-3">
            {projects.map((project) => (
              <div key={project.name}>
                <h3 className="text-sm font-semibold">{project.name}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300 print:text-gray-800">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="mt-7">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 print:text-black">
            Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-gray-700 dark:text-gray-300 print:text-gray-800">
            <p>
              <span className="font-semibold text-gray-900 dark:text-gray-100 print:text-black">
                Core:
              </span>{" "}
              TypeScript, React, Next.js, TailwindCSS, Node.js, NestJS, FastAPI,
              Python, PostgreSQL, Prisma, Redis, Docker, Git
            </p>
            <p>
              <span className="font-semibold text-gray-900 dark:text-gray-100 print:text-black">
                Familiar:
              </span>{" "}
              MySQL, SQL Server, MongoDB, Firebase, ASP.NET, C#, Figma, Postman
            </p>
          </div>
        </section>

        {/* Education */}
        <section className="mt-7">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 print:text-black">
            Education
          </h2>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3">
            <h3 className="text-sm font-semibold">
              B.Eng. in Software Engineering
            </h3>
            <span className="text-xs text-gray-500 dark:text-gray-400 print:text-gray-600">
              2022 – 2026
            </span>
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 print:text-gray-800">
            Hung Yen University of Technology and Education · GPA 3.3 / 4.0
          </p>
        </section>

        {/* Certifications */}
        <section className="mt-7">
          <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 print:text-black">
            Certifications
          </h2>
          <ul className="mt-2 grid gap-1 text-sm text-gray-700 dark:text-gray-300 print:grid-cols-2 print:text-gray-800 sm:grid-cols-2">
            {certifications.map((certification) => (
              <li key={certification} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-indigo-400 print:bg-black" />
                {certification}
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-8 text-xs text-gray-500 dark:text-gray-400 print:mt-6 print:text-gray-500">
          Last updated: December 2026
        </p>
      </div>
    </main>
  );
}
