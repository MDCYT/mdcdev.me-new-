interface LanguageToggleProps {
  lang: 'en' | 'es';
  toggleLanguage: () => void;
}

export default function LanguageToggle({ lang, toggleLanguage }: LanguageToggleProps) {
  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1 rounded-lg bg-purple-100 dark:bg-purple-800 text-purple-900 dark:text-purple-100 font-medium"
    >
      {lang === 'en' ? 'ES' : 'EN'}
    </button>
  );
}