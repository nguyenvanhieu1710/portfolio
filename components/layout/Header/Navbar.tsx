"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "../../shared/ThemeToggle";
import MobileMenu from "./MobileMenu";
import { FileText, Menu, X, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/contexts/language/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, toggleLang, t } = useLang();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { key: "about", label: t("common", "about") },
    { key: "skills", label: t("common", "skills") },
    { key: "projects", label: t("common", "projects") },
    { key: "achievements", label: t("common", "achievements") },
    { key: "contact", label: t("common", "contact") },
  ];

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all print:hidden",
        scrolled
          ? "bg-white/70 dark:bg-gray-900/80 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="text-xl font-bold text-indigo-600 dark:text-indigo-400"
        >
          {t("common", "logo")}
          <span className="text-gray-800 dark:text-gray-200">.dev</span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-7">
          {menuItems.map(({ key, label }) => {
            const href = `/${key}`;
            const active = pathname === href;

            return (
              <Link
                key={key}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative group py-1 text-sm transition",
                  active
                    ? "font-medium text-indigo-600 dark:text-indigo-400"
                    : "text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400"
                )}
              >
                {label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-indigo-500 transition-all duration-300",
                    active
                      ? "w-full opacity-100"
                      : "w-0 opacity-0 group-hover:w-full group-hover:opacity-50"
                  )}
                />
              </Link>
            );
          })}
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          <Link
            href="/cv"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-gray-300 dark:border-gray-700 px-3 py-1.5 text-xs font-medium text-gray-700 dark:text-gray-200 hover:border-indigo-400 dark:hover:border-indigo-600 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            <FileText size={14} />
            {t("common", "resume")}
          </Link>

          {/* Theme toggle */}
          <ThemeToggle />

          {/* Language toggle */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-gray-600 dark:text-gray-300 hover:text-indigo-500 dark:hover:text-indigo-400 transition cursor-pointer"
            title={
              lang === "en" ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh"
            }
            aria-label={`${lang.toUpperCase()} — ${
              lang === "en" ? "Switch to Vietnamese" : "Chuyển sang tiếng Anh"
            }`}
          >
            <Globe size={17} />
            <motion.span
              key={lang}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="text-sm font-medium"
            >
              {lang.toUpperCase()}
            </motion.span>
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition cursor-pointer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </motion.nav>
  );
}
