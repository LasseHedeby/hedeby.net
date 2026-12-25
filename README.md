# hedeby.net

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fhedeby.net&label=hedeby.net&up_message=online&color=0284c7)](https://hedeby.net)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Hosted on GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-181717?logo=github&logoColor=white)](https://pages.github.com/)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-38bdf8)](#tech-stack)

Source repository for [**hedeby.net**](https://hedeby.net) — the personal portfolio, CV, and open-source showcase of **Lasse Hamer Hedeby**, Senior Automation Engineer & Enterprise OT Architect.

---

## Highlights

- **Zero-Build Static Architecture:** Pure HTML5, CSS3 custom properties, and vanilla JavaScript — fast, dependency-free, and deployed directly from `/docs` via GitHub Pages.
- **Light & Dark Mode Selector:** Persistent theme toggle (`localStorage`) with automatic `prefers-color-scheme` detection and flash-free initial rendering.
- **AI & Industrial Automation Open-Source Showcase:** Features public GitHub engineering projects including [`siemens-simatic-agentic-skills`](https://github.com/LasseHedeby/siemens-simatic-agentic-skills), [`simatic-protobuf`](https://github.com/LasseHedeby/simatic-protobuf), [`machinery-logging-platform`](https://github.com/LasseHedeby/machinery-logging-platform), and [`ha-christmas-story-2024`](https://github.com/LasseHedeby/ha-christmas-story-2024).
- **Interactive Deliverables Filtering:** Filter enterprise OT architecture, IIoT/UNS, IEC 62443 security, standardization, motion control, and digital twin deliverables by domain.
- **Print / Save as PDF CV:** Built-in `@media print` stylesheet and one-click print action for generating a clean, light-mode PDF CV.
- **SEO & Accessibility:** Open Graph / Twitter Card metadata, `Person` JSON-LD structured data, skip-to-content navigation, keyboard-accessible controls, and `prefers-reduced-motion` support.

---

## Repository Structure

```text
hedeby.net/
├── docs/                   # GitHub Pages publishing root (hedeby.net)
│   ├── index.html          # Main portfolio & CV page
│   ├── styles.css          # Dark/Light theme tokens, responsive layout, print CSS
│   ├── script.js           # Theme switcher, nav/scroll state, filtering, print trigger
│   ├── CNAME               # Custom domain configuration (hedeby.net)
│   └── assets/             # Deployed favicon and contact world map image
├── Assets/                 # Source/archive graphic assets (not served by Pages)
├── LICENSE                 # MIT License (website source code)
├── .gitignore              # Local OS/editor ignores
└── README.md               # Repository documentation
```

---

## Tech Stack

- **Markup & Styling:** Semantic HTML5, CSS3 Grid/Flexbox, CSS Custom Properties (`[data-theme="dark"]` / `[data-theme="light"]`)
- **Interactivity:** Vanilla ES6+ JavaScript (no frameworks or build step)
- **Typography & Icons:** [Inter](https://fonts.google.com/specimen/Inter), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), and [Font Awesome 6](https://fontawesome.com/)
- **Hosting & Analytics:** GitHub Pages (`/docs` on `main`) + Cloudflare Web Analytics

---

## Local Preview

No build tools or package managers required. Serve the `docs/` directory with any static HTTP server:

```bash
python3 -m http.server 8000 --directory docs
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

---

## Deployment

GitHub Pages publishes directly from the **`docs/`** folder on the **`main`** branch using the custom domain configured in [`docs/CNAME`](./docs/CNAME). Pushing changes to `main` automatically triggers a live site update.

---

## License & Content Notice

- **Website Source Code (`docs/index.html`, `docs/styles.css`, `docs/script.js`):** Licensed under the [MIT License](./LICENSE).
- **Personal Content & Identity:** Biographical copy, career history, contact details, and branding belong to **Lasse Hamer Hedeby** (All Rights Reserved) and may not be reused to impersonate or represent the author.
- **Third-Party Assets (`Assets/`):** Stock and template files archived under `Assets/` remain subject to their respective original licenses (see individual license files inside `Assets/`).
