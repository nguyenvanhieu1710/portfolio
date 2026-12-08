"use client";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { useLang } from "@/contexts/language/LanguageContext";

export default function ContactCta() {
  const { t } = useLang();

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-8 text-center shadow-sm dark:border-indigo-900/40 dark:from-indigo-950/40 dark:via-gray-900 dark:to-purple-950/30 md:p-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100 md:text-3xl">
            {t("home", "cta_title")}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-gray-600 dark:text-gray-400 md:text-base">
            {t("home", "cta_description")}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500"
            >
              {t("home", "cta_contact")}
              <ArrowRight size={16} />
            </Link>

            <a
              href="mailto:hieunv.dev.work@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white/70 px-6 py-3 text-sm font-semibold text-gray-800 transition hover:border-indigo-400 dark:border-gray-700 dark:bg-gray-900/70 dark:text-gray-100 dark:hover:border-indigo-600"
            >
              <Mail size={16} />
              {t("home", "cta_email")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
