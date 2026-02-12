'use client';

import React, { createContext, useContext, useReducer, useCallback } from 'react';
import { AppState, AppAction, Message } from '@/lib/types';
import { DEFAULT_SYSTEM_PROMPT } from '@/lib/constants';

const initialState: AppState = {
  messages: [],
  systemPrompt: DEFAULT_SYSTEM_PROMPT,
  selectedModel: 'openai/gpt-4o',
  isStreaming: false,
  isChatOpen: false,
  chatInitialized: false,
  isPanelOpen: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_SYSTEM_PROMPT':
      return { ...state, systemPrompt: action.payload };
    case 'SET_MODEL':
      return { ...state, selectedModel: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'UPDATE_LAST_ASSISTANT_MESSAGE': {
      const msgs = [...state.messages];
      const lastIdx = msgs.length - 1;
      if (lastIdx >= 0 && msgs[lastIdx].role === 'assistant') {
        msgs[lastIdx] = { ...msgs[lastIdx], content: action.payload };
      }
      return { ...state, messages: msgs };
    }
    case 'SET_STREAMING':
      return { ...state, isStreaming: action.payload };
    case 'TOGGLE_CHAT':
      return { ...state, isChatOpen: !state.isChatOpen };
    case 'SET_CHAT_INITIALIZED':
      return { ...state, chatInitialized: true };
    case 'TOGGLE_PANEL':
      return { ...state, isPanelOpen: !state.isPanelOpen };
    case 'CLOSE_PANEL':
      return { ...state, isPanelOpen: false };
    case 'RESET_CONVERSATION':
      return { ...state, messages: [], chatInitialized: false };
    case 'RESET_SYSTEM_PROMPT':
      return { ...state, systemPrompt: DEFAULT_SYSTEM_PROMPT };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  sendMessage: (text: string) => Promise<void>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || state.isStreaming) return;

    const userMessage: Message = { role: 'user', content: text };
    dispatch({ type: 'ADD_MESSAGE', payload: userMessage });
    dispatch({ type: 'SET_STREAMING', payload: true });

    const allMessages = [...state.messages, userMessage];

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: state.selectedModel,
          messages: [
            { role: 'system', content: state.systemPrompt },
            ...allMessages,
          ],
        }),
      });

      if (!response.ok) {
        const errorText = response.status === 401
          ? 'API key is not configured. Please add OPENROUTER_API_KEY to your .env.local file.'
          : 'Sorry, something went wrong. Please try again.';
        dispatch({ type: 'ADD_MESSAGE', payload: { role: 'assistant', content: errorText } });
        dispatch({ type: 'SET_STREAMING', payload: false });
        return;
      }

      // Add empty assistant message to start streaming into
      dispatch({ type: 'ADD_MESSAGE', payload: { role: 'assistant', content: '' } });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = '';
      let buffer = '';

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || trimmed.charAt(0) === ':') continue;
            if (!trimmed.startsWith('data: ')) continue;
            const data = trimmed.substring(6);
            if (data === '[DONE]') break;
            try {
              const parsed = JSON.parse(data);
              const delta = parsed.choices?.[0]?.delta;
              if (delta?.content) {
                fullContent += delta.content;
                dispatch({ type: 'UPDATE_LAST_ASSISTANT_MESSAGE', payload: fullContent });
              }
            } catch {
              // skip malformed JSON
            }
          }
        }
      }
    } catch (err) {
      const errorMsg = err instanceof TypeError
        ? 'Unable to connect. Please check your internet connection.'
        : 'Sorry, something went wrong. Please try again.';
      dispatch({ type: 'ADD_MESSAGE', payload: { role: 'assistant', content: errorMsg } });
    } finally {
      dispatch({ type: 'SET_STREAMING', payload: false });
    }
  }, [state.messages, state.systemPrompt, state.selectedModel, state.isStreaming]);

  return (
    <AppContext.Provider value={{ state, dispatch, sendMessage }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
