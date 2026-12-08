"use client";
import { motion } from "framer-motion";
import {
  FileText,
  GitBranch,
  Layers,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/contexts/language/LanguageContext";
import { coreSkills, familiarSkills } from "@/data/skills";
import SkillCard from "./SkillCard";

export default function SkillGrid() {
  const { t } = useLang();

  const principles: {
    icon: LucideIcon;
    title: string;
    description: string;
  }[] = [
    {
      icon: Layers,
      title: t("skills", "principle_1_title"),
      description: t("skills", "principle_1_desc"),
    },
    {
      icon: GitBranch,
      title: t("skills", "principle_2_title"),
      description: t("skills", "principle_2_desc"),
    },
    {
      icon: ShieldCheck,
      title: t("skills", "principle_3_title"),
      description: t("skills", "principle_3_desc"),
    },
    {
      icon: FileText,
      title: t("skills", "principle_4_title"),
      description: t("skills", "principle_4_desc"),
    },
  ];

  return (
    <section className="mx-auto max-w-6xl space-y-20 px-6 py-20">
      {/* Header */}
      <div className="text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-3xl font-bold text-transparent md:text-4xl dark:from-indigo-400 dark:to-purple-500"
        >
          {t("skills", "title")}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-gray-600 dark:text-gray-300"
        >
          {t("skills", "description")}
        </motion.p>
      </div>

      {/* ── Core stack ── */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="mb-1 text-2xl font-bold">
            {t("skills", "technologies_title")}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t("skills", "technologies_description")}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.04 } },
          }}
        >
          {coreSkills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                },
              }}
            >
              <SkillCard {...skill} />
            </motion.div>
          ))}
        </motion.div>

        {/* Also familiar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900"
        >
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            {t("skills", "familiar_title")}
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t("skills", "familiar_description")}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {familiarSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── How I work ── */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h3 className="mb-1 text-2xl font-bold">
            {t("skills", "soft_skills_title")}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {t("skills", "soft_skills_description")}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {principles.map((principle) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={principle.title}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
                }}
                className="flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-indigo-300 hover:shadow-indigo-500/10 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-700"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500 dark:bg-indigo-900/30">
                  <Icon size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                    {principle.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                    {principle.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
