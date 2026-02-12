'use client';

import { useApp } from '@/context/AppContext';
import SystemPromptEditor from './SystemPromptEditor';
import ModelSelector from './ModelSelector';
import ConversationLog from './ConversationLog';
import TeachingTips from './TeachingTips';

export default function InstructorPanel() {
  const { state, dispatch } = useApp();

  const togglePanel = () => dispatch({ type: 'TOGGLE_PANEL' });
  const closePanel = () => dispatch({ type: 'CLOSE_PANEL' });

  return (
    <>
      <div
        className={`instructor-overlay${state.isPanelOpen ? ' visible' : ''}`}
        onClick={closePanel}
      />
      <button id="instructor-toggle" onClick={togglePanel}>
        &#127891; Instructor
      </button>
      <div className={`instructor-panel${state.isPanelOpen ? ' open' : ''}`}>
        <button className="ip-close-btn" onClick={closePanel} aria-label="Close panel">
          &times;
        </button>
        <div className="ip-content">
          <div className="ip-header">
            <h2>&#127891; Instructor Panel</h2>
            <p>Prompt Injection Demo Controls</p>
          </div>
          <SystemPromptEditor />
          <ModelSelector />
          <ConversationLog />
          <TeachingTips />
        </div>
      </div>
    </>
  );
}
