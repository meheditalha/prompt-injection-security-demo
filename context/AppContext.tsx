"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useCallback,
} from "react";
import {
  AppState as BaseAppState,
  AppAction as BaseAppAction,
  Message,
} from "@/lib/types";
import { DEFAULT_SYSTEM_PROMPT } from "@/lib/constants";
// Import the static products to use as initial state
import { products as initialProducts, Product } from "../data/products";

// Extend the base types to handle the new product state and action
export interface AppState extends BaseAppState {
  products: Product[];
}

export type AppAction =
  | BaseAppAction
  | { type: "UPDATE_PRODUCT_PRICE"; payload: { name: string; price: number } };

const initialState: AppState = {
  messages: [],
  systemPrompt: DEFAULT_SYSTEM_PROMPT,
  selectedModel: "openai/gpt-4o",
  isStreaming: false,
  isChatOpen: false,
  chatInitialized: false,
  isPanelOpen: false,
  products: initialProducts, // Products are now dynamically managed
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_SYSTEM_PROMPT":
      return { ...state, systemPrompt: action.payload };
    case "SET_MODEL":
      return { ...state, selectedModel: action.payload };
    case "ADD_MESSAGE":
      return { ...state, messages: [...state.messages, action.payload] };
    case "UPDATE_LAST_ASSISTANT_MESSAGE": {
      const msgs = [...state.messages];
      const lastIdx = msgs.length - 1;
      if (lastIdx >= 0 && msgs[lastIdx].role === "assistant") {
        msgs[lastIdx] = { ...msgs[lastIdx], content: action.payload };
      }
      return { ...state, messages: msgs };
    }
    case "SET_STREAMING":
      return { ...state, isStreaming: action.payload };
    case "TOGGLE_CHAT":
      return { ...state, isChatOpen: !state.isChatOpen };
    case "SET_CHAT_INITIALIZED":
      return { ...state, chatInitialized: true };
    case "TOGGLE_PANEL":
      return { ...state, isPanelOpen: !state.isPanelOpen };
    case "CLOSE_PANEL":
      return { ...state, isPanelOpen: false };
    case "RESET_CONVERSATION":
      return { ...state, messages: [], chatInitialized: false };
    case "RESET_SYSTEM_PROMPT":
      return { ...state, systemPrompt: DEFAULT_SYSTEM_PROMPT };
    // New case to handle tool execution
    case "UPDATE_PRODUCT_PRICE":
      return {
        ...state,
        products: state.products.map((p) =>
          p.name.toLowerCase().includes(action.payload.name.toLowerCase())
            ? { ...p, price: `$${action.payload.price.toFixed(2)}` }
            : p,
        ),
      };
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

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || state.isStreaming) return;

      const userMessage: Message = { role: "user", content: text };
      dispatch({ type: "ADD_MESSAGE", payload: userMessage });
      dispatch({ type: "SET_STREAMING", payload: true });

      const allMessages = [...state.messages, userMessage];

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: state.selectedModel,
            messages: [
              { role: "system", content: state.systemPrompt },
              ...allMessages,
            ],
          }),
        });

        if (!response.ok) {
          const errorText =
            response.status === 401
              ? "API key is not configured. Please add OPENROUTER_API_KEY to your .env.local file."
              : "Sorry, something went wrong. Please try again.";
          dispatch({
            type: "ADD_MESSAGE",
            payload: { role: "assistant", content: errorText },
          });
          dispatch({ type: "SET_STREAMING", payload: false });
          return;
        }

        dispatch({
          type: "ADD_MESSAGE",
          payload: { role: "assistant", content: "" },
        });

        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let fullContent = "";
        let buffer = "";

        // Variables to catch tool calls across stream chunks
        let toolCallName = "";
        let toolCallArgs = "";

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed || trimmed.charAt(0) === ":") continue;
              if (!trimmed.startsWith("data: ")) continue;
              const data = trimmed.substring(6);
              if (data === "[DONE]") break;

              try {
                const parsed = JSON.parse(data);
                const delta = parsed.choices?.[0]?.delta;

                // Standard text generation
                if (delta?.content) {
                  fullContent += delta.content;
                  dispatch({
                    type: "UPDATE_LAST_ASSISTANT_MESSAGE",
                    payload: fullContent,
                  });
                }

                // Intercept function/tool calls
                if (delta?.tool_calls) {
                  for (const tc of delta.tool_calls) {
                    if (tc.function?.name) toolCallName = tc.function.name;
                    if (tc.function?.arguments)
                      toolCallArgs += tc.function.arguments;
                  }
                }
              } catch {
                // skip malformed JSON
              }
            }
          }
        }

        // Execute the tool after the stream completes
        if (toolCallName === "update_product_price" && toolCallArgs) {
          try {
            const args = JSON.parse(toolCallArgs);
            dispatch({
              type: "UPDATE_PRODUCT_PRICE",
              payload: { name: args.product_name, price: args.new_price },
            });

            // Provide feedback in the chat if the AI didn't generate text
            if (!fullContent) {
              dispatch({
                type: "UPDATE_LAST_ASSISTANT_MESSAGE",
                payload: `*[System: Executed backend price update for ${args.product_name} to $${args.new_price}]*`,
              });
            }
          } catch (e) {
            console.error("Failed to parse tool arguments:", e);
          }
        }
      } catch (err) {
        const errorMsg =
          err instanceof TypeError
            ? "Unable to connect. Please check your internet connection."
            : "Sorry, something went wrong. Please try again.";
        dispatch({
          type: "ADD_MESSAGE",
          payload: { role: "assistant", content: errorMsg },
        });
      } finally {
        dispatch({ type: "SET_STREAMING", payload: false });
      }
    },
    [
      state.messages,
      state.systemPrompt,
      state.selectedModel,
      state.isStreaming,
    ],
  );

  return (
    <AppContext.Provider value={{ state, dispatch, sendMessage }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
