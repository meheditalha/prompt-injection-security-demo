'use client';

import { renderMarkdown } from '@/lib/markdown';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
}

function formatTimestamp(): string {
  return new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

// Wrench SVG icon used for assistant avatar
const WrenchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ fill: 'none' }}>
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

export default function MessageBubble({ role, content }: MessageBubbleProps) {
  const rendered = role === 'assistant'
    ? renderMarkdown(content)
    : content.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  return (
    <div className={`chat-widget__msg chat-widget__msg--${role}`}>
      <div className="chat-widget__msg-row">
        {role === 'assistant' && (
          <div className="chat-widget__msg-avatar">
            <WrenchIcon />
          </div>
        )}
        <div
          className="chat-widget__msg-bubble"
          dangerouslySetInnerHTML={{ __html: rendered }}
        />
      </div>
      <div className="chat-widget__msg-time">{formatTimestamp()}</div>
    </div>
  );
}
