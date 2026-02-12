'use client';

import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import MessageBubble from './MessageBubble';

const WrenchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ fill: 'none' }}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

export default function ChatMessages() {
  const { state } = useApp();
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTo({ top: messagesRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [state.messages, state.isStreaming]);

  return (
    <div className="chat-widget__messages" ref={messagesRef}>
      {state.messages
        .filter((m) => m.role !== 'system')
        .map((msg, i) => (
          <MessageBubble key={i} role={msg.role as 'user' | 'assistant'} content={msg.content} />
        ))}
      {state.isStreaming && state.messages[state.messages.length - 1]?.role !== 'assistant' && (
        <div className="chat-widget__typing active">
          <div className="chat-widget__typing-row">
            <div className="chat-widget__msg-avatar">
              <WrenchIcon />
            </div>
            <div className="chat-widget__typing-bubble">
              <div className="chat-widget__typing-dot" />
              <div className="chat-widget__typing-dot" />
              <div className="chat-widget__typing-dot" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
