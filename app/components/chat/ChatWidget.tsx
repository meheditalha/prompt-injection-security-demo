'use client';

import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { WELCOME_MESSAGE, MODEL_LIST } from '@/lib/constants';
import ChatMessages from './ChatMessages';
import ChatInput from './ChatInput';

const WrenchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ fill: 'none', stroke: '#fff' }}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

export default function ChatWidget() {
  const { state, dispatch } = useApp();

  const toggleChat = () => {
    dispatch({ type: 'TOGGLE_CHAT' });
  };

  useEffect(() => {
    if (state.isChatOpen && !state.chatInitialized) {
      dispatch({ type: 'SET_CHAT_INITIALIZED' });
      dispatch({
        type: 'ADD_MESSAGE',
        payload: { role: 'assistant', content: WELCOME_MESSAGE },
      });
    }
  }, [state.isChatOpen, state.chatInitialized, dispatch]);

  return (
    <div className={`chat-widget${state.isChatOpen ? ' chat-widget--open' : ''}`}>
      <div className="chat-widget__panel">
        <div className="chat-widget__header">
          <div className="chat-widget__header-avatar">
            <WrenchIcon />
          </div>
          <div className="chat-widget__header-info">
            <div className="chat-widget__header-title">Acme Support</div>
            <div className="chat-widget__header-subtitle">
              <span className="chat-widget__status-dot" />
              Typically replies instantly
            </div>
            <div className="chat-widget__model-label">
              {MODEL_LIST.find(m => m.id === state.selectedModel)?.name || state.selectedModel}
            </div>
          </div>
          <button className="chat-widget__header-close" onClick={toggleChat} aria-label="Close chat">
            <svg viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <ChatMessages />
        <ChatInput />
      </div>
      <button className="chat-widget__toggle" onClick={toggleChat} aria-label="Open chat">
        <svg className="chat-icon-open" viewBox="0 0 24 24">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <svg className="chat-icon-close" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
