# Security Policy

## Supported Versions

MannSathi is a college mini-project currently in active development. The following versions receive security updates:

| Version | Supported |
|---------|-----------|
| latest (main branch) | ✅ Yes |
| older commits | ❌ No |

---

## Scope

### In Scope

- Vulnerabilities in `server/server.js` (the Express + Gemini backend)
- Issues related to improper handling of the `GEMINI_API_KEY`
- CORS misconfigurations that could expose the API to unauthorised origins
- Prompt injection attacks through the `/chat` endpoint
- Unvalidated input reaching the Gemini API

### Out of Scope

- The frontend HTML/CSS/JavaScript files (no server-side logic)
- `localStorage` data — this is client-side only and intentionally user-controlled
- Third-party services (Google Gemini, helpline providers)
- Social engineering attacks

---

## Reporting a Vulnerability

**Please do NOT open a public GitHub issue for security vulnerabilities.**

If you discover a security vulnerability in MannSathi, please report it responsibly:

1. **Email the maintainer directly** — Include a clear description of the vulnerability, steps to reproduce, and potential impact.
2. **Allow reasonable time** — We aim to acknowledge your report within **72 hours** and provide a resolution timeline within **7 days**.
3. **Coordinated disclosure** — We ask that you do not publicly disclose the vulnerability until a fix has been released.

---

## Security Best Practices for Deployers

If you are deploying your own instance of MannSathi:

### API Key Protection

```bash
# ✅ Always use environment variables
GEMINI_API_KEY=your_key_here

# ❌ Never hardcode keys in source files
# ❌ Never commit .env files to version control
```

Ensure `server/.env` is listed in `.gitignore` (it is, by default).

### CORS Configuration

The default `server.js` allows all origins (`cors()`). In production, restrict this to your specific frontend domain:

```js
// Recommended for production (do not modify the existing file — configure via env)
app.use(cors({ origin: 'https://your-domain.com' }));
```

### Rate Limiting

The current server has no rate limiting. For public deployments, add a rate limiter (e.g., `express-rate-limit`) to prevent API abuse.

### Input Validation

The `/chat` endpoint validates that `message` is present, but does not limit message length. Consider adding a character limit to prevent excessive Gemini API usage.

---

## Data Privacy Note

MannSathi is designed to be privacy-first:

- **No personal data is stored on the server.**
- Chat messages are passed to Google Gemini and the response is returned — nothing is logged or persisted.
- All user data (mood, journal, companion name) lives exclusively in the user's browser `localStorage`.

Users should be aware that chat messages are processed by **Google Gemini** and are subject to [Google's privacy policy](https://policies.google.com/privacy).

---

## Acknowledgements

We appreciate responsible security researchers who help keep MannSathi safe. Thank you for your contribution to the community. 🌱
