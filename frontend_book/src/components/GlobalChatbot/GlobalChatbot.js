import React, { useState, useEffect } from 'react';
import clsx from 'clsx';
import styles from './GlobalChatbot.module.css';

export default function GlobalChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI assistant for the AI-Native Textbook. How can I help you today?",
      sender: 'assistant',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputText.trim() === '') return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response after delay
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: "I understand your question about '" + inputText + "'. This is a simulated response. In a real implementation, I would use RAG to provide accurate answers based on the textbook content.",
        sender: 'assistant',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  // Add a global click handler to close the chat when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const chatbotContainer = document.getElementById('global-chatbot-container');
      const chatbotToggle = document.getElementById('chatbot-toggle');

      if (isOpen && chatbotContainer && !chatbotContainer.contains(event.target) &&
          chatbotToggle && !chatbotToggle.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      {/* Chatbot toggle button - appears in navbar */}
      <div
        id="chatbot-toggle"
        className={clsx(styles.chatbotToggle, isOpen ? styles.open : '')}
        onClick={toggleChatbot}
      >
        💬 Chat
      </div>

      {/* Chatbot container */}
      {isOpen && (
        <div
          id="global-chatbot-container"
          className={styles.chatbotContainer}
        >
          <div className={styles.chatbotHeader}>
            <div className={styles.chatbotTitle}>
              <span className={styles.chatbotIcon}>🤖</span>
              <span>AI Assistant</span>
            </div>
            <button
              className={styles.closeButton}
              onClick={toggleChatbot}
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          <div className={styles.chatMessages}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={clsx(
                  styles.message,
                  styles[`${message.sender}Message`]
                )}
              >
                {message.text}
              </div>
            ))}
            {isTyping && (
              <div className={clsx(styles.message, styles.assistantMessage)}>
                <span className={styles.typingIndicator}>
                  <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </span>
              </div>
            )}
          </div>

          <form onSubmit={handleSendMessage} className={styles.chatInputContainer}>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className={styles.chatInput}
              placeholder="Ask about the textbook content..."
              aria-label="Type your message"
            />
            <button
              type="submit"
              className={styles.sendButton}
              disabled={inputText.trim() === ''}
              aria-label="Send message"
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}