# Deploying MannSathi

This document covers how to deploy MannSathi beyond a local development environment.

---

## Architecture Recap

MannSathi has two parts:

1. **Frontend** — Static HTML/CSS/JS files (no build step required)
2. **Backend** — Node.js/Express server (`server/`) that calls Google Gemini

The frontend and backend can be deployed independently. The frontend works standalone (without the backend), but the AI chat feature requires the backend to be running and reachable.

---

## Frontend Deployment

### Option 1: GitHub Pages (Recommended — Free)

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Under "Source", select `main` branch and root folder (`/`).
4. GitHub will provide a URL like `https://your-username.github.io/mannsathi/`.

> **Note:** After deploying, update the fetch URL in `script.js` from `http://localhost:3000/chat` to your backend's public URL. *(This is a code change — see the note below.)*

### Option 2: Netlify (Free tier)

1. Create an account at [netlify.com](https://www.netlify.com/).
2. Drag and drop the project folder (excluding `server/`) onto the Netlify dashboard, or connect your GitHub repo.
3. No build command or publish directory settings needed — it's pure static files.

### Option 3: Vercel (Free tier)

1. Install Vercel CLI: `npm i -g vercel`
2. From the project root: `vercel deploy`
3. Follow the prompts (Framework: Other, Build: none, Output: `./`)

---

## Backend Deployment

The backend server (`server/`) needs to run on a server with Node.js installed and must have the `GEMINI_API_KEY` environment variable set.

### Option 1: Railway (Recommended — Easy)

1. Create an account at [railway.app](https://railway.app/).
2. New Project → Deploy from GitHub → select your repo.
3. Set the **Root Directory** to `server`.
4. Add an environment variable: `GEMINI_API_KEY = your_key`.
5. Railway auto-detects `package.json` and runs `npm start`.

### Option 2: Render (Free tier available)

1. Create an account at [render.com](https://render.com/).
2. New → Web Service → connect GitHub repo.
3. Root Directory: `server`
4. Build Command: `npm install`
5. Start Command: `node server.js`
6. Add environment variable: `GEMINI_API_KEY`.

### Option 3: Fly.io

1. Install Fly CLI: `brew install flyctl`
2. From the `server/` directory: `fly launch`
3. Set secrets: `fly secrets set GEMINI_API_KEY=your_key`
4. Deploy: `fly deploy`

---

## Connecting Frontend to Deployed Backend

> ⚠️ This requires modifying `script.js` — update the fetch URL to point to your deployed backend.

In `script.js`, find:
```js
const response = await fetch("http://localhost:3000/chat", {
```

Change it to your backend's public URL:
```js
const response = await fetch("https://your-backend.railway.app/chat", {
```

Also, update the CORS configuration in `server/server.js` to only allow your frontend's domain in production.

---

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | ✅ Yes | Your Google AI Studio API key |

---

## Cost Estimate

| Service | Cost |
|---------|------|
| GitHub Pages (frontend) | Free |
| Netlify / Vercel (frontend) | Free |
| Railway (backend, hobby) | ~$5/month or free trial |
| Render (backend, free tier) | Free (spins down after inactivity) |
| Google Gemini 1.5 Flash | Free tier available via AI Studio |

---

## Security Checklist for Production

- [ ] `GEMINI_API_KEY` is set as an environment variable (not in code)
- [ ] `.env` is in `.gitignore` and never committed
- [ ] CORS restricted to your frontend domain
- [ ] Consider adding rate limiting (`express-rate-limit`) to the backend
- [ ] HTTPS enabled (all platforms above provide this automatically)
