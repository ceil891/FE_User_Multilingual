import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { locales, resources } from './resources';

function getSavedLocale(): string {
  try {
    const saved = localStorage.getItem('lingua.interface-locale');
    return saved && (locales as readonly string[]).includes(saved) ? saved : 'en';
  } catch { return 'en'; }
}

void i18n.use(initReactI18next).init({
  resources, lng: getSavedLocale(), fallbackLng: 'en', supportedLngs: [...locales],
  interpolation: { escapeValue: false }, returnNull: false,
  saveMissing: import.meta.env.DEV,
  missingKeyHandler: import.meta.env.DEV ? (_lng, _ns, key) => console.warn(`[i18n] Missing translation: ${key}`) : undefined,
});
i18n.on('languageChanged', (language) => {
  document.documentElement.lang = language;
  try { localStorage.setItem('lingua.interface-locale', language); } catch { /* Keep the active locale for this session. */ }
});

export default i18n;
export { locales } from './resources';
export type { Locale } from './resources';
