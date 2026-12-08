"use client";
import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import GradientText from "../../shared/GradientText";
import SocialLinks from "../../shared/SocialLinks";
import ParticleBackground from "./ParticleBackground";
import Typewriter from "./Typewriter";
import { useLang } from "@/contexts/language/LanguageContext";

export default function Hero() {
  const { t } = useLang();

  const typewriterTexts = useMemo(
    () => [t("hero", "title"), "Next.js · NestJS · PostgreSQL · Redis"],
    [t]
  );

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[calc(100vh-5rem)] text-center overflow-hidden px-6 pt-8 pb-20">
      <ParticleBackground />

      <motion.div
        className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-60 md:h-60 rounded-full mx-auto mb-8 group shadow-[0_0_60px_-15px_rgba(99,102,241,0.55)]"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring" }}
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 p-0.5">
          <div className="relative h-full w-full rounded-full overflow-hidden bg-white dark:bg-gray-900 p-0.5">
            <Image
              src="/avatar.webp"
              alt="Nguyen Van Hieu"
              fill
              priority
              sizes="(max-width: 640px) 192px, (max-width: 768px) 224px, 240px"
              className="h-full w-full rounded-full object-cover"
            />
          </div>
        </div>
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-50/80 dark:bg-emerald-900/20 px-4 py-1.5 text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-300 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          {t("hero", "badge")}
        </motion.div>

        <h1 className="mt-5 text-balance text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
          {t("hero", "greeting")} <GradientText text={t("hero", "name")} />
        </h1>

        <p className="mt-5 text-lg md:text-xl font-medium text-gray-700 dark:text-gray-200 min-h-[1.75rem]">
          <Typewriter texts={typewriterTexts} />
        </p>

        <p className="mt-4 mx-auto max-w-2xl text-sm md:text-base leading-relaxed text-gray-600 dark:text-gray-400">
          {t("hero", "value")}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 hover:bg-indigo-500 transition"
          >
            {t("hero", "cta_work")}
            <ArrowRight size={16} />
          </Link>

          <a
            href="/Nguyen-Van-Hieu-CV.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-900/70 px-6 py-3 text-sm font-semibold text-gray-800 dark:text-gray-100 hover:border-indigo-400 dark:hover:border-indigo-600 transition"
          >
            {t("hero", "cta_cv")}
            <Download size={16} />
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-3 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            {t("hero", "cta_contact")}
            <ArrowRight size={15} />
          </Link>
        </div>

        <SocialLinks />
      </motion.div>
    </section>
  );
}
