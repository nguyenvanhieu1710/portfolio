"use client";
import { motion } from "framer-motion";
import { useLang } from "@/contexts/language/LanguageContext";
import { projects } from "@/data/projects";
import SectionHeading from "@/components/shared/SectionHeading";
import ProjectCard, {
  type ProjectCardLabels,
} from "@/components/sections/Projects/ProjectCard";

export default function FeaturedProjects() {
  const { t, lang } = useLang();
  const featured = projects.filter((project) => project.featured).slice(0, 3);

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
    <section className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        title={t("home", "featured_title")}
        description={t("home", "featured_description")}
        href="/projects"
        linkLabel={t("home", "view_all")}
      />

      <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <ProjectCard {...project} lang={lang} labels={labels} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
