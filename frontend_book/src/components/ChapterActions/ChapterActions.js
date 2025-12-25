import React, { useState } from 'react';
import clsx from 'clsx';
import { useLanguage } from '@site/src/contexts/LanguageContext';
import styles from './ChapterActions.module.css';

export default function ChapterActions() {
  const [activeTab, setActiveTab] = useState('personalize');
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const { isUrduMode, toggleLanguage } = useLanguage();

  const toggleChatbot = () => {
    setIsChatbotOpen(!isChatbotOpen);
  };

  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          <div className={clsx('col col--12')}>
            <div className={styles.chapterActions}>
              <button
                className={styles.actionButton}
                onClick={() => setActiveTab('personalize')}
                aria-label="Personalize content"
              >
                <span className={styles.actionIcon}>🎓</span>
                <span>Personalize Content</span>
              </button>
              <button
                className={clsx(styles.actionButton, isUrduMode ? styles.active : '')}
                onClick={toggleLanguage}
                aria-label={isUrduMode ? "Switch to English" : "Translate to Urdu"}
              >
                <span className={styles.actionIcon}>🌐</span>
                <span>{isUrduMode ? 'English' : 'Urdu'}</span>
              </button>
              <button
                className={clsx(styles.actionButton, isChatbotOpen ? styles.active : '')}
                onClick={toggleChatbot}
                aria-label={isChatbotOpen ? "Close chapter chatbot" : "Open chapter chatbot"}
              >
                <span className={styles.actionIcon}>🤖</span>
                <span>Ask RAG Chatbot</span>
              </button>
            </div>
          </div>
        </div>

        {isChatbotOpen && (
          <div className={styles.chatbotContainer}>
            <div className={styles.chatbotHeader}>
              <h4>AI Assistant for this Chapter</h4>
              <button
                className={styles.closeButton}
                onClick={toggleChatbot}
                aria-label="Close chat"
              >
                ×
              </button>
            </div>
            <div className={styles.chatbotBody}>
              <div className={styles.chatMessages}>
                <div className={`${styles.message} ${styles.assistantMessage}`}>
                  Hello! I'm your AI assistant for this chapter. How can I help you understand the content better?
                </div>
              </div>
              <div className={styles.chatInputContainer}>
                <input
                  type="text"
                  className={styles.chatInput}
                  placeholder="Ask a question about this chapter..."
                  aria-label="Type your question"
                />
                <button className={styles.sendButton} aria-label="Send message">Send</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}