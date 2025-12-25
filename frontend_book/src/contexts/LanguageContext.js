import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const [isUrduMode, setIsUrduMode] = useState(false);

  // Check for saved language preference on initial load
  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage) {
      setLanguage(savedLanguage);
      setIsUrduMode(savedLanguage === 'ur');
    }
  }, []);

  const toggleLanguage = () => {
    const newLanguage = isUrduMode ? 'en' : 'ur';
    setLanguage(newLanguage);
    setIsUrduMode(!isUrduMode);
    localStorage.setItem('preferred-language', newLanguage);

    // In a real implementation, you would load the appropriate content here
    if (newLanguage === 'ur') {
      document.documentElement.setAttribute('lang', 'ur');
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.setAttribute('lang', 'en');
      document.documentElement.setAttribute('dir', 'ltr');
    }
  };

  const value = {
    language,
    isUrduMode,
    toggleLanguage,
    setLanguage: (lang) => {
      const isUrdu = lang === 'ur';
      setLanguage(lang);
      setIsUrduMode(isUrdu);
      localStorage.setItem('preferred-language', lang);

      if (isUrdu) {
        document.documentElement.setAttribute('lang', 'ur');
        document.documentElement.setAttribute('dir', 'rtl');
      } else {
        document.documentElement.setAttribute('lang', 'en');
        document.documentElement.setAttribute('dir', 'ltr');
      }
    }
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};