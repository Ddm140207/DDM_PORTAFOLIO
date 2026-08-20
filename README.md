<div align="center">

# DIEGO_DIAZ_M

### Data Science & AI Architect · Portfolio

A terminal-styled portfolio for **Diego Díaz Montero** - Heredia, Costa Rica.
End-to-end AI-driven data systems, agentic AI, data engineering and technical leadership.

**100% static. No backend. No build step.** Ready to deploy on any static host.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=fff)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=fff)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=000)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Firebase Hosting](https://img.shields.io/badge/Firebase_Hosting-FFCA28?style=flat&logo=firebase&logoColor=000)](https://firebase.google.com/products/hosting)
[![Static Site](https://img.shields.io/badge/static_100%25-0052FF?style=flat)](#deploy-to-firebase-hosting)
[![SEO Ready](https://img.shields.io/badge/SEO_Ready-JSON--LD-0052FF?style=flat)](#seo--ai)
[![IIAO / SIO Ready](https://img.shields.io/badge/AI_Ready-IIAO%2FSIO-0052FF?style=flat)](llms.txt)
[![No Backend](https://img.shields.io/badge/No_Backend-Web3Forms-3f4f6b?style=flat)](#contact-form)

**Live site:** [ddm.ntksolutions.com](https://ddm.ntksolutions.com)

</div>

---

## Table of Contents

- [About](#about)
- [Pages](#pages)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [Run Locally](#run-locally)
- [Deploy to Firebase Hosting](#deploy-to-firebase-hosting)
- [Custom Domain](#custom-domain)
- [Contact Form Setup (Web3Forms)](#contact-form-setup-web3forms)
- [Google Calendar Booking](#google-calendar-booking)
- [SEO / AI](#seo--ai)
- [Security](#security)
- [License](#license)

---

## About

**DIEGO_DIAZ_M** is the personal brand and portfolio of **Diego Díaz**, a Data Science & AI Architect from Heredia, Costa Rica. He is the founder of **NTK Solutions** and co-founder of **MIMIC**, building at the intersection of data engineering, AI and business strategy.

The portfolio is designed as a developer terminal that feels like a product: crisp, fast and fluid, with an auto day/night theme, glassmorphism cards, a testimonial carousel, a bookable Google Calendar flow and AI-crawlable metadata.

### What's inside

- **Close the gap between raw data and real decisions.** Pipelines, models, metrics, products.
- **Technical leadership that ships.** Teams, workshops, hackathons.
- **Open collaboration.** Built for jobs and seed-stage startups where data is the core product.

---

## Pages

| Page | Purpose | Highlights |
| --- | --- | --- |
| [`index.html`](index.html) | Complete ABOUT page | Hero with animated pixel-art crayfish, technical stack with live proof metrics, favorite AI tools, academics + 12 credentials, experience track, **trusted-by carousel** with 7 real reviews (NTK + MIMIC), open collaboration section, best projects and a live GitHub repo feed |
| [`socials.html`](socials.html) | Link-in-bio (mobile-first) | Profile pod, contact node on top, LinkedIn, GitHub, copy email, NTK, MIMIC and portfolio link-pods with share button |
| [`contact.html`](contact.html) | Contact + booking | Direct message form (Web3Forms + mailto fallback), **Google Calendar Appointment Scheduling** embedded as a modal that only opens when the visitor asks for a meeting |
| [`404.html`](404.html) | Not found | Terminal-styled error page matching the brand |

---

## Features

### Design system

- Terminal + glassmorphism aesthetic with a shared CSS design system.
- **Auto theme:** light by day (07:00-18:59), dark by night (19:00-06:59), based on the visitor's local time. Manual toggle is remembered via `localStorage`.
- Responsive grid: fully usable on mobile, tablet and desktop (with a smart zoom fit for wide screens).

### Highly interactive

- **Pixel-art animations** drawn on `<canvas>` (idle, graduation cap, chef) with no image assets.
- **Typewriter** role headline on the hero.
- **Reveal on scroll** animations that respect `prefers-reduced-motion`.
- **Testimonials carousel** with auto-advance only while visible, pause on hover/touch, manual arrows and dots.

### Content for the right audience

- **Recruiters:** real production metrics, credentials, clear stack with proof points, downloadable brand.
- **Partners:** trusted-by section with real client reviews, open collaboration with what's being solved, what is brought and what is sought.
- **Followers:** live GitHub repos feed straight from the public GitHub API (no key required).

### Performance

- Zero build step, zero frameworks, zero runtime dependencies.
- Cache headers and immutable assets configured for Firebase Hosting.
- Preconnected Google Fonts and lazy-loaded images.

---

## Tech Stack

| Category | Tools |
| --- | --- |
| **Languages** | Python, SQL, TypeScript, R |
| **AI & Data Science** | Agentic AI (LangChain), LLMs (OpenAI, Anthropic), Scikit-Learn, TensorFlow, PyTorch |
| **Data Engineering** | Vector DBs (Pinecone, Chroma), ETL pipelines, PostgreSQL, MongoDB, data warehousing |
| **Cloud & Architecture** | AWS (S3, EC2, Lambda), GCP (BigQuery, Vertex AI), Docker, Kubernetes, CI/CD (GitHub Actions) |
| **Frontend** | HTML5, CSS3, vanilla JavaScript, Google Fonts (Geist, JetBrains Mono) |

---

## Project Structure

```
DIEGO_DM_PORTAFOLIO/
├── index.html            # ABOUT: full portfolio + SEO/JSON-LD
├── socials.html          # SOCIALS: link-in-bio, mobile-first
├── contact.html          # CONTACT: direct message + booking modal
├── 404.html              # Terminal-styled not-found page
├── robots.txt            # Crawler instructions
├── sitemap.xml           # Site URLs
├── llms.txt              # Plain-text summary for AI crawlers (IIAO)
├── firebase.json         # Firebase Hosting config (headers, clean URLs)
├── .firebaserc           # Firebase project binding (set your project id)
├── assets/
│   ├── style.css         # Design system + light/dark themes
│   ├── main.js           # CONFIG + shared logic (theme, carousel, forms, repos)
│   ├── favicon.svg       # Brand favicon
│   ├── og-image.png      # 1200x630 share image (OG / Twitter)
│   ├── *.png / *.jpg     # Photos, banners and project logos
│   └── logos_ia/         # AI tool logos (OpenCode, Claude Code, Mango, ...)
└── .gitignore            # Excludes secrets and local-only files
```

---

## Customization

### One place for your data

Everything that repeats across the three pages lives in the `CONFIG` object in [`assets/main.js`](assets/main.js):

```js
window.CONFIG = {
  name: 'DIEGO_DIAZ_M',
  email: 'contact@ntksolutions.com',
  web3forms: '11d5ef71-572e-4702-bc90-8e9e630de7f3',
  github: 'https://github.com/Ddm140207',
  linkedin: 'https://www.linkedin.com/in/diego-diaz-montero-0ab275347',
  mimic: 'https://mimic-ia.com',
  ntk: 'https://ntksolutions.com'
};
```

### Pages content

- Stack, academics, experience, about-me and collaboration texts live in well-commented sections (`// 01` to `// 07`) inside `index.html`.
- Testimonials live in the `TRUSTED_BY` section of `index.html`.
- Contact form fields and the booking modal live in `contact.html`.

### Brand assets

Replace these with your own:

- `assets/favicon.svg`
- `assets/og-image.png` (1200x630)
- `assets/pfp_diego.jpeg` (profile picture)
- `assets/logos_ia/*` (tool logos)

---

## Run Locally

The site has no dependencies, so any static server works:

```bash
# Python
python -m http.server 8080
```

```bash
# Node (npx, no install needed)
npx serve .
```

```bash
# PHP
php -S localhost:8080
```

Then open <http://localhost:8080>.

> Serve over HTTP (not `file://`) because the GitHub API feed and Web3Forms require a real origin.

---

## Deploy to Firebase Hosting

[Firebase Hosting](https://firebase.google.com/products/hosting) is a fast, globally-cached static host that fits this project perfectly.

### 1. Install the CLI

```bash
npm install -g firebase-tools
```

### 2. Login

```bash
firebase login
```

### 3. Link the project

```bash
firebase use --add
```

Choose your Firebase project. The id will be saved in [`.firebaserc`](.firebaserc) (replace the placeholder if you prefer to set it manually).

### 4. Deploy

```bash
firebase deploy --only hosting
```

The config in [`firebase.json`](firebase.json) is already tuned for this project:

- `public` is the repo root (no build folder needed).
- `cleanUrls` serves `/contact` instead of `/contact.html`.
- Aggressive caching for images/fonts (`public, max-age=31536000, immutable`).
- `no-cache` for HTML and hardened security headers (`X-Content-Type-Options`, `Referrer-Policy`).

### 5. View

```bash
firebase open hosting:site
```

---

## Custom Domain

1. In the Firebase Console go to **Hosting > Add custom domain**.
2. Enter `ddm.ntksolutions.com`.
3. Add the provided `A` / `TXT` records in your DNS provider (punkt NTK Solutions).
4. After verification and provisioning, update the SEO blocks:

   - `robots.txt`
   - `sitemap.xml`
   - `llms.txt`
   - The `<head>` of the three pages (`canonical`, `og:url`, `og:image`, `twitter:image`)

   to point to your final domain.

---

## Contact Form Setup (Web3Forms)

Static hosting has no server to send email, so the form uses **Web3Forms** (free, purpose-built for static sites) with a `mailto:` fallback:

1. Create a free key at [web3forms.com](https://web3forms.com).
2. Paste the key into `CONFIG.web3forms` in `assets/main.js`.
3. With a key set, messages are delivered via Web3Forms. If the key is empty or the network fails, the form opens the visitor's mail client with the message pre-filled (`mailto:`).
4. After a successful send, the visitor is offered to **book a session**. Yes opens the booking modal, No closes it.

You can swap Web3Forms for Formspree or Netlify Forms by editing `sendWeb3()` in `assets/main.js`.

---

## Google Calendar Booking

The booking flow in `contact.html` is an iframe of the official **Google Appointment Scheduling**, embedded in a modal that only appears after the visitor requests a meeting (avoiding a duplicated public UI):

1. The visitor sends a direct message and then taps **SÍ, RESERVAR**.
2. A clean modal opens with a small gate asking for name (optional) and reason (required) to reduce fake bookings.
3. `CONTINUE_TO_SCHEDULER` reveals the Google Calendar iframe where visitors pick a slot.
4. Google creates the event and sends the confirmation automatically.
5. The **DONE** button opens a pre-filled `mailto:` summary (optional extra; no server needed).

Manage your availability at [Google Calendar > Appointment schedules](https://calendar.google.com/calendar/r/settings/appointment). To point to a new schedule, replace the `src` of the iframe in the booking modal (`contact.html`).

> The iframe can't be re-themed by Google, so in dark mode a `filter: invert(.92) hue-rotate(180deg)` is applied to `.gcal-frame` in `assets/style.css`.

---

## SEO / AI

- **Open Graph + Twitter cards** on every page: sharing the link shows a title, description and image (`assets/og-image.png`).
- **Structured data (JSON-LD):** `Person` (with stack, credentials, companies, socials), `WebSite`, `FAQPage`, `ContactPage`. Helps search engines and LLMs identify you.
- **`llms.txt`:** a plain-text summary that AI crawlers (ChatGPT, Perplexity, Gemini, ...) read easily.
- **`robots.txt`** and **`sitemap.xml`** for search engines.
- **Semantic HTML** with ARIA labels, keyboard-accessible buttons, focus states and reduced-motion support.

---

## Security

1. There are **no secret keys** in this repository. The only credential-like value is the Web3Forms Access Key, which is public by design and only works for receiving form submissions to the configured inbox.
2. If you ever commit credentials (API keys, tokens) or track secrets in your Git history, rotate them immediately and purge the history.
3. Production headers disable MIME sniffing and add a strict referrer policy.

---

## License

This project is open for reference and reuse. If you fork or borrow pieces of it, consider the hard work it represents: **give credit to the author** and star the repo. For any commercial use, reach out through the [contact page](contact.html).

---

<div align="center">

**DIEGO_DIAZ_M** · Built with vanilla HTML, CSS and JavaScript · No frameworks, no build step.

Pour coffee, ship data products.

</div>