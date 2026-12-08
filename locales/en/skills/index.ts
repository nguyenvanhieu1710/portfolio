const skills = {
  title: "Skills",
  description: "The stack I use to ship production software.",
  technologies_title: "Core stack",
  technologies_description:
    "Technologies I use day to day on production products.",
  soft_skills_title: "How I work",
  soft_skills_description: "What I bring to a team beyond the stack.",
  familiar_title: "Also familiar with",
  familiar_description:
    "Tools and technologies I've worked with but don't use daily.",
  principle_1_title: "Own features end to end",
  principle_1_desc:
    "From database schema and API design to the UI and production rollout.",
  principle_2_title: "Work across repos",
  principle_2_desc:
    "Comfortable moving between frontend, backend, and AI service codebases.",
  principle_3_title: "Handle sensitive data carefully",
  principle_3_desc:
    "RBAC, audit logging, encrypted secrets, and traceable migrations for healthcare data.",
  principle_4_title: "Write things down",
  principle_4_desc:
    "Specs, API contracts, migration plans, and documentation the next person can follow.",
  categories: {
    frontend: "Frontend",
    backend: "Backend",
    database: "Database",
    tools: "Tools",
  },
} as const;

export default skills;
