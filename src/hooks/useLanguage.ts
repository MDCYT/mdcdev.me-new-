import { useState, useEffect } from 'react';
import { en } from '../i18n/en';
import { es } from '../i18n/es';
import type { Translations } from '../types/i18n';

type Language = 'en' | 'es';

export function useLanguage() {
  const [lang, setLang] = useState<Language>(() => {
    const savedLang = localStorage.getItem('lang') as Language;
    if (savedLang === 'en' || savedLang === 'es') return savedLang;
    return navigator.language.startsWith('es') ? 'es' : 'en';
  });

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  const translations: Record<Language, Translations> = { en, es };
  const t = translations[lang];

  const toggleLanguage = () => setLang(prev => prev === 'en' ? 'es' : 'en');

  return { lang, t, toggleLanguage };
}