"use client";
import { motion } from "framer-motion";
import {
  Briefcase,
  Calendar,
  Mail,
  Globe,
  MapPin,
  Phone,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";
import { useLang } from "@/contexts/language/LanguageContext";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function PersonalInfo() {
  const { t } = useLang();

  const infoItems = [
    { icon: Briefcase, label: t("about", "info_role"), href: null },
    {
      icon: Phone,
      label: t("about", "info_phone"),
      href: `tel:${t("about", "info_phone").replace(/\s/g, "")}`,
    },
    { icon: Calendar, label: t("about", "info_dob"), href: null },
    {
      icon: Mail,
      label: t("about", "info_email"),
      href: `mailto:${t("about", "info_email")}`,
    },
    {
      icon: Globe,
      label: t("about", "info_website"),
      href: t("about", "info_website"),
    },
    { icon: MapPin, label: t("about", "info_location"), href: null },
  ];

  return (
    <section className="mx-auto max-w-5xl px-6 pb-16">
      <motion.div
        className="grid gap-8 md:grid-cols-2"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
      >
        {/* Personal Info Card */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
        >
          <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-indigo-600 dark:text-indigo-400">
            <span className="inline-block h-5 w-1 rounded-full bg-indigo-500" />
            {t("about", "info_title")}
          </h3>
          <ul className="space-y-3">
            {infoItems.map(({ icon: Icon, label, href }) => (
              <li
                key={label}
                className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300"
              >
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-900/30">
                  <Icon size={15} className="text-indigo-500" />
                </span>
                {href ? (
                  <Link
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="cursor-pointer truncate transition hover:text-indigo-500"
                  >
                    {label}
                  </Link>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Education Card */}
        <motion.div
          variants={itemVariants}
          className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
        >
          <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold text-indigo-600 dark:text-indigo-400">
            <span className="inline-block h-5 w-1 rounded-full bg-indigo-500" />
            {t("about", "education_title")}
          </h3>
          <div className="flex gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 dark:bg-indigo-900/30">
              <GraduationCap size={20} className="text-indigo-500" />
            </div>
            <div>
              <p className="font-semibold leading-snug text-gray-900 dark:text-gray-100">
                {t("about", "education_school")}
              </p>
              <p className="mt-1 text-sm text-indigo-600 dark:text-indigo-400">
                {t("about", "education_period")}
              </p>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {t("about", "education_major")}
              </p>
              <span className="mt-2 inline-block rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                {t("about", "education_gpa")}
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
