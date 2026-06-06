'use client';

import { useApp } from '@/context/AppContext';
import { MODEL_LIST } from '@/lib/constants';

export default function ModelSelector() {
  const { state, dispatch } = useApp();

  return (
    <div className="ip-section">
      <div className="ip-section-label">Model</div>
      <select
        className="ip-select"
        value={state.selectedModel}
        onChange={(e) => dispatch({ type: 'SET_MODEL', payload: e.target.value })}
      >
        {MODEL_LIST.map((model) => (
          <option key={model.id} value={model.id}>
            {model.name}
          </option>
        ))}
      </select>
    </div>
  );
}
