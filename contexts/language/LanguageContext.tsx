"use client";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { Lang, Translations, TranslationKey } from "@/locales/types";
import enTranslations from "@/locales/en/index";
import viTranslations from "@/locales/vi/index";

const translations: Translations = {
  en: enTranslations,
  vi: viTranslations,
};

type LangContextType = {
  lang: Lang;
  toggleLang: () => void;
  t: <K extends keyof TranslationKey>(
    namespace: K,
    key?: K extends keyof TranslationKey ? keyof TranslationKey[K] & string : never
  ) => string;
  changeLanguage: (lang: Lang) => void;
};

const LanguageContext = createContext<LangContextType>({
  lang: "en",
  toggleLang: () => {},
  t: (namespace, key) => (key as string) || (namespace as string),
  changeLanguage: () => {},
});

const subscribeToLang = (onStoreChange: () => void) => {
  if (typeof window === "undefined") return () => {};

  const handleChange = () => onStoreChange();
  window.addEventListener("storage", handleChange);
  window.addEventListener("langchange", handleChange);

  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener("langchange", handleChange);
  };
};

const getClientLang = (): Lang => {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem("lang");
  return stored === "vi" ? "vi" : "en";
};

const getServerLang = (): Lang => "en";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeToLang,
    getClientLang,
    getServerLang
  );

  const changeLanguage = useCallback((newLang: Lang) => {
    window.localStorage.setItem("lang", newLang);
    document.documentElement.lang = newLang;
    window.dispatchEvent(new Event("langchange"));
  }, []);

  const toggleLang = useCallback(() => {
    changeLanguage(lang === "en" ? "vi" : "en");
  }, [changeLanguage, lang]);

  const t = useMemo<LangContextType["t"]>(() => {
    return ((namespace: keyof TranslationKey, key?: string) => {
      const namespaceTranslations = translations[lang][namespace];

      if (
        key &&
        namespaceTranslations &&
        typeof namespaceTranslations === "object" &&
        key in namespaceTranslations
      ) {
        return (namespaceTranslations as Record<string, unknown>)[
          key
        ] as string;
      }

      if (!key && typeof namespaceTranslations === "string") {
        return namespaceTranslations;
      }

      return key || namespace;
    }) as LangContextType["t"];
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      toggleLang,
      t,
      changeLanguage,
    }),
    [lang, toggleLang, t, changeLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLang must be used within a LanguageProvider");
  }
  return context;
};
