# hedeby.net

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fhedeby.net&label=hedeby.net&up_message=online&color=0284c7)](https://hedeby.net)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Hosted on GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-181717?logo=github&logoColor=white)](https://pages.github.com/)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-38bdf8)](#tech-stack)

Source repository for [**hedeby.net**](https://hedeby.net) — the personal website, open-source project hub, and dedicated CV of **Lasse Hamer Hedeby**.

---

## Highlights

- **Personal & Project-First Structure:** Focused on Lasse's open-source work rather than a corporate advisory pitch, with an engineering blog (`docs/blog/`) and the full Personal CV moved onto its own dedicated page (`docs/cv.html`).
- **Agentic AI PLC Development Section:** Dedicated showcase of the Siemens SIMATIC closed-loop AI + testing stack — [`siemens-simatic-agentic-skills`](https://github.com/LasseHedeby/siemens-simatic-agentic-skills) and [`TiaUnitTest`](https://github.com/LasseHedeby/TiaUnitTest) (`tiaut`).
- **Siemens SIMATIC PLC Libraries Catalog:** Dedicated extensible section for pure-SCL S7-1500 libraries, starting with [`simatic-protobuf`](https://github.com/LasseHedeby/simatic-protobuf) (`LProto`) and its online docs, PDF manual, and native TIA Portal `Shift+F1` help bundle.
- **Other Open-Source Projects:** Highlights [`machinery-logging-platform`](https://github.com/LasseHedeby/machinery-logging-platform) (EU 2023/1230 & prEN 50742 PoC) and [`ha-christmas-story-2024`](https://github.com/LasseHedeby/ha-christmas-story-2024).
- **Persistent Light & Dark Mode Selector:** Shared across both `index.html` and `cv.html` via `localStorage` with `prefers-color-scheme` detection and flash-free initial rendering.
- **Dedicated Print-Ready Personal CV (`docs/cv.html`):** Career timeline, competencies, interactive deliverables filter, certifications, and one-click `@media print` PDF export.

---

## Repository Structure

```text
hedeby.net/
├── docs/                   # GitHub Pages publishing root (hedeby.net)
│   ├── index.html          # Personal homepage & open-source project hub
│   ├── cv.html             # Dedicated Personal CV page (print-ready PDF)
│   ├── blog/               # Personal engineering blog & articles
│   │   ├── index.html      # Blog index page
│   │   └── christmas-agentic-plc-workflow.html
│   ├── styles.css          # Dark/Light theme tokens, responsive layout, print CSS
│   ├── script.js           # Theme switcher, nav/scroll state, filtering, print trigger
│   ├── CNAME               # Custom domain configuration (hedeby.net)
│   ├── .nojekyll           # Direct static publishing on GitHub Pages
│   └── assets/             # Portrait, project logos, blog illustrations, favicon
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

Then open [http://localhost:8000](http://localhost:8000) (and [http://localhost:8000/cv.html](http://localhost:8000/cv.html)) in your browser.

---

## Deployment

GitHub Pages publishes directly from the **`docs/`** folder on the **`main`** branch using the custom domain configured in [`docs/CNAME`](./docs/CNAME). Pushing changes to `main` automatically triggers a live site update.

---

## License & Content Notice

- **Website Source Code (`docs/index.html`, `docs/cv.html`, `docs/styles.css`, `docs/script.js`):** Licensed under the [MIT License](./LICENSE).
- **Personal Content & Identity:** Biographical copy, career history, contact details, and branding belong to **Lasse Hamer Hedeby** (All Rights Reserved) and may not be reused to impersonate or represent the author.
- **Third-Party Assets (`Assets/`):** Stock and template files archived under `Assets/` remain subject to their respective original licenses (see individual license files inside `Assets/`).
