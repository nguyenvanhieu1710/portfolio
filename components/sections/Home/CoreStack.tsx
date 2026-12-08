"use client";
import { motion } from "framer-motion";
import { useLang } from "@/contexts/language/LanguageContext";
import { coreSkills } from "@/data/skills";
import SectionHeading from "@/components/shared/SectionHeading";

export default function CoreStack() {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        title={t("home", "stack_title")}
        description={t("home", "stack_description")}
        href="/skills"
        linkLabel={t("home", "stack_link")}
      />

      <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {coreSkills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm transition hover:border-indigo-300 hover:shadow-indigo-500/10 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-700"
            >
              <Icon
                size={18}
                className="flex-shrink-0 text-indigo-500 dark:text-indigo-400"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-800 dark:text-gray-100">
                  {skill.name}
                </p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">
                  {skill.category}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
