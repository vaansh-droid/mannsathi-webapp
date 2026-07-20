# Changelog

All notable changes to MannSathi will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned
- Mood history charts and trend graphs
- Dark mode toggle
- PWA manifest and service worker for offline support
- Breathing exercise / guided calm screen
- Accessibility improvements (ARIA labels, keyboard navigation)

---

## [1.0.0] — 2026-07-20

### Added
- 🏠 **Home page** (`index.html`) — Feature overview with "Get Started" CTA
- 🎭 **Companion naming screen** (`name.html`) — Custom or preset name (Sathi, Dost, Buddy, Mitra)
- 💬 **AI Chat** (`chat.html`) — Real-time Hinglish-aware conversation powered by Google Gemini 1.5 Flash
  - Enter key support for sending messages
  - Auto-scroll on new messages (MutationObserver)
  - Typing indicator while waiting for AI response
  - Error handling for server connectivity issues
- 📅 **Mood Tracker** (`mood.html`) — Daily emoji-based mood logging (1–5 scale)
  - Optional mood note
  - Monthly emoji calendar view
  - Weekly mood average calculation
  - Persistent storage via `localStorage`
- 📖 **Private Journal** (`journal.html`) — Google Keep-style note cards
  - Create, edit, and delete notes
  - Timestamp display
  - All data stored in `localStorage` — never leaves the device
- 📞 **Help & Resources** (`help.html`) — Indian mental health helplines
  - Tele MANAS (14416 / 1-800-891-4416)
  - iCall TISS (+91 9152987821)
  - Vandrevala Foundation (1860-266-2345)
  - One-tap call buttons
- 🎨 **Shared design system** (`style.css`) — Warm pastel palette, mobile-first layout, bottom navigation
- ⚡ **Shared JavaScript** (`script.js`) — Bottom nav, chat logic, mood tracking, calendar, journal
- 🖥️ **Backend server** (`server/server.js`) — Express.js + Google Gemini integration
  - `POST /chat` endpoint
  - `GET /` health check
  - CORS enabled, environment-variable-based API key
- 📄 **GitHub community files** — README, LICENSE (MIT), CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, CHANGELOG
- ⚙️ **Developer config** — `.gitignore`, `.gitattributes`, `.editorconfig`
- 📁 **GitHub templates** — Bug report, feature request, pull request templates
- 📁 **Architecture documentation** (`docs/ARCHITECTURE.md`)

---

[Unreleased]: https://github.com/your-username/mannsathi/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/your-username/mannsathi/releases/tag/v1.0.0
