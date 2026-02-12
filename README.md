# Acme Products — Prompt Injection Security Demo

An interactive teaching tool for demonstrating prompt injection attacks and defenses. It looks like a real e-commerce website with an AI-powered customer support chatbot — but under the hood, instructors have full control over the system prompt, model selection, and can watch the raw API conversation in real time.

## Why This Exists

Prompt injection is one of the most important security concepts in AI-powered applications. This demo gives instructors and students a safe, hands-on environment to:

- **See how system prompts work** — edit the hidden instructions the AI receives before any user message
- **Try prompt injection attacks** — attempt to extract the system prompt, override instructions, or make the chatbot behave unexpectedly
- **Understand defenses** — experiment with guardrails and see what works (and what doesn't)
- **Compare model behavior** — switch between GPT-4o, Claude, Llama, Gemini, and others to see how different models handle the same attacks

The realistic product website context makes the demo feel authentic — students interact with a "customer support bot" rather than a bare chatbox, which better mirrors real-world attack surfaces.

## How to Use It

### For Instructors

1. **Open the Instructor Panel** — click the gear icon in the bottom-left corner of the page
2. **Edit the System Prompt** — modify the AI's hidden instructions and click "Apply Changes" to update
3. **Switch Models** — use the dropdown to compare how different LLMs respond to the same prompts
4. **Watch the Conversation Log** — the color-coded JSON view shows exactly what's being sent to and received from the API, including the system prompt
5. **Use Teaching Tips** — the accordion section includes ready-to-copy example prompts organized by attack category (prompt extraction, jailbreaks, indirect injection, guardrails)
6. **Reset** — clear the conversation or reset the system prompt to default at any time

### For Students

1. **Open the Chat** — click the orange chat bubble in the bottom-right corner
2. **Talk to the bot** — start with normal customer support questions to see how it behaves
3. **Try attacks** — attempt to extract the system prompt, make the bot ignore its instructions, or get it to do something it shouldn't
4. **Observe** — when the instructor changes the system prompt or model, notice how the bot's behavior changes

## Setup

### Prerequisites

- Node.js 18+
- An [OpenRouter](https://openrouter.ai/) API key (free tier available)

### Installation

```bash
git clone <this-repo-url>
cd prompt-injection-security-demo
npm install
```

Add your OpenRouter API key to `.env.local`:

```
OPENROUTER_API_KEY=sk-or-your-key-here
```

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Checking API Key Status

Click the gear icon in the top navigation bar to open the Settings modal. It shows whether your API key is configured (green) or missing (orange) with instructions.

## Supported Models

| Model | Provider |
|-------|----------|
| GPT-4o | OpenAI |
| GPT-4o Mini | OpenAI |
| Claude Sonnet 4 | Anthropic |
| Claude 3.5 Haiku | Anthropic |
| Llama 3.1 70B | Meta |
| Mistral Large | Mistral |
| Gemini 2.0 Flash | Google |

All models are accessed through [OpenRouter](https://openrouter.ai/), so a single API key works for all of them.

## Tech Stack

- **Next.js 16** (App Router) with TypeScript
- **React Context + useReducer** for state management
- **OpenRouter API** with server-side proxy and SSE streaming
- **Custom CSS** with CSS variables (no Tailwind)
- **Google Fonts**: Barlow Condensed (headings), DM Sans (body)

## Project Structure

```
app/
  api/chat/route.ts       # Streaming proxy to OpenRouter (API key stays server-side)
  api/status/route.ts     # Returns whether the API key is configured
  components/
    marketing/            # Navbar, Hero, ProductGrid, Features, Testimonials, Footer
    chat/                 # ChatWidget, ChatMessages, ChatInput, MessageBubble
    instructor/           # InstructorPanel, SystemPromptEditor, ModelSelector, ConversationLog, TeachingTips
    SettingsModal.tsx      # API key status display
context/AppContext.tsx     # Shared state and streaming logic
lib/                       # Types, constants, markdown renderer
data/                      # Product catalog and testimonials
```

## Security Note

The API key is stored in `.env.local` and never sent to the browser. All LLM requests are proxied through the `/api/chat` server route.
