import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import la from "./locales/la.json";
import en from "./locales/en.json";

const savedLang = localStorage.getItem("lang") || "la";

i18n.use(initReactI18next).init({
  resources: {
    la: { translation: la },
    en: { translation: en },
  },
  lng: savedLang, // 👈 โหลดค่าจาก localStorage
  fallbackLng: "la",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
