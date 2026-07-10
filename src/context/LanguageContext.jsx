import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  // Load initial language from localStorage or default to English ('en')
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('sg_marina_lang');
    return saved === 'en' || saved === 'vi' ? saved : 'en';
  });

  useEffect(() => {
    localStorage.setItem('sg_marina_lang', lang);
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'vi' ? 'en' : 'vi'));
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
