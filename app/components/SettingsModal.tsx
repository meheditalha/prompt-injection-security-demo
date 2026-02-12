'use client';

import { useState, useEffect } from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const [configured, setConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/status')
        .then((r) => r.json())
        .then((data) => setConfigured(data.apiKeyConfigured))
        .catch(() => setConfigured(false));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className={`settings-modal-overlay${isOpen ? ' active' : ''}`} onClick={onClose}>
      <div className="settings-modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="settings-modal__title">Settings</h2>

        <div style={{ marginBottom: '20px' }}>
          <label className="settings-modal__label">API Key Status</label>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 14px',
            background: configured ? '#F0FFF4' : '#FFF8F0',
            border: `1px solid ${configured ? '#C6F6D5' : '#F0C27A'}`,
            borderRadius: '10px',
            fontSize: '14px',
            color: configured ? '#276749' : '#8B6914',
          }}>
            <span style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: configured === null ? '#CBD5E0' : configured ? '#48BB78' : '#ED8936',
              flexShrink: 0,
            }} />
            {configured === null
              ? 'Checking...'
              : configured
                ? 'OpenRouter API key is configured'
                : 'API key not configured'}
          </div>
        </div>

        {!configured && configured !== null && (
          <div className="settings-modal__warning">
            To configure your API key, add it to <code style={{ background: 'rgba(0,0,0,0.08)', padding: '2px 6px', borderRadius: '4px', fontSize: '13px' }}>.env.local</code> in the project root:
            <pre style={{ marginTop: '8px', background: 'rgba(0,0,0,0.05)', padding: '8px 10px', borderRadius: '6px', fontSize: '12px', lineHeight: '1.5' }}>
              OPENROUTER_API_KEY=sk-or-v1-...
            </pre>
            Then restart the dev server.
          </div>
        )}

        <div className="settings-modal__actions">
          <button className="settings-modal__cancel-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
