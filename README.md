# Vastar Tech Singapore — Official Website

Official marketing website for **Vastar Singapore Technology Pte. Ltd.** (UEN: 202320858D), a Singapore-based consumer electronics and tools company.

---

## Overview

A fully static, single-page website built with vanilla HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies. Designed to be fast, accessible, and easy to deploy on any static hosting provider.

**Live domain:** [vastartech.com](https://vastartech.com)

---

## Project Structure

```
portal/
├── index.html              # Single-page website
└── assets/
    ├── css/
    │   └── styles.css      # All styles (design system + components)
    ├── js/
    │   └── main.js         # Interactivity (navbar, scroll, form, animations)
    └── images/             # Static image assets (add as needed)
```

---

## Page Sections

| Section | ID | Description |
|---|---|---|
| Navbar | — | Sticky, scroll-aware, mobile hamburger |
| Hero | `#hero` | Headline, CTA buttons, trust signals |
| Brand Banner | — | Animated marquee with brand values |
| Products | `#products` | 6 product category cards with specs |
| Why Vastar | `#features` | 6 brand pillar cards |
| About | `#about` | Company story, motto, ACRA registration |
| Where to Buy | `#where-to-buy` | Official store, Amazon, Instagram |
| Testimonials | `#testimonials` | Community reviews |
| Contact | `#contact` | Enquiry form + contact details |
| Footer | — | Links, social, legal info |

---

## Design System

### Brand Colours

| Token | Hex | Usage |
|---|---|---|
| `--orange` | `#FF6B2B` | Primary accent, CTAs, highlights |
| `--orange-dark` | `#E85A1A` | Hover states |
| `--orange-light` | `#FF8C5A` | Light-background accents |
| `--navy` | `#0D1B2A` | Dark sections, footer, navbar |
| `--navy-mid` | `#162336` | Card backgrounds on dark |
| `--navy-soft` | `#1E2F42` | Hover states on dark |
| `--off-white` | `#F8F7F5` | Light section backgrounds |

### Typography

| Role | Font | Weight |
|---|---|---|
| Display / Headlines | Barlow Condensed | 700–800 |
| Body / UI | Inter | 300–700 |

Both fonts are loaded from Google Fonts via `<link>` in `index.html`.

### Spacing & Radii

- Section padding: `100px 0` (desktop), `72px 0` (mobile)
- Container max-width: `1200px` with `24px` side padding
- Border radii: `--radius-sm` 8px · `--radius-md` 16px · `--radius-lg` 24px

---

## Features

- **Responsive** — mobile-first breakpoints at 480px, 768px, 1024px
- **Accessible** — semantic HTML5, ARIA labels, `role` attributes, `prefers-reduced-motion` support
- **Performance** — zero JavaScript frameworks, no render-blocking scripts, all JS deferred
- **Animations** — IntersectionObserver scroll reveal, CSS keyframe marquee, smooth scroll
- **Contact form** — client-side validation with visual error states and success feedback
- **SEO** — meta description, keywords, Open Graph tags

---

## Getting Started

No build step required. Open `index.html` directly in a browser or serve with any static server:

```bash
# Python
python3 -m http.server 8080

# Node (npx)
npx serve .

# VS Code
# Use the Live Server extension
```

---

## Deployment

This is a static site — deploy to any provider:

| Provider | Command / Method |
|---|---|
| **Netlify** | Drag & drop the `portal/` folder into Netlify UI |
| **Vercel** | `vercel --prod` from project root |
| **GitHub Pages** | Push to `gh-pages` branch or configure Pages in repo settings |
| **AWS S3** | `aws s3 sync . s3://your-bucket --delete` |
| **Cloudflare Pages** | Connect repo, set build output to `/` |

---

## Customisation

### Updating contact email
Search `index.html` for `vastar.market@gmail.com` and replace with the correct address.

### Adding real product images
Place images in `assets/images/` and reference them in `index.html` product cards, replacing the inline SVG icons.

### Connecting the contact form
The form in `main.js` currently simulates submission. Replace the `await new Promise(...)` stub in `showFormSuccess()` with a real `fetch()` call to your backend or a service like Formspree, EmailJS, or Netlify Forms.

```js
// Example — Formspree
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  body: new FormData(form),
  headers: { Accept: 'application/json' },
});
```

---

## Company Information

| Field | Value |
|---|---|
| Legal name | Vastar Singapore Technology Pte. Ltd. |
| UEN | 202320858D |
| Incorporated | 27 May 2023 |
| Registered address | 60 Paya Lebar Road, #11-53, Paya Lebar Square, Singapore 409051 |
| ACRA status | Live |
| Instagram | [@vastar.official](https://www.instagram.com/vastar.official/) |

---

## License

&copy; 2024 Vastar Singapore Technology Pte. Ltd. All rights reserved.
