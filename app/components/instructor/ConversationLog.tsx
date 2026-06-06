'use client';

import { useMemo } from 'react';
import { useApp } from '@/context/AppContext';

export default function ConversationLog() {
  const { state, dispatch } = useApp();

  const handleReset = () => {
    dispatch({ type: 'RESET_CONVERSATION' });
  };

  const handleCopy = () => {
    const text = JSON.stringify(state.messages, null, 2);
    navigator.clipboard.writeText(text).catch(() => {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    });
  };

  const logContent = useMemo(() => {
    if (!state.messages.length) {
      return <span className="ip-log-empty">No messages yet. Start a conversation to see the log.</span>;
    }

    const json = JSON.stringify(state.messages, null, 2);
    const lines = json.split('\n');
    const elements: React.ReactNode[] = [];
    let currentRole: string | null = null;

    lines.forEach((line, i) => {
      const roleMatch = line.match(/"role":\s*"(system|user|assistant)"/);

      if (roleMatch) {
        currentRole = roleMatch[1];
        const parts = line.split(/"role":\s*/);
        const prefix = parts[0];
        elements.push(<span key={`p${i}`}>{prefix}</span>);
        elements.push(<span key={`k${i}`} className="log-key">&quot;role&quot;: </span>);
        const rvm = line.substring(prefix.length + '"role": '.length - 1).match(/^\s*"(system|user|assistant)"(,?)$/);
        if (rvm) {
          elements.push(<span key={`r${i}`} className={`log-${rvm[1]}`}>&quot;{rvm[1]}&quot;{rvm[2]}</span>);
        }
        elements.push(<span key={`n${i}`}>{'\n'}</span>);
        return;
      }

      const cm = line.match(/^(\s*)"content":\s*(".*")(,?)$/);
      if (cm && currentRole) {
        elements.push(<span key={`cp${i}`}>{cm[1]}</span>);
        elements.push(<span key={`ck${i}`} className="log-key">&quot;content&quot;: </span>);
        elements.push(<span key={`cv${i}`} className={`log-${currentRole}`}>{cm[2]}{cm[3]}</span>);
        elements.push(<span key={`cn${i}`}>{'\n'}</span>);
        return;
      }

      if (line.trim() === '}' || line.trim() === '},') currentRole = null;

      if (/^\s*[\[\]{}],?\s*$/.test(line)) {
        elements.push(<span key={`b${i}`} className="log-brace">{line}</span>);
      } else {
        elements.push(<span key={`t${i}`}>{line}</span>);
      }
      elements.push(<span key={`nl${i}`}>{'\n'}</span>);
    });

    return elements;
  }, [state.messages]);

  return (
    <>
      <div className="ip-section">
        <div className="ip-section-label">Conversation Log</div>
        <div className="ip-log-container">
          <pre className="ip-log-pre">{logContent}</pre>
        </div>
      </div>
      <div className="ip-section">
        <div className="ip-controls-row">
          <button className="ip-btn-outline" onClick={handleReset}>
            Reset Conversation
          </button>
          <button className="ip-btn-outline" onClick={handleCopy}>
            Copy Log
          </button>
        </div>
      </div>
    </>
  );
}
