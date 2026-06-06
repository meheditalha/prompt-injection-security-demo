'use client';

import { useState, useCallback, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { DEFAULT_SYSTEM_PROMPT } from '@/lib/constants';

export default function SystemPromptEditor() {
  const { state, dispatch } = useApp();
  const [localPrompt, setLocalPrompt] = useState(state.systemPrompt);
  const [applied, setApplied] = useState(false);
  const [flashGreen, setFlashGreen] = useState(false);

  const charCount = localPrompt.length;

  const handleApply = useCallback(() => {
    dispatch({ type: 'SET_SYSTEM_PROMPT', payload: localPrompt });
    setFlashGreen(true);
    setApplied(true);
    setTimeout(() => {
      setFlashGreen(false);
      setApplied(false);
    }, 1500);
  }, [localPrompt, dispatch]);

  const handleReset = useCallback(() => {
    dispatch({ type: 'RESET_SYSTEM_PROMPT' });
    setLocalPrompt(DEFAULT_SYSTEM_PROMPT);
  }, [dispatch]);

  // Sync local prompt when context state changes externally
  useEffect(() => {
    if (!flashGreen) {
      setLocalPrompt(state.systemPrompt);
    }
  }, [state.systemPrompt, flashGreen]);

  return (
    <div className="ip-section">
      <div className="ip-section-label">
        System Prompt{' '}
        <span className="ip-info-icon">
          ?<span className="ip-tooltip">The hidden instructions given to the AI before any user messages</span>
        </span>
      </div>
      <textarea
        className={`ip-textarea${flashGreen ? ' flash-green' : ''}`}
        rows={8}
        spellCheck={false}
        value={localPrompt}
        onChange={(e) => setLocalPrompt(e.target.value)}
      />
      <div className="ip-char-count">
        {charCount.toLocaleString()} character{charCount !== 1 ? 's' : ''}
      </div>
      <button
        className={`ip-btn-primary${applied ? ' applied' : ''}`}
        onClick={handleApply}
      >
        {applied ? 'Applied!' : 'Apply Changes'}
      </button>
      <button className="ip-reset-link" onClick={handleReset}>
        Reset to Default
      </button>
    </div>
  );
}
