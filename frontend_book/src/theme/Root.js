import React from 'react';
import { LanguageProvider } from '@site/src/contexts/LanguageContext';
import GlobalChatbot from '@site/src/components/GlobalChatbot/GlobalChatbot';

export default function Root({children}) {
  return (
    <LanguageProvider>
      {children}
      <GlobalChatbot />
    </LanguageProvider>
  );
}