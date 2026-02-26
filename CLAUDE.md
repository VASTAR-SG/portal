# CLAUDE.md — Vastar Tech Singapore Website

Instructions for Claude Code when working in this repository.

---

## Project Summary

Static single-page website for **Vastar Tech Singapore** (consumer electronics & DIY tools brand).
No framework, no bundler — pure HTML / CSS / JS.

```
index.html              ← entire page structure
assets/css/styles.css   ← all styles; uses CSS custom properties
assets/js/main.js       ← all interactivity; vanilla JS, no dependencies
assets/images/          ← static images (currently empty)
```

---

## Development Rules

### No build tooling
There is no npm, webpack, Vite, or any bundler. Do **not** introduce one unless explicitly asked.
To preview, run a plain static server:

```bash
python3 -m http.server 8080
# or
npx serve .
```

### File responsibilities
| File | Owns |
|---|---|
| `index.html` | Page structure, content, SEO meta tags, section IDs |
| `assets/css/styles.css` | All visual styles, the design system, responsive breakpoints |
| `assets/js/main.js` | Navbar scroll, hamburger menu, scroll-reveal, contact form logic, back-to-top |

Do **not** add `<style>` blocks to `index.html` or inline `style=` attributes unless trivial one-off overrides with no logical home in the stylesheet.
Do **not** add `<script>` tags other than the existing `main.js` reference.

### CSS conventions
- All design tokens are CSS custom properties declared in `:root` at the top of `styles.css`. Always use tokens, never hard-code colour hex values or pixel values that already have a token.
- New components follow the existing BEM-lite naming: `.block`, `.block__element`, `.block--modifier`.
- Responsive breakpoints (add rules inside existing `@media` blocks at the bottom of the file):
  - `≤ 1024px` — tablet
  - `≤ 768px`  — mobile
  - `≤ 480px`  — small mobile

### JavaScript conventions
- Vanilla ES2020, `'use strict'`. No libraries, no `import`/`export`.
- Guard every DOM query with optional chaining (`?.`) — elements may not exist.
- All event listeners use `{ passive: true }` for scroll events.
- Animations respect `prefers-reduced-motion` — the existing check at the bottom of `main.js` must stay.

### Accessibility
- Every interactive element needs an `aria-label` or visible label.
- Decorative SVGs carry `aria-hidden="true"`.
- Preserve existing `role` attributes on `<nav>`, `<main>`, `<blockquote>`, `<form>`.
- Do not remove `<span aria-hidden="true">` wrappers from decorative text.

---

## Brand Design System

### Colours (CSS tokens)
```
--orange        #FF6B2B   Primary CTA, accents
--orange-dark   #E85A1A   Hover on orange
--orange-light  #FF8C5A   Accents on dark backgrounds
--navy          #0D1B2A   Dark sections, footer, navbar
--navy-mid      #162336   Cards on dark backgrounds
--navy-soft     #1E2F42   Hover on dark cards
--off-white     #F8F7F5   Light section backgrounds
--text-body     #2C2822   Body text on white
```

Never introduce brand colours outside this set without explicit approval.

### Typography
- **Display (headings):** `Barlow Condensed`, 700–800 weight — loaded via Google Fonts
- **Body / UI:** `Inter`, 300–700 weight — loaded via Google Fonts
- Use `var(--font-display)` and `var(--font-body)` tokens; do not add new `@import` font URLs.

### Brand voice
- Direct, confident, tool-brand energy
- Short, punchy section labels (ALL CAPS, `letter-spacing`)
- Motto: *"Customers on the first, quality on the top."*
- Avoid corporate fluff; prefer concrete feature descriptions

---

## Common Tasks

### Add a new section
1. Add the HTML block inside `<main>` in `index.html`, giving it an `id`.
2. Add a nav link in `<ul class="nav-list">` in the `<header>`.
3. Style in `styles.css` following existing section patterns.
4. If the section has cards, add their selector to the `revealTargets` array in `main.js` for scroll-reveal.

### Update company information
All company details are in `index.html`. Search for:
- `202320858D` — UEN number
- `Paya Lebar` — registered address
- `vastar.market@gmail.com` — contact email

### Connect the contact form
In `main.js`, find the `// Simulate submission` comment and replace the `await new Promise(...)` line with a real `fetch()` POST to your endpoint or a third-party form service (Formspree, EmailJS, Netlify Forms).

### Add product images
1. Place image files in `assets/images/`.
2. In `index.html`, replace the `<div class="product-card__icon">` SVG block with an `<img>` tag.
3. Add sizing rules in `styles.css` under `.product-card__icon img`.

---

## Git Workflow

- **Feature branch:** `claude/vastart-tech-website-9hoRt`
- Write clear, imperative commit messages: `feat:`, `fix:`, `style:`, `content:`, `docs:`
- Always push to the designated branch; never push directly to `main` without permission.

---

## What Not To Do

- Do **not** install npm packages or create `package.json`.
- Do **not** convert to a JavaScript framework (React, Vue, etc.) unless explicitly asked.
- Do **not** add Google Analytics, tracking pixels, or third-party scripts without approval.
- Do **not** modify the `:root` CSS token block without updating this file.
- Do **not** alter the ACRA company information (UEN, registered address) — it is legally accurate.
- Do **not** remove the `prefers-reduced-motion` guard at the bottom of `main.js`.
