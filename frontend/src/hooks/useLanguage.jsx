import { createContext, useContext, useEffect, useState } from 'react';

const LANG_KEY = 'koovil_lang';

const LanguageContext = createContext({
  lang: 'en',
  toggleLanguage: () => {},
  setLang: () => {},
  t: (en) => en,
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(LANG_KEY) || 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ta' : 'en'));
  };

  const t = (en, ta) => {
    if (lang === 'ta' && ta) return ta;
    return en;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
