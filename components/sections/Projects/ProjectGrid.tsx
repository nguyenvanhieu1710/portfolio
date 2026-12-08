"use client";
import { motion } from "framer-motion";
import ProjectCard, { type ProjectCardLabels } from "./ProjectCard";
import { projects } from "@/data/projects";
import { useLang } from "@/contexts/language/LanguageContext";

const sectionVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function ProjectGrid() {
  const { t, lang } = useLang();

  const workProjects = projects.filter((project) => project.type === "work");
  const personalProjects = projects.filter(
    (project) => project.type === "personal"
  );

  const labels: ProjectCardLabels = {
    view: t("projects", "view_project"),
    privateNote: t("projects", "private_note"),
    caseStudy: t("projects", "case_study"),
    hideCaseStudy: t("projects", "hide_case_study"),
    problem: t("projects", "problem"),
    approach: t("projects", "approach"),
    result: t("projects", "result"),
  };

  return (
    <section className="mx-auto max-w-6xl space-y-20 px-6 py-20">
      {/* Page title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-3xl font-bold text-transparent md:text-4xl dark:from-indigo-400 dark:to-purple-500">
          {t("projects", "title")}
        </h2>
      </motion.div>

      {/* ── Work Experience ── */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="mb-1 text-2xl font-bold">
            {t("projects", "work_title")}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t("projects", "work_description")}
          </p>
        </motion.div>

        <motion.div
          className="grid items-stretch gap-6 sm:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          {workProjects.map((project) => (
            <motion.div key={project.title} variants={cardVariants}>
              <ProjectCard {...project} lang={lang} labels={labels} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ── Personal Projects ── */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="mb-1 text-2xl font-bold">
            {t("projects", "personal_title")}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t("projects", "personal_description")}
          </p>
        </motion.div>

        <motion.div
          className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          {personalProjects.map((project) => (
            <motion.div key={project.title} variants={cardVariants}>
              <ProjectCard {...project} lang={lang} labels={labels} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
