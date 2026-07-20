<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Inter&weight=700&size=40&pause=1000&color=E77743&center=true&vCenter=true&width=600&lines=MannSathi+%F0%9F%A4%8D;Your+Mental+Wellness+Companion" alt="MannSathi" />

<br/>

<p>
  <strong>मन का साथी</strong> — A safe, anonymous mental wellness companion for young India.<br/>
  Chat in Hinglish, track your mood, journal privately, and access crisis helplines.
</p>

<br/>

<!-- Badges -->
<a href="https://github.com/navraj-singh-dev/mannsathi/blob/main/LICENSE">
  <img src="https://img.shields.io/badge/License-MIT-E77743?style=for-the-badge" alt="MIT License" />
</a>
<a href="#">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
</a>
<a href="#">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
</a>
<a href="#">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</a>
<a href="#">
  <img src="https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white" alt="Gemini AI" />
</a>
<a href="#">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
</a>

<br/><br/>

<a href="#-features">Features</a> •
<a href="#-tech-stack">Tech Stack</a> •
<a href="#-installation">Installation</a> •
<a href="#-usage">Usage</a> •
<a href="#-screenshots">Screenshots</a> •
<a href="#-contributing">Contributing</a>

<br/>

---

</div>

## 🌸 About MannSathi

**MannSathi** (मन का साथी — *"mind's companion"*) is a mobile-first mental wellness web application designed for young Indian users. It provides a calm, anonymous, judgment-free space to:

- 💬 Chat with a named AI companion powered by **Google Gemini** in English or Hinglish
- 📅 Log and track your daily mood with an emoji-based scale and calendar view
- 📖 Write private journal entries stored only on your device
- 📞 Access Indian mental health helplines with one-tap calling
- 🔒 Stay completely anonymous — no sign-up, no tracking, no server-stored personal data

> Built as a college mini-project for the Bachelor of Engineering in CSE at Chandigarh University, with genuine care for mental wellness accessibility in India.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🏠 **Home** | Welcoming landing page introducing the app and its core pillars |
| 💬 **AI Chat** | Conversational companion powered by Google Gemini 1.5 Flash — responds in Hinglish when natural |
| 🎭 **Companion Naming** | Personalise your AI companion with a name (Sathi, Dost, Buddy, Mitra, or custom) |
| 📅 **Mood Tracker** | Daily emoji-based mood logging (1–5 scale) with optional note, calendar history, and weekly average |
| 📖 **Private Journal** | Google Keep-style note cards with create, edit, and delete — stored in `localStorage` only |
| 📞 **Help & Resources** | Crisis message, Indian helplines (Tele MANAS, iCall, Vandrevala) with direct-call buttons |
| 🔒 **100% Anonymous** | Zero login, zero account, zero personal data on servers |
| 🌐 **Hinglish Support** | AI companion understands and responds naturally in mixed Hindi-English |
| 📱 **Mobile-First UI** | Responsive, bottom-navigation layout optimised for smartphones |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| **HTML5** | Page structure and semantic markup |
| **CSS3** | Styling with warm pastel design system, responsive layout |
| **Vanilla JavaScript** | DOM manipulation, event handling, chat logic, calendar rendering |
| **localStorage API** | Client-side persistence for mood data, journal entries, companion name |

### Backend (Chat Server)
| Technology | Purpose |
|-----------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js v5** | Lightweight HTTP server and routing |
| **Google Gemini 1.5 Flash** | Generative AI powering the empathetic companion responses |
| **`@google/generative-ai`** | Official Google AI SDK |
| **`dotenv`** | Secure environment variable management |
| **`cors`** | Cross-origin request support between frontend and backend |

---

## 🗂️ Project Structure

```
mannsathi/
│
├── 📄 index.html          # Landing / Home page
├── 📄 name.html           # Name your AI companion (onboarding)
├── 📄 chat.html           # AI Chat interface
├── 📄 mood.html           # Daily mood check-in + emoji calendar
├── 📄 journal.html        # Private journal (Google Keep-style)
├── 📄 help.html           # Crisis resources & Indian helplines
│
├── 🎨 style.css           # Shared design system for all pages
├── ⚡ script.js           # Shared app logic: nav, chat, mood, journal
│
├── 📁 server/             # Backend chat server (Node.js + Gemini)
│   ├── server.js          #   Express server exposing POST /chat
│   ├── package.json       #   Node dependencies
│   ├── package-lock.json  #   Locked dependency tree
│   └── .env               #   API key (not committed — see below)
│
├── 📁 .github/            # GitHub community files
│   ├── ISSUE_TEMPLATE/    #   Bug report & feature request templates
│   └── PULL_REQUEST_TEMPLATE.md
│
├── 📁 docs/               # Additional documentation
│   └── ARCHITECTURE.md    # System design & architecture overview
│
├── 📄 README.md           # You are here ✨
├── 📄 LICENSE             # MIT License
├── 📄 CONTRIBUTING.md     # Contribution guidelines
├── 📄 CODE_OF_CONDUCT.md  # Community standards
├── 📄 SECURITY.md         # Security policy
├── 📄 CHANGELOG.md        # Version history
├── 📄 .gitignore          # Git ignore rules
├── 📄 .gitattributes      # Git attribute normalisation
└── 📄 .editorconfig       # Editor consistency settings
```

---

## 🚀 Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- [Node.js](https://nodejs.org/) v18+ *(only required for the AI chat feature)*
- A [Google AI Studio](https://makersuite.google.com/) API key *(only for chat)*

---

### Option A — Frontend Only (No Chat Feature)

The mood tracker, journal, and helplines work entirely without a backend.

```bash
# 1. Clone the repository
git clone https://github.com/your-username/mannsathi.git
cd mannsathi

# 2. Serve with Python (recommended)
python3 -m http.server 5500

# — or with Node's http-server —
npx http-server -p 5500

# 3. Open in browser
#    http://localhost:5500
```

> You can also simply **double-click `index.html`** to open it, though some browsers restrict local `localStorage` access when using the `file://` protocol.

---

### Option B — Full Stack (With AI Chat)

```bash
# 1. Clone the repository
git clone https://github.com/your-username/mannsathi.git
cd mannsathi

# 2. Install backend dependencies
cd server
npm install

# 3. Create your environment file
cp .env.example .env
# Open .env and add your Gemini API key:
#   GEMINI_API_KEY=your_api_key_here

# 4. Start the backend server
npm start
# Server runs at http://localhost:3000

# 5. In a separate terminal, serve the frontend
cd ..
python3 -m http.server 5500

# 6. Open http://localhost:5500 in your browser
```

---

## 🖥️ Usage

1. **Open the app** → You'll see the MannSathi home page with its core features.
2. **Click "Get Started"** → Name your AI companion (Sathi, Dost, Buddy, Mitra, or your own choice).
3. **Chat** → Talk freely in English or Hinglish. Your companion responds with warmth and empathy.
4. **Mood Tracker** → Tap an emoji to log today's mood, add an optional note, and see your weekly average and calendar history.
5. **Journal** → Write private notes. They're never sent anywhere — they live only in your browser.
6. **Help** → In a crisis? Tap a helpline number for one-tap calling.

Navigate between sections using the bottom navigation bar (🏠 Home · 💬 Chat · 📅 Mood · 📖 Journal · 📞 Help).

---

## 📸 Screenshots

> *To add screenshots: open each page in a browser, capture the viewport, and place the images in the `docs/screenshots/` folder.*

| Home | Chat | Mood Tracker |
|------|------|-------------|
| *(screenshot)* | *(screenshot)* | *(screenshot)* |

| Journal | Help & Helplines | Name Companion |
|---------|-----------------|----------------|
| *(screenshot)* | *(screenshot)* | *(screenshot)* |

---

## 🗺️ Roadmap

### v1.0 — Current (College Mini-Project)
- [x] Home / landing page
- [x] AI companion naming screen
- [x] Hinglish-aware AI chat (Gemini 1.5 Flash)
- [x] Emoji mood tracker with daily logging
- [x] Monthly mood calendar view
- [x] Weekly mood average widget
- [x] Private localStorage journal with edit/delete
- [x] Indian mental health helplines with one-tap call

### v1.1 — Planned
- [ ] Mood history charts / graphs (weekly/monthly trends)
- [ ] Breathing exercise / guided calm screen
- [ ] Dark mode toggle
- [ ] PWA manifest + service worker for offline use
- [ ] Swipe-based navigation for mobile
- [ ] Animated mood transitions

### v2.0 — Future
- [ ] Optional anonymous user accounts for cross-device sync
- [ ] Multi-language support (Hindi, Punjabi, Marathi)
- [ ] In-app therapist directory (India-specific)
- [ ] Mood streak tracking with gentle reminders
- [ ] Export journal as PDF / plain text
- [ ] Accessibility (ARIA labels, screen reader support)
- [ ] Backend deployment guide (Railway, Render, Fly.io)

---

## 🔒 Privacy

MannSathi is built with privacy as a first principle:

| Data | Where It Lives |
|------|---------------|
| Companion name | Your browser's `localStorage` |
| Mood logs & notes | Your browser's `localStorage` |
| Journal entries | Your browser's `localStorage` |
| Chat messages | **Never stored anywhere.** Sent to Gemini, response returned, nothing persisted. |

**No cookies. No analytics. No tracking. No account required.**

Clearing your browser data will erase all stored app data. There is no way to recover it from a server — because it was never there.

> ⚠️ MannSathi is a student project and **not a substitute for professional mental health care.** If you are in crisis, please contact a licensed mental health professional or one of the helplines listed in the app.

---

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a pull request.

```bash
# Fork and clone
git clone https://github.com/your-username/mannsathi.git

# Create a feature branch
git checkout -b feature/your-feature-name

# Make your changes and commit
git commit -m "feat: add breathing exercise screen"

# Push and open a PR
git push origin feature/your-feature-name
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

---

## 📄 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.

---

## 👨‍💻 Author

**Navraj**
Bachelor of Engineering — Computer Science Engineering
Chandigarh University

---

## 🙏 Acknowledgements

- [Google Gemini](https://ai.google.dev/) — For the generative AI powering the companion chat
- [Tele MANAS](https://telemanas.mohfw.gov.in/) — Government of India mental health helpline
- [iCall (TISS)](https://icallhelpline.org/) — Psychological counselling helpline
- [Vandrevala Foundation](https://www.vandrevalafoundation.com/) — 24/7 mental health support
- [Inter Font](https://rsms.me/inter/) — Beautiful, readable typeface used throughout the UI
- The open-source community — For every npm package, Stack Overflow answer, and MDN page that made this possible

---

<div align="center">

Made with ❤️ and a lot of chai ☕ in India

*"You are not alone. Reach out anytime."* 🌸

</div>
