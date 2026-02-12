'use client';

import { useState, useRef, useCallback } from 'react';
import { useApp } from '@/context/AppContext';

export default function ChatInput() {
  const { state, sendMessage } = useApp();
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    const maxH = parseInt(getComputedStyle(el).maxHeight) || 120;
    el.style.height = Math.min(el.scrollHeight, maxH) + 'px';
  }, []);

  const handleSend = useCallback(() => {
    if (!text.trim() || state.isStreaming) return;
    sendMessage(text);
    setText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }, [text, state.isStreaming, sendMessage]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  return (
    <div className="chat-widget__input-area">
      <textarea
        ref={textareaRef}
        className="chat-widget__textarea"
        placeholder="Type your message..."
        rows={1}
        value={text}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
      />
      <button
        className="chat-widget__send-btn"
        onClick={handleSend}
        disabled={!text.trim() || state.isStreaming}
        aria-label="Send message"
      >
        <svg viewBox="0 0 24 24">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" fill="none" />
        </svg>
      </button>
    </div>
  );
}
