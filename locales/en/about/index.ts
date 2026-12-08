const about = {
  title: "About Me",
  intro: "I'm ",
  description:
    "Freshly graduated, but not new to shipping code. I build fullstack web apps, care about clean UI, and always look for ways to make things run better.",
  highlight1: "",
  highlight2: "",
  highlight3: "",
  description2: "",
  skills_title: "My Skills",
  skills_description: "Technologies I work with",
  experience_title: "Experience",
  experience_present: "Present",
  info_title: "Personal Info",
  info_phone: "0984 605 263",
  info_dob: "Oct 17, 2004",
  info_email: "hieunv.dev.work@gmail.com",
  info_website: "https://nvhieu.vercel.app",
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
      title: "B.Sc. in Software Engineering",
      place: "Hung Yen University of Technology and Education",
      type: "education" as const,
      description:
        "Graduated in Software Engineering with a 3.3 / 4.0 GPA. Focused on fullstack development, UI/UX design, and system architecture.",
    },
  ],
} as const;

export default about;
