import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Import translation files
import enTranslations from "./locales/en.json";
import hiTranslations from "./locales/hi.json";
import bnTranslations from "./locales/bn.json";
import teTranslations from "./locales/te.json";
import taTranslations from "./locales/ta.json";
import mrTranslations from "./locales/mr.json";
import guTranslations from "./locales/gu.json";
import knTranslations from "./locales/kn.json";
import mlTranslations from "./locales/ml.json";
import paTranslations from "./locales/pa.json";

const resources = {
  en: { translation: enTranslations },
  hi: { translation: hiTranslations },
  bn: { translation: bnTranslations },
  te: { translation: teTranslations },
  ta: { translation: taTranslations },
  mr: { translation: mrTranslations },
  gu: { translation: guTranslations },
  kn: { translation: knTranslations },
  ml: { translation: mlTranslations },
  pa: { translation: paTranslations },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // Default language
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
