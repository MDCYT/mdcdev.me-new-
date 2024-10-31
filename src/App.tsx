import { useTheme } from './hooks/useTheme';
import { useLanguage } from './hooks/useLanguage';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ActivityCard from './components/ActivityCard';

function App() {
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLanguage } = useLanguage();

  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-purple-950 transition-colors`}>
      <Header 
        t={t.nav} 
        theme={theme}
        toggleTheme={toggleTheme}
        lang={lang}
        toggleLanguage={toggleLanguage}
      />
      <main>
        <Hero t={t.hero}>
          <ActivityCard t={t.activity} />
        </Hero>
        <Projects t={t.projects} />
        <Skills t={t.skills} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
    </div>
  );
}

export default App;