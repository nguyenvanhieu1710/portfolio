"use client";

import { useLang } from "@/contexts/language/LanguageContext";
import ContactForm from "@/components/sections/Contact/ContactForm";
import ContactInfo from "@/components/sections/Contact/ContactInfo";

export default function ContactPageClient() {
  const { t } = useLang();

  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-indigo-50/20 to-white py-20 dark:from-gray-950 dark:via-gray-900/50 dark:to-gray-950">
      <section className="mb-12 px-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          {t("contact", "title")}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-600 dark:text-gray-400 md:text-base">
          {t("contact", "subtitle")}
        </p>
      </section>

      <div className="mx-auto grid max-w-5xl items-start gap-8 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <ContactInfo />
        <ContactForm />
      </div>
    </main>
  );
}
