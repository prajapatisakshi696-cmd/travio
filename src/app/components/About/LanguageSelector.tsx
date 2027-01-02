"use client";

import { useTranslation } from "react-i18next";
import { Globe, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

const languages: Language[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
  { code: "es", name: "Spanish", nativeName: "Español", flag: "🇪🇸" },
  { code: "uk", name: "Ukrainian", nativeName: "Українська", flag: "🇺🇦" },
];

export default function LanguageSelector() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // This client-only flag prevents localStorage from causing an SSR hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const savedLang = localStorage.getItem("lang");
    if (savedLang && languages.find((l) => l.code === savedLang)) {
      i18n.changeLanguage(savedLang);
    }
  }, [i18n]);

  const changeLang = (langCode: string) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem("lang", langCode);
    setIsOpen(false);
  };

  const currentLanguage = languages.find((l) => l.code === i18n.language) || languages[0];

  if (!mounted) {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl shadow-md border border-blue-100">
      <h2 className="text-xl font-bold flex items-center gap-2 text-blue-900 mb-4">
        <Globe className="text-blue-600" /> {t("select_language")}
      </h2>

      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full px-6 py-3 bg-white border-2 border-blue-300 rounded-lg flex items-center justify-between hover:bg-blue-50 transition shadow-sm"
        >
          <div className="flex items-center gap-3">
            <span className="text-2xl">{currentLanguage.flag}</span>
            <div className="text-left">
              <p className="font-medium text-blue-900">{currentLanguage.name}</p>
              <p className="text-sm text-blue-600">{currentLanguage.nativeName}</p>
            </div>
          </div>
          <ChevronDown
            className={`text-blue-600 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-blue-200 rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLang(lang.code)}
                className={`w-full px-6 py-3 flex items-center gap-3 hover:bg-blue-50 transition border-b border-blue-100 last:border-b-0 ${
                  i18n.language === lang.code ? "bg-blue-100" : ""
                }`}
              >
                <span className="text-2xl">{lang.flag}</span>
                <div className="text-left flex-1">
                  <p className="font-medium text-blue-900">{lang.name}</p>
                  <p className="text-sm text-blue-600">{lang.nativeName}</p>
                </div>
                {i18n.language === lang.code && (
                  <span className="text-blue-600 font-bold">✓</span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="mt-4 text-lg text-gray-700">{t("welcome")}</p>
    </div>
  );
}
