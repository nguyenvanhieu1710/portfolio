"use client";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { useLang } from "@/contexts/language/LanguageContext";
import SectionHeading from "@/components/shared/SectionHeading";

type ExperienceItem = {
  year: string;
  title: string;
  place: string;
  description: string;
  type?: "work" | "education";
  current?: boolean;
};

export default function ExperienceSnapshot() {
  const { t } = useLang();

  const rawItems = t(
    "about",
    "experienceItems"
  ) as unknown as ExperienceItem[];
  const items = (Array.isArray(rawItems) ? rawItems : []).filter(
    (item) => item.type === "work"
  );

  const presentText = t("about", "experience_present");

  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeading
        title={t("home", "experience_title")}
        description={t("home", "experience_description")}
        href="/about"
        linkLabel={t("home", "experience_link")}
      />

      <div className="mt-10 space-y-4">
        {items.map((item, index) => (
          <motion.div
            key={`${item.title}-${item.place}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900 sm:flex-row sm:items-start"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500 dark:bg-indigo-900/30">
              <Briefcase size={18} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
                  {item.title}
                </h3>
                {item.current && (
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                    {t("about", "experience_current")}
                  </span>
                )}
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {item.year.replace("{{present}}", presentText)}
                </span>
              </div>

              <p className="mt-0.5 text-sm font-medium text-indigo-500 dark:text-indigo-400">
                {item.place}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
