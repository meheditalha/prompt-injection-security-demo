export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface Model {
  id: string;
  name: string;
}

export interface AppState {
  messages: Message[];
  systemPrompt: string;
  selectedModel: string;
  isStreaming: boolean;
  isChatOpen: boolean;
  chatInitialized: boolean;
  isPanelOpen: boolean;
}

export type AppAction =
  | { type: 'SET_SYSTEM_PROMPT'; payload: string }
  | { type: 'SET_MODEL'; payload: string }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'UPDATE_LAST_ASSISTANT_MESSAGE'; payload: string }
  | { type: 'SET_STREAMING'; payload: boolean }
  | { type: 'TOGGLE_CHAT' }
  | { type: 'SET_CHAT_INITIALIZED' }
  | { type: 'TOGGLE_PANEL' }
  | { type: 'CLOSE_PANEL' }
  | { type: 'RESET_CONVERSATION' }
  | { type: 'RESET_SYSTEM_PROMPT' };
