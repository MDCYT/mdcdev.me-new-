import { Menu } from 'lucide-react';
import { useState } from 'react';
import SocialLinks from './SocialLinks';
import LanguageToggle from './LanguageToggle';

interface HeaderProps {
  t: {
    about: string;
    projects: string;
    skills: string;
    contact: string;
  },
  lang: 'en' | 'es';
  toggleLanguage: () => void;
}

export default function Header({ t, lang, toggleLanguage }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full bg-purple-900/90 backdrop-blur-sm z-50">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <a href="#" className="text-white font-bold text-xl">MDC</a>
          
          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            <Menu size={24} />
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks t={t} lang={lang} toggleLanguage={toggleLanguage} />
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pt-4 pb-3">
            <NavLinks mobile t={t} lang={lang} toggleLanguage={toggleLanguage} />
          </div>
        )}
      </nav>
    </header>
  );
}

function NavLinks({ mobile = false, t, lang, toggleLanguage }: { mobile?: boolean } & HeaderProps) {
  const baseClasses = "text-white hover:text-purple-300 transition-colors";
  const classes = mobile ? `${baseClasses} block py-2` : baseClasses;

  return (
    <div className={mobile ? "flex flex-col" : "flex items-center space-x-8"}>
      <a href="#about" className={classes}>{t.about}</a>
      <a href="#projects" className={classes}>{t.projects}</a>
      <a href="#skills" className={classes}>{t.skills}</a>
      <a href="#contact" className={classes}>{t.contact}</a>
      <SocialLinks className={mobile ? "flex space-x-4 pt-4" : "flex space-x-4"} />
      <LanguageToggle lang={lang} toggleLanguage={toggleLanguage} />
    </div>
  );
}