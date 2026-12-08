"use client";
import Link from "next/link";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useLang } from "@/contexts/language/LanguageContext";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/nguyenvanhieu1710",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/nguyen-van-hieu-5bb863313",
    icon: Linkedin,
  },
];

export default function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();

  const navigation = [
    { href: "/about", label: t("common", "about") },
    { href: "/skills", label: t("common", "skills") },
    { href: "/projects", label: t("common", "projects") },
    { href: "/achievements", label: t("common", "achievements") },
    { href: "/contact", label: t("common", "contact") },
  ];

  return (
    <footer className="border-t border-gray-200 bg-white/60 dark:border-gray-800 dark:bg-gray-950/60 print:hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            className="text-xl font-bold text-indigo-600 dark:text-indigo-400"
          >
            {t("common", "logo")}
            <span className="text-gray-800 dark:text-gray-200">.dev</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {t("common", "footer_tagline")}
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <MapPin size={14} className="text-indigo-500" />
            {t("about", "info_location")}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {t("common", "navigation")}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-gray-600 transition hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {t("common", "contact")}
          </h3>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={`mailto:${t("about", "info_email")}`}
                className="inline-flex items-center gap-2 text-sm text-gray-600 transition hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
              >
                <Mail size={14} className="text-indigo-500" />
                {t("about", "info_email")}
              </a>
            </li>
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-gray-600 transition hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
                  >
                    <Icon size={14} className="text-indigo-500" />
                    {social.name}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-gray-500 dark:text-gray-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} Nguyen Van Hieu. {t("common", "footer_rights")}
          </p>
          <p>{t("common", "built_with")}</p>
        </div>
      </div>
    </footer>
  );
}
