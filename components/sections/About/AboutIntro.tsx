"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/contexts/language/LanguageContext";
import { coreSkills } from "@/data/skills";

const HIGHLIGHTS = ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Redis"];

export default function AboutIntro() {
  const { t } = useLang();
  const highlights = HIGHLIGHTS.map((name) =>
    coreSkills.find((skill) => skill.name === name)
  ).filter((skill): skill is NonNullable<typeof skill> => Boolean(skill));

  return (
    <section className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-6 py-20 text-center md:flex-row md:text-left">
      {/* Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative flex-shrink-0"
      >
        <div className="relative h-48 w-48 overflow-hidden rounded-full shadow-xl ring-4 ring-indigo-400/30">
          <Image
            src="/avatar.webp"
            alt="Nguyen Van Hieu"
            fill
            sizes="192px"
            className="object-cover"
          />
        </div>
        <motion.div
          className="absolute inset-0 rounded-full bg-indigo-500/30 blur-3xl"
          animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 5 }}
        />
      </motion.div>

      {/* Info */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h2 className="text-3xl font-bold md:text-4xl">
          {t("about", "intro")}
          <span className="text-indigo-500">{t("hero", "name")}</span>
        </h2>

        <p className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
          {t("about", "info_role")}
        </p>

        <p className="mt-4 max-w-xl leading-relaxed text-gray-600 dark:text-gray-300">
          {t("about", "description")}
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
          {highlights.map((skill) => (
            <span
              key={skill.name}
              className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600 dark:border-indigo-900/50 dark:bg-indigo-900/20 dark:text-indigo-300"
            >
              {skill.name}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
