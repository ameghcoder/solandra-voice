# Solandra Voice — System Flow

How **Solandra Voice** connects a visitor's browser, Gemini Live native audio, and Solandra's grounded knowledge API without ever exposing API keys or proxying audio through the server.

---

## 1. End-to-End Call & Grounded Lookup Sequence

```mermaid
sequenceDiagram
    autonumber
    actor Visitor
    participant Browser as Browser (React + Web Audio)
    participant Server as Express 5 Server (Cloud Run)
    participant Gemini as Gemini Live API (v1alpha)
    participant Solandra as Solandra API (api.solandra.io)

    Note over Browser,Server: 1. Start Voice Session (inside Start button click)
    Visitor->>Browser: Click "Start voice assistant"
    Browser->>Browser: Create 16 kHz mic & 24 kHz playback AudioContexts
    Browser->>Server: POST /api/token { demo }
    Server->>Gemini: ai.authTokens.create (uses=1, 60s start, 15m max, locked prompt + tool)
    Gemini-->>Server: Ephemeral token (auth_tokens/...)
    Server-->>Browser: { token, model }

    Note over Browser,Gemini: 2. Direct Bidirectional Audio (server never handles audio)
    Browser<<->>Gemini: WebSocket connect with ephemeral token
    Visitor->>Browser: Speaks in Hindi, Hinglish, or English
    Browser->>Gemini: 16 kHz mono PCM chunks (100 ms via AudioWorklet)

    Note over Browser,Solandra: 3. Grounded Factual Lookup
    Gemini-->>Browser: Spoken filler ("Ek second, check kar rahi hoon")
    Gemini->>Browser: toolCall: lookup_answer({ query: "English query" })
    Browser->>Server: POST /api/lookup { query, demo, callId }
    Server->>Solandra: POST /v1/public/widget/ask (X-Widget-Key, visitorRef)
    Solandra-->>Server: { answer, status, sources, actions }
    Server->>Server: Strip Markdown for voice, group PDF pages for cards
    Server-->>Browser: { forModel, forScreen }

    par Voice Response
        Browser->>Gemini: sendToolResponse(forModel)
        Gemini-->>Browser: 24 kHz PCM audio stream + transcript
        Browser-->>Visitor: Gapless audio playback (Aria speaks in visitor's language)
    and Visual Citations
        Browser-->>Visitor: Render source cards, status badge, & safe action buttons
    end

    Note over Visitor,Gemini: 4. Barge-In (Interrupt Any Time)
    Visitor->>Browser: Talks over Aria
    Gemini-->>Browser: serverContent.interrupted
    Browser->>Browser: Player.stop() clears queued AudioBufferSourceNodes
```

---

## 2. System Architecture

```mermaid
flowchart LR
    subgraph Client["Browser (React + shadcn/ui)"]
        UI["VoicePanel & SourcesPanel"]
        Hook["useVoiceSession Hook"]
        Mic["Mic AudioWorklet (16 kHz PCM)"]
        Play["Audio Player (24 kHz PCM)"]
        UI <--> Hook
        Mic --> Hook
        Hook --> Play
    end

    subgraph GCP["Google Cloud Run (asia-south1)"]
        API["Express 5 Server"]
        RL["Per-IP Rate Limiter (10/min token, 60/min lookup)"]
        SM["Secret Manager (GEMINI_API_KEY + 3 Widget Keys)"]
        SM -. "Injected at runtime" .-> API
        RL --- API
    end

    subgraph GoogleAI["Google Gemini"]
        Auth["Ephemeral Auth Tokens API"]
        Live["Gemini Live WebSocket (Native Audio + Tool Calling)"]
    end

    subgraph SolandraCloud["Solandra (api.solandra.io)"]
        RE["Real Estate Project (Kesar Developers)"]
        CL["Clinic Project (Sunrise Care Clinic)"]
        CO["Coaching Project (Pragati Academy)"]
    end

    Hook -- "POST /api/token" --> API
    API -- "Lock model, prompt & tool" --> Auth
    Hook <== "Direct Audio + Tool Calls" ==> Live
    Hook -- "POST /api/lookup" --> API
    API -- "X-Widget-Key" --> RE
    API -- "X-Widget-Key" --> CL
    API -- "X-Widget-Key" --> CO
```

---

## 3. Voice Session State Machine

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> connecting: Start clicked
    connecting --> listening: WebSocket open & mic ready
    connecting --> idle: Error / cancelled
    listening --> thinking: lookup_answer toolCall received
    thinking --> speaking: Tool response sent & audio queued
    thinking --> listening: Tool finished (no audio queued yet)
    listening --> speaking: Model audio chunks queued
    speaking --> listening: Playback finished or interrupted (barge-in)
    listening --> idle: Stop clicked / tab switched / unmount
    thinking --> idle: Stop clicked / tab switched / unmount
    speaking --> idle: Stop clicked / tab switched / unmount
```
