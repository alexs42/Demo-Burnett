# Burnett Lab Website — Demo

A demonstration lab website for **Dr. Lindsey A. Burnett, MD, PhD** at UC San Diego, featuring **4 switchable design variants** sharing one HTML/JS structure.

## Quick Start

```bash
npm install        # no dependencies needed for static site; only for dev server
node server.js     # http://localhost:4500
```

Then visit **http://localhost:4500/** — the landing page links to all 4 variants.

Or open any HTML file directly in a browser (no server required for basic viewing).

## 4 Design Variants

Switch via `?theme=A|B|C|D` query parameter or use the floating theme switcher (bottom-right).

| Variant | Name | Style |
|---------|------|-------|
| **A** | Pacific Biomedical | Warm sand + UCSD navy + teal. Playfair Display + Inter. |
| **B** | Neon Anatomy | Dark mode + electric violet + cyan. Space Grotesk + DM Sans. |
| **C** | Clinical Precision | Clean white + Triton navy + cardinal red. Source Serif 4 + DM Sans. |
| **D** | Renaissance Scholar | Parchment + walnut + copper. Crimson Pro + Source Sans 3. |

**Default:** Variant B (Neon Anatomy)

## Pages

- **Home** (`index.html`) — Hero, mission, research themes, team preview, news
- **People** (`people.html`) — PI profile, staff, students, alumni, collaborators
- **Publications** (`publications.html`) — 37 verified publications with PubMed/DOI links, filterable by theme
- **Opportunities** (`opportunities.html`) — Open positions, contact info
- **News** (`news.html`) — Awards, highlights, press

## Architecture

- **Vanilla HTML/CSS/JS** — no frameworks, no build step
- **Single data layer:** `js/data.js` contains all content (team, publications, themes, grants, news)
- **CSS architecture:** `main.css` (shared layout) + `variant-{A,B,C,D}.css` (theme colors) + `responsive.css` (breakpoints)
- **Rendering:** `main.js` detects the current page and renders content from `data.js`
- **Server:** Zero-dependency Node.js HTTP server (`server.js`) — only needed for local preview

## Editing Content

All content lives in **`js/data.js`**. Edit this single file to update:

- Lab info, mission, vision
- Research themes (titles, summaries, detail text)
- PI profile and bio
- Team members (staff, students, alumni)
- Collaborators
- Publications (each with PMID, DOI, theme tag)
- Grants
- News items
- Opportunities text

## File Structure

```
├── index.html              Home page
├── people.html             People & Collaborations
├── publications.html       Publications & Grants
├── opportunities.html      Join the Lab & Contact
├── news.html               News & Awards
├── server.js               Local dev server (port 4500)
├── css/
│   ├── main.css            Shared layout & components
│   ├── variant-A.css       Pacific Biomedical theme
│   ├── variant-B.css       Neon Anatomy theme
│   ├── variant-C.css       Clinical Precision theme
│   ├── variant-D.css       Renaissance Scholar theme
│   └── responsive.css      Mobile/tablet breakpoints
├── js/
│   ├── data.js             ALL content (single source of truth)
│   └── main.js             Theme switcher, nav, page rendering
└── images/
    └── team/               Team headshots
```

## Deployment

This is a **static site** — deploy the entire folder (minus `server.js` and `node_modules/`) to any static host:

- **Netlify:** Drag-and-drop the folder, or connect this repo
- **GitHub Pages:** Enable in repo settings (source: root of main branch)
- **Cloudflare Pages / Vercel:** Connect repo, no build command needed

## Data Sources

- Publications verified against PubMed (37 unique papers, 2004–2026)
- Team photos downloaded from [UCSD OB-GYN Burnett Lab](https://obgyn.ucsd.edu/research/labs/burnett/)
- Research themes synthesized from publication corpus and lab website descriptions
- All PMIDs confirmed to resolve to correct papers with consistent author attribution

## Credits

Built as a demonstration website. Content sourced from publicly available UCSD faculty profiles, PubMed, and the Burnett Lab website.
