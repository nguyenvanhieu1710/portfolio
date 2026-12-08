"use client";
import { useState } from "react";
import {
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { useLang } from "@/contexts/language/LanguageContext";

export default function ContactInfo() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const email = t("about", "info_email");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be unavailable in some browsers; the mailto link still works.
    }
  };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
        {t("contact", "info_title")}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {t("contact", "info_description")}
      </p>

      <ul className="mt-6 space-y-4">
        <li className="flex items-start gap-3">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-900/30">
            <Mail size={16} className="text-indigo-500" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {t("contact", "email_label")}
            </p>
            <a
              href={`mailto:${email}`}
              className="block break-all text-sm font-medium text-gray-800 transition hover:text-indigo-600 dark:text-gray-100 dark:hover:text-indigo-400"
            >
              {email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="mt-1 flex w-fit cursor-pointer items-center gap-1 text-xs font-medium text-indigo-600 transition hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? t("contact", "copied") : t("contact", "copy_email")}
            </button>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-900/30">
            <MapPin size={16} className="text-indigo-500" />
          </span>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {t("contact", "location_label")}
            </p>
            <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
              {t("contact", "location_value")}
            </p>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-900/30">
            <Clock size={16} className="text-indigo-500" />
          </span>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
              {t("contact", "response_label")}
            </p>
            <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
              {t("contact", "response_value")}
            </p>
          </div>
        </li>
      </ul>

      <div className="mt-6 border-t border-gray-200 pt-5 dark:border-gray-800">
        <p className="text-xs font-medium uppercase tracking-wide text-gray-500 dark:text-gray-400">
          {t("contact", "direct_title")}
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <a
            href="https://github.com/nguyenvanhieu1710"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-gray-700 dark:text-gray-200 dark:hover:border-indigo-700 dark:hover:text-indigo-400"
          >
            <Github size={14} />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/nguyen-van-hieu-5bb863313"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-700 transition hover:border-indigo-300 hover:text-indigo-600 dark:border-gray-700 dark:text-gray-200 dark:hover:border-indigo-700 dark:hover:text-indigo-400"
          >
            <Linkedin size={14} />
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
