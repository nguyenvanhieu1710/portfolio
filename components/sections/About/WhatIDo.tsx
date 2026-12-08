"use client";
import { motion } from "framer-motion";
import { Database, HeartPulse, Layers } from "lucide-react";
import { useLang } from "@/contexts/language/LanguageContext";

export default function WhatIDo() {
  const { t } = useLang();

  const items = [
    {
      icon: Layers,
      title: t("about", "what_1_title"),
      description: t("about", "what_1_desc"),
    },
    {
      icon: HeartPulse,
      title: t("about", "what_2_title"),
      description: t("about", "what_2_desc"),
    },
    {
      icon: Database,
      title: t("about", "what_3_title"),
      description: t("about", "what_3_desc"),
    },
  ];

  return (
    <section className="mx-auto max-w-5xl px-6 pb-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8 text-center"
      >
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          {t("about", "what_i_do_title")}
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {t("about", "what_i_do_description")}
        </p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:border-indigo-300 hover:shadow-indigo-500/10 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-700"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500 dark:bg-indigo-900/30">
                <Icon size={19} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-gray-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
