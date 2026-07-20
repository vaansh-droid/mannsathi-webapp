# MannSathi — Architecture Overview

## System Overview

MannSathi is a two-tier web application consisting of a **static frontend** and a **lightweight Node.js backend** for AI chat.

```
┌─────────────────────────────────────────────────────┐
│                    USER'S DEVICE                     │
│                                                      │
│   Browser                                            │
│   ┌─────────────────────────────────────────────┐   │
│   │  Static Frontend (HTML / CSS / JavaScript)  │   │
│   │                                             │   │
│   │  index.html   → Landing / Home              │   │
│   │  name.html    → Companion naming            │   │
│   │  chat.html    → AI Chat interface           │   │
│   │  mood.html    → Mood tracker + calendar     │   │
│   │  journal.html → Private journal             │   │
│   │  help.html    → Crisis helplines            │   │
│   │                                             │   │
│   │  style.css    → Shared design system        │   │
│   │  script.js    → Shared app logic            │   │
│   │                                             │   │
│   │  localStorage ← mood data                   │   │
│   │  localStorage ← journal notes               │   │
│   │  localStorage ← companion name              │   │
│   └─────────────────────────┬───────────────────┘   │
│                             │                        │
└─────────────────────────────┼────────────────────────┘
                              │ POST /chat
                              │ (chat.html only)
                              ▼
┌─────────────────────────────────────────────────────┐
│               BACKEND (localhost:3000)               │
│                                                      │
│   server/server.js (Node.js + Express v5)           │
│                                                      │
│   POST /chat  ──────────────────────────────────┐   │
│               { message, companionName }         │   │
│                                                  ▼   │
│                                    Google Gemini AI  │
│                                    (gemini-1.5-flash)│
│                                                  │   │
│   Response ◄─────────────────────────────────────┘   │
│   { reply: "..." }                                   │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## Frontend Architecture

### Pages

| File | Route | Responsibility |
|------|-------|---------------|
| `index.html` | `/` | App landing page, feature highlights, "Get Started" CTA |
| `name.html` | `/name.html` | Onboarding — user names their AI companion |
| `chat.html` | `/chat.html` | Chat interface — sends messages to backend, renders AI replies |
| `mood.html` | `/mood.html` | Mood logging, note input, weekly average, monthly calendar |
| `journal.html` | `/journal.html` | Private note cards — create, edit, delete |
| `help.html` | `/help.html` | Crisis message, helpline cards with tel: links |

### Shared Resources

**`style.css`** — Single stylesheet for all pages:
- CSS reset
- Warm pastel design tokens (orange `#E77743`, cream `#FFF1E7`)
- Page container (max-width, centered)
- Card component
- Bottom navigation bar
- Chat bubbles (`.ai-msg`, `.user-msg`)
- Mood emoji selector
- Calendar grid (7-column CSS Grid)
- Name chip pills

**`script.js`** — Single JavaScript file, multiple responsibilities:
- **Bottom nav** — active state detection and click navigation (all pages)
- **Chat** — greeting injection, `sendMessage()`, typing indicator, AI response rendering
- **Mood** — emoji selection, save/update, calendar render, weekly average calculation
- **Journal** — CRUD operations on `localStorage`-backed notes, render loop

### State Management

All state lives in `localStorage` — there is no global JS state object or framework:

| Key | Type | Content |
|-----|------|---------|
| `companionName` | `string` | The user's chosen companion name |
| `moodData` | `JSON object` | Date-keyed mood entries: `{ "2026-07-20": { mood: 4, note: "..." } }` |
| `journalNotes` | `JSON array` | Array of note objects: `[{ id, text, createdAt }]` |

---

## Backend Architecture

### Server (`server/server.js`)

| Aspect | Detail |
|--------|--------|
| Framework | Express.js v5 |
| Runtime | Node.js (ESM modules) |
| Port | 3000 (hardcoded) |
| API Key | Read from `process.env.GEMINI_API_KEY` via `dotenv` |
| AI Model | `gemini-1.5-flash` |
| Endpoints | `POST /chat`, `GET /` (health check) |
| CORS | Enabled for all origins (open CORS) |

### Chat Endpoint

```
POST http://localhost:3000/chat

Request body:
{
  "message": "aaj bahut bura lag raha hai",
  "companionName": "Sathi"
}

Response body:
{
  "reply": "Arre, kya hua? Batao mujhe, main sun raha/rahi hoon... 🌸"
}
```

### AI Prompt Design

The Gemini prompt is constructed dynamically:

```
You are {companionName}, a warm, emotionally supportive companion.
Your job is to listen, comfort, and gently guide the user.
Use Hinglish naturally when appropriate.
Never judge. Be kind. Be calm.

User says:
"{message}"
```

This "character injection" approach gives the companion personality while keeping the system prompt simple and safe.

---

## Data Flow

### Chat Flow

```
User types message
       │
       ▼
chat.html input field
       │
       ▼
sendMessage() in script.js
  ├─ addUserMessage()    → renders user bubble
  ├─ showTyping()        → shows "Sathi is typing…"
  └─ fetch POST /chat    → sends to backend
                              │
                              ▼
                    server.js constructs prompt
                              │
                              ▼
                    Gemini 1.5 Flash generates reply
                              │
                              ▼
                    { reply } returned to frontend
       │
       ▼
hideTyping() + addAIMessage()  → renders AI bubble
```

### Mood Flow

```
User selects emoji → selectedMood variable updated
User clicks "Lock Today's Mood"
       │
       ▼
moodData[today] = { mood, note }
localStorage.setItem("moodData", ...)
       │
       ├─ renderCalendar()       → rebuilds 7-column grid
       └─ updateWeeklyAverage()  → recalculates last 7 days
```

### Journal Flow

```
User types note → journalInput textarea
User clicks "Save"
       │
       ├─ New note: notes.unshift({ id: Date.now(), text, createdAt })
       └─ Edit mode: notes.map() to replace matching id
       │
       ▼
localStorage.setItem("journalNotes", ...)
renderNotes() → rebuilds card list DOM
```

---

## Security Considerations

- **API Key**: Stored only in `server/.env`, never in frontend code.
- **No personal data on server**: The backend is stateless — no database, no logging of messages.
- **localStorage**: Client-controlled; users can clear it themselves.
- **CORS**: Currently open (`cors()`). Production deployments should restrict to specific origins.
- **Input validation**: Backend checks `message` is present; no length limits currently (see Security improvements in roadmap).

---

## Future Architecture Considerations

| Feature | Architectural Impact |
|---------|---------------------|
| PWA / Offline | Add `manifest.json` + Service Worker; cache static assets |
| Dark Mode | CSS custom properties (variables) + `prefers-color-scheme` media query |
| Cross-device sync | Requires a database + optional auth layer (e.g., Supabase) |
| Deployment | Frontend: GitHub Pages / Netlify / Vercel; Backend: Railway / Render |
| Rate Limiting | Add `express-rate-limit` middleware to backend |
| Multi-language | `i18n` string map + `lang` attribute switching |
