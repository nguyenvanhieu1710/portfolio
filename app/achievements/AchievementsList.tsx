"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  Database,
  FileCode,
  Star,
  type LucideIcon,
} from "lucide-react";
import { achievements } from "@/data/achievements";
import { Separator } from "@radix-ui/react-separator";
import { useLang } from "@/contexts/language/LanguageContext";

const categoryKeys = ["all", "honor", "career", "certificate"] as const;

const categoryColors: Record<string, string> = {
  honor:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  award:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  certificate:
    "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  career:
    "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  personal: "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300",
};

const iconMap: Record<string, LucideIcon> = {
  star: Star,
  briefcase: Briefcase,
  "file-code": FileCode,
  database: Database,
  "code-2": Code2,
};

export default function AchievementsList() {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState<string>("all");
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 80%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const categoryLabels: Record<string, string> = {
    all: t("achievements", "categories_all"),
    honor: t("achievements", "categories_honor"),
    career: t("achievements", "categories_career"),
    certificate: t("achievements", "categories_certificate"),
  };

  const filtered =
    selected === "all"
      ? achievements
      : achievements.filter(
          (achievement) =>
            achievement.category.toLowerCase() === selected
        );

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center text-3xl font-bold tracking-tight"
      >
        {t("achievements", "title")}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mx-auto mt-3 max-w-xl text-center text-sm text-gray-600 dark:text-gray-400"
      >
        {t("achievements", "subtitle")}
      </motion.p>

      {/* Filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mb-12 mt-8 flex flex-wrap justify-center gap-3"
      >
        {categoryKeys.map((key) => (
          <button
            key={key}
            onClick={() => setSelected(key)}
            aria-pressed={selected === key}
            className={`cursor-pointer rounded-full border px-3 py-1 text-sm transition-all ${
              selected === key
                ? "border-indigo-600 bg-indigo-600 text-white"
                : "border-gray-300 hover:bg-gray-100 dark:border-gray-700 dark:hover:bg-gray-800"
            }`}
          >
            {categoryLabels[key]}
          </button>
        ))}
      </motion.div>

      {/* Timeline */}
      <div ref={timelineRef} className="relative">
        <div className="absolute bottom-0 left-[11px] top-0 w-[2px] rounded-full bg-gray-200 dark:bg-gray-800" />

        <motion.div
          className="absolute left-[11px] top-0 w-[2px] origin-top rounded-full bg-gradient-to-b from-indigo-500 to-purple-500"
          style={{ height: lineHeight }}
        />

        <div className="space-y-8">
          {filtered.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Award;
            const displayTitle = lang === "vi" ? item.titleVi : item.title;
            const displayDescription =
              lang === "vi" ? item.descriptionVi : item.description;
            const categoryLabel =
              categoryLabels[item.category.toLowerCase()] ?? item.category;

            return (
              <motion.div
                key={`${item.title}-${index}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="relative flex gap-5 pl-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.06 + 0.1,
                    type: "spring",
                    stiffness: 300,
                  }}
                  className="absolute left-0 top-4 z-10 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-indigo-500 shadow-md ring-4 ring-white dark:ring-gray-950"
                >
                  <Icon className="h-3 w-3 text-white" />
                </motion.div>

                <div className="flex-1 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-indigo-200 hover:shadow-indigo-500/10 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-800">
                  <div className="mb-1 flex items-start justify-between gap-2">
                    <h2 className="text-base font-semibold leading-snug text-gray-900 dark:text-gray-100">
                      {displayTitle}
                    </h2>
                    <span className="mt-0.5 whitespace-nowrap text-xs text-gray-400">
                      {item.year}
                    </span>
                  </div>
                  <Separator className="my-2 h-px bg-gray-100 dark:bg-gray-800" />
                  <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                    {displayDescription}
                  </p>
                  <span
                    className={`mt-3 inline-block rounded-full px-2.5 py-1 text-xs font-medium ${
                      categoryColors[item.category.toLowerCase()] ??
                      "bg-indigo-100 text-indigo-700"
                    }`}
                  >
                    {categoryLabel}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
