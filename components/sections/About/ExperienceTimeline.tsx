"use client";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { useLang } from "@/contexts/language/LanguageContext";

const icons = {
  work: Briefcase,
  education: GraduationCap,
};

type ExperienceItem = {
  year: string;
  title: string;
  place: string;
  description: string;
  type?: "work" | "education";
  current?: boolean;
};

export default function ExperienceTimeline() {
  const { t } = useLang();

  const experienceItems = t(
    "about",
    "experienceItems"
  ) as unknown as ExperienceItem[];
  const presentText = t("about", "experience_present");

  const formattedExperienceItems = (
    Array.isArray(experienceItems) ? experienceItems : []
  ).map((item) => ({
    ...item,
    year: item.year.replace("{{present}}", presentText),
    icon: item.type ? icons[item.type] : Briefcase,
  }));

  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center text-2xl font-bold tracking-tight"
      >
        {t("about", "experience_title")}
      </motion.h3>

      <div className="relative space-y-6 border-l border-indigo-400/30 pl-6 dark:border-indigo-500/20">
        {formattedExperienceItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={`${item.title}-${item.place}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative"
            >
              <div className="absolute -left-[29px] flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500 text-white shadow-md">
                <Icon size={14} />
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h4 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                    {item.title}
                  </h4>
                  {item.current && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                      {t("about", "experience_current")}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                  {item.place} • {item.year}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
