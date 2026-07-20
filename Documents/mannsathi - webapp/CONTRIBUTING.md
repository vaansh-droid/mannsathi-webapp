# Contributing to MannSathi 🤍

First off — thank you for considering contributing to MannSathi! This is a mental wellness project built with care, and every contribution helps make it better for users who genuinely need it.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Getting Started](#getting-started)
- [Pull Request Process](#pull-request-process)
- [Commit Message Convention](#commit-message-convention)
- [Style Guide](#style-guide)
- [Sensitive Topic Policy](#sensitive-topic-policy)

---

## Code of Conduct

This project adheres to our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold it. Please report unacceptable behaviour to the project maintainer.

---

## How Can I Contribute?

### 🐛 Reporting Bugs

- **Search existing issues** first to avoid duplicates.
- Use the **Bug Report** template when creating a new issue.
- Include steps to reproduce, your browser/OS, and what you expected vs. what happened.

### 💡 Suggesting Features

- Use the **Feature Request** template.
- Explain the *problem* your feature would solve, not just the solution.
- Keep the scope small and focused — one feature per request.

### 📝 Improving Documentation

- Fix typos, clarify wording, add missing examples.
- Documentation PRs are always welcome and never too small.

### 💻 Writing Code

- Look for issues labelled `good first issue` or `help wanted`.
- Comment on the issue before starting work to avoid conflicts.
- Keep PRs focused on a single change.

---

## Getting Started

```bash
# 1. Fork the repository on GitHub
# 2. Clone your fork
git clone https://github.com/YOUR-USERNAME/mannsathi.git
cd mannsathi

# 3. Create a feature branch
git checkout -b feature/your-feature-name
# or for bug fixes:
git checkout -b fix/issue-description

# 4. Make your changes
# (for backend work, install dependencies first)
cd server && npm install && cd ..

# 5. Test your changes in a browser
python3 -m http.server 5500
# then visit http://localhost:5500

# 6. Commit and push
git add .
git commit -m "feat: add breathing exercise screen"
git push origin feature/your-feature-name

# 7. Open a Pull Request on GitHub
```

---

## Pull Request Process

1. **One change per PR** — Avoid bundling unrelated changes.
2. **Fill in the PR template** — Describe what you changed and why.
3. **Test in the browser** — Make sure all five pages still work correctly.
4. **Don't break existing functionality** — The app must behave identically for features you haven't touched.
5. **Link related issues** — Use `Closes #123` in your PR description if applicable.
6. **Be patient** — Review may take a few days.

PRs will be merged once they have been reviewed and approved.

---

## Commit Message Convention

We use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short description>

[optional body]

[optional footer]
```

| Type | When to use |
|------|-------------|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only changes |
| `style` | CSS / formatting changes (no logic change) |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `chore` | Build process, dependency updates, or tooling |

**Examples:**
```
feat(mood): add weekly mood bar chart
fix(chat): handle empty API response gracefully
docs(readme): add screenshots to usage section
style(nav): fix active state colour on mobile
```

---

## Style Guide

This is a **vanilla HTML/CSS/JavaScript** project. Please keep it that way.

- **No frameworks** — Do not introduce React, Vue, Angular, Tailwind, or any build tool.
- **No new dependencies** — The frontend has zero dependencies by design. Any new npm package belongs only in `server/`.
- **CSS** — Follow the existing class naming style (BEM-ish, kebab-case). Add new styles at the bottom of `style.css`.
- **JavaScript** — Keep logic in `script.js`. Use `const`/`let`, arrow functions, and modern DOM APIs.
- **HTML** — Keep markup semantic and accessible. Don't nest too deeply.
- **No inline styles** — Prefer adding CSS classes over inline `style=""` attributes (unless matching existing patterns).

---

## Sensitive Topic Policy

MannSathi deals with mental health — a sensitive subject. When contributing:

- **Never trivialise** mental health struggles in any copy, comment, or UI text.
- **Always provide hope** — any messaging in the app should be warm, non-judgmental, and encouraging.
- **Crisis content** — If your contribution touches crisis resources or safety features, discuss it in an issue first.
- **AI prompts** — Changes to the Gemini system prompt in `server/server.js` require extra review to ensure safety.

---

Thank you for helping make MannSathi better. 🌱
