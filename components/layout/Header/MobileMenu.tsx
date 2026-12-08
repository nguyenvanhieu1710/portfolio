"use client";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/contexts/language/LanguageContext";

export default function MobileMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const { t } = useLang();

  const menuItems = [
    { key: "about", label: t("common", "about") },
    { key: "skills", label: t("common", "skills") },
    { key: "projects", label: t("common", "projects") },
    { key: "achievements", label: t("common", "achievements") },
    { key: "contact", label: t("common", "contact") },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="absolute top-16 left-0 w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shadow-lg z-50 md:hidden"
        >
          <nav
            aria-label={t("common", "navigation")}
            className="flex flex-col px-6 py-4"
          >
            {menuItems.map(({ key, label }) => {
              const href = `/${key}`;
              const active = pathname === href;

              return (
                <Link
                  key={key}
                  href={href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "border-b border-gray-100 dark:border-gray-800 py-3 text-base font-medium transition last:border-0",
                    active
                      ? "text-indigo-600 dark:text-indigo-400"
                      : "text-gray-800 dark:text-gray-100 hover:text-indigo-500"
                  )}
                >
                  {label}
                </Link>
              );
            })}

            <Link
              href="/cv"
              onClick={onClose}
              className="mt-3 inline-flex items-center gap-2 self-start rounded-full border border-gray-300 dark:border-gray-700 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:border-indigo-400 dark:hover:border-indigo-600 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
            >
              <FileText size={15} />
              {t("common", "resume")}
            </Link>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
