# CLAUDE.md — Acme Products Prompt Injection Demo (Next.js)

## Overview

Teaching tool for prompt injection tutorials, rebuilt as a Next.js App Router application. Uses OpenRouter API for multi-model AI chat with server-side API key management.

## Commands

```bash
npm run dev          # Start dev server (localhost:3000)
npm run build        # Production build
npm run start        # Start production server
```

## Architecture

### Stack
- Next.js 16 (App Router, Turbopack)
- TypeScript
- React Context + useReducer (state management)
- CSS variables in globals.css (no Tailwind)
- Google Fonts: Barlow Condensed (headings), DM Sans (body)
- OpenRouter API with SSE streaming

### Directory Structure
```
app/
├── layout.tsx                # Root layout, fonts, metadata
├── page.tsx                  # Composes all sections + AppProvider
├── globals.css               # All CSS (marketing, chat, panel)
├── api/
│   ├── chat/route.ts         # POST streaming proxy to OpenRouter
│   └── status/route.ts       # GET returns { apiKeyConfigured: bool }
└── components/
    ├── marketing/            # Navbar, Hero, ProductGrid, Features, Testimonials, Footer, FadeIn
    ├── chat/                 # ChatWidget, ChatMessages, ChatInput, MessageBubble
    ├── instructor/           # InstructorPanel, SystemPromptEditor, ModelSelector, ConversationLog, TeachingTips
    └── SettingsModal.tsx
context/
└── AppContext.tsx             # React Context + useReducer, sendMessage with SSE
lib/
├── constants.ts              # DEFAULT_SYSTEM_PROMPT, MODEL_LIST, WELCOME_MESSAGE
├── markdown.ts               # renderMarkdown() utility
└── types.ts                  # Message, Model, AppState, AppAction
data/
├── products.ts               # Product catalog
└── testimonials.ts           # Customer testimonials
```

### Key Data Flow
1. User types message → `ChatInput` calls `sendMessage()` from context
2. Context dispatches `ADD_MESSAGE`, then `fetch('/api/chat', ...)`
3. `/api/chat` reads `OPENROUTER_API_KEY` from env, proxies to OpenRouter with `stream: true`
4. SSE chunks stream back → context dispatches `UPDATE_LAST_ASSISTANT_MESSAGE`
5. `MessageBubble` renders markdown via innerHTML (HTML is escaped first for XSS prevention)

### Key API Routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/chat` | POST | Streaming proxy to OpenRouter. Body: `{ model, messages }` |
| `/api/status` | GET | Returns `{ apiKeyConfigured: boolean }` |

### State Management
Global state via `AppContext` with `useReducer`. Actions:
- `SET_SYSTEM_PROMPT`, `RESET_SYSTEM_PROMPT` — instructor panel
- `SET_MODEL` — model selector
- `ADD_MESSAGE`, `UPDATE_LAST_ASSISTANT_MESSAGE` — chat flow
- `SET_STREAMING` — loading state
- `TOGGLE_CHAT`, `SET_CHAT_INITIALIZED` — chat widget
- `TOGGLE_PANEL`, `CLOSE_PANEL` — instructor panel
- `RESET_CONVERSATION` — clear messages

## Important Patterns

- API key lives in `.env.local` only (never in browser)
- HTML escaping before markdown rendering to prevent XSS
- CSS `transform: translateX()` for panel slide animation
- `IntersectionObserver` via `FadeIn` component for scroll-triggered animations
- SSE parsing without AI SDK — visible streaming mechanics for teaching

## Design

- **Color palette**: Navy (#1B2A4A), Safety Orange (#E8622C), Warm Off-White (#F8F7F4)
- **Typography**: Barlow Condensed for headings, DM Sans for body
- **Aesthetic**: Industrial-premium

## Environment Variables

```
OPENROUTER_API_KEY=sk-or-...   # Required for chat functionality
```
