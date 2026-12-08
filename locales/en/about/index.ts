const about = {
  title: "About Me",
  intro: "I'm ",
  description:
    "I'm a full-stack developer with production experience in healthcare platforms and AI products. I build features end to end across Next.js, NestJS, PostgreSQL, Redis, and real-time systems.",
  highlight1: "",
  highlight2: "",
  highlight3: "",
  description2: "",
  what_i_do_title: "What I do",
  what_i_do_description: "Where I add the most value on a product team.",
  what_1_title: "Full-stack product engineering",
  what_1_desc:
    "Ship features end to end — Next.js admin interfaces, NestJS APIs, database schemas, and production-ready code.",
  what_2_title: "Healthcare & AI integration",
  what_2_desc:
    "Build patient and staff workflows, clinical alerts, RBAC, and integrations with AI services.",
  what_3_title: "Data connectors & migration",
  what_3_desc:
    "Ingest, normalize, quarantine, and migrate data from other systems without losing traceability.",
  skills_title: "My Skills",
  skills_description: "Technologies I work with",
  experience_title: "Experience",
  experience_present: "Present",
  experience_current: "Current",
  info_title: "Details",
  info_role: "Full-stack Developer @ AI Academy",
  info_phone: "0984 605 263",
  info_dob: "Oct 17, 2004",
  info_email: "hieunv.dev.work@gmail.com",
  info_website: "https://nvhieu.id.vn",
  info_location: "My Hao, Hung Yen",
  education_title: "Education",
  education_school: "Hung Yen University of Technology and Education",
  education_period: "Sep 2022 – Jul 2026",
  education_major: "Major: Software Engineering",
  education_gpa: "GPA: 3.3 / 4.0",
  experienceItems: [
    {
      year: "Nov 2025 - {{present}}",
      title: "Full-stack Developer",
      place: "AI Academy Joint Stock Company · Hung Yen",
      type: "work" as const,
      current: true,
      description:
        "Building the Next.js admin frontend and NestJS/Prisma/PostgreSQL/Redis backend for SETA Longevity. Connecting, normalizing, and migrating patient and medical-staff data from other healthcare facilities.",
    },
    {
      year: "Sep 2025 - Nov 2025",
      title: "Frontend Developer Intern",
      place: "Xepo Technology Joint Stock Company",
      type: "work" as const,
      description:
        "Built job-data crawling modules, supported technical documentation, and joined internal planning discussions.",
    },
    {
      year: "2022 - 2026",
      title: "B.Eng. in Software Engineering",
      place: "Hung Yen University of Technology and Education",
      type: "education" as const,
      description:
        "Graduated with a B.Eng. in Software Engineering and a 3.3 / 4.0 GPA. Focused on full-stack development, UI/UX design, and system architecture.",
    },
  ],
} as const;

export default about;
