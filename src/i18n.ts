import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import enTranslation from './locales/en/translation.json';
import arTranslation from './locales/ar/translation.json';

// Normalize legacy regional codes (e.g. ar-EG, en-US) stored in localStorage
try {
  const saved = localStorage.getItem('i18nextLng');
  if (saved && saved.toLowerCase().startsWith('ar') && saved !== 'ar') {
    localStorage.setItem('i18nextLng', 'ar');
  } else if (saved && saved.toLowerCase().startsWith('en') && saved !== 'en') {
    localStorage.setItem('i18nextLng', 'en');
  }
} catch {
  // ignore storage errors in restricted contexts
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enTranslation },
      ar: { translation: arTranslation }
    },
    supportedLngs: ['en', 'ar'],
    nonExplicitSupportedLngs: true,
    load: 'languageOnly',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
