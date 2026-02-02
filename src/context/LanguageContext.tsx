"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  LanguageCode,
  SUPPORTED_LANGUAGES,
  DEFAULT_LANGUAGE,
  LANGUAGE_STORAGE_KEY,
} from "@/constants/languages";
import { APP_VERSION, VERSION_STORAGE_KEY } from "@/constants/version";

import en from "@/locales/en.json";
import ko from "@/locales/ko.json";
import zhCN from "@/locales/zh-CN.json";
import zhTW from "@/locales/zh-TW.json";
import es from "@/locales/es.json";
import ar from "@/locales/ar.json";
import pt from "@/locales/pt.json";
import fr from "@/locales/fr.json";
import ja from "@/locales/ja.json";
import ru from "@/locales/ru.json";
import de from "@/locales/de.json";
import hi from "@/locales/hi.json";
import vi from "@/locales/vi.json";
import it from "@/locales/it.json";

type Translations = typeof en;

const translations: Record<LanguageCode, Translations> = {
  en,
  ko,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  es,
  ar,
  pt,
  fr,
  ja,
  ru,
  de,
  hi,
  vi,
  it,
};

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<LanguageCode>(DEFAULT_LANGUAGE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // 1. Version check and localStorage cleanup
    const storedVersion = localStorage.getItem(VERSION_STORAGE_KEY);
    if (storedVersion !== APP_VERSION) {
      // Version mismatch: Clear possibly corrupted or old structure storage
      // This helps prevent Supabase connection tangling as requested
      const lang = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      localStorage.clear();
      if (lang) localStorage.setItem(LANGUAGE_STORAGE_KEY, lang); // Keep language if exists
      localStorage.setItem(VERSION_STORAGE_KEY, APP_VERSION);
    }

    // 2. Determine initial language
    const storedLang = localStorage.getItem(
      LANGUAGE_STORAGE_KEY,
    ) as LanguageCode | null;

    if (storedLang && SUPPORTED_LANGUAGES.some((l) => l.code === storedLang)) {
      setLanguageState(storedLang);
    } else {
      // Get system language
      const systemLang = navigator.language.split("-")[0]; // simple match first
      const fullSystemLang = navigator.language; // exact match

      const matchedLang =
        SUPPORTED_LANGUAGES.find((l) => l.code === fullSystemLang) ||
        SUPPORTED_LANGUAGES.find((l) => l.code === systemLang);

      const initialLang = matchedLang ? matchedLang.code : DEFAULT_LANGUAGE;
      setLanguageState(initialLang);
      localStorage.setItem(LANGUAGE_STORAGE_KEY, initialLang);
    }

    setIsLoaded(true);
  }, []);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  };

  const t = (keyPath: string): string => {
    const keys = keyPath.split(".");
    let current: any = translations[language];

    for (const key of keys) {
      if (current && current[key]) {
        current = current[key];
      } else {
        // Fallback to English if not found in current language
        let fallback: any = translations[DEFAULT_LANGUAGE];
        for (const fKey of keys) {
          if (fallback && fallback[fKey]) {
            fallback = fallback[fKey];
          } else {
            return keyPath; // Key not found in English either
          }
        }
        return fallback;
      }
    }
    return current;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div style={{ visibility: isLoaded ? "visible" : "hidden" }}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
