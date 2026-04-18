import { useEffect, useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Header from './components/header-component/header';
import LandingPage from './pages/landing-page';
import Footer from './components/footer-component/footer';
import { useFollowPointer } from './context/use-follow-pointer';
import { motion } from "framer-motion";

function App() {
  const ref = useRef<HTMLDivElement>(null);
  const { x, y } = useFollowPointer(ref);
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState<'en' | 'ar'>(
    () => localStorage.getItem('language') as 'en' | 'ar' || 'ar'
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    return storedTheme ?? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  useEffect(() => {
    const direction = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', direction);
    document.documentElement.lang = language;
    i18n.changeLanguage(language);
    localStorage.setItem('language', language);
  }, [language, i18n]);

  const changeLanguage = () => {
    setLanguage(prevLang => (prevLang === 'en' ? 'ar' : 'en'));
  };

  useEffect(() => {
    document.body.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <>
      <motion.div
        ref={ref}
        className="w-4 h-4 md:flex hidden bg-primary rounded-full fixed top-0 left-0 pointer-events-none z-[9999] hover:scale-125 mix-blend-difference"
        style={{ x, y }}
      />
      <Header
        changeLanguage={changeLanguage}
        currentLanguage={language}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <LandingPage />
      <Footer/>
    </>
  );
}

export default App;
