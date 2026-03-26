# Burnett Lab Website — Build Context

**Project:** Demo lab website for Dr. Lindsey A. Burnett, MD, PhD — UC San Diego
**Server:** `node server.js` → http://localhost:4500
**Created:** March 26, 2026

---

## PI Profile

| Field | Detail |
|-------|--------|
| **Full Name** | Lindsey A. Burnett, MD, PhD |
| **Title** | Assistant Professor |
| **Department** | Obstetrics, Gynecology & Reproductive Sciences |
| **Division** | Urogynecology & Reconstructive Pelvic Surgery |
| **Institution** | UC San Diego School of Medicine |
| **Clinical Program** | Director, Pelvic Health After Birth (P-HAB) Program |
| **Joined UCSD Faculty** | July 2022 |
| **Email** | liburnett@health.ucsd.edu |
| **ORCID** | https://orcid.org/0000-0002-6430-4498 |
| **Google Scholar** | https://scholar.google.com/citations?user=-NVkQt4AAAAJ |
| **Twitter** | @LindseyABurnett |
| **Lab Website** | https://obgyn.ucsd.edu/research/labs/burnett/ |

### Education
- PhD, Molecular & Cellular Biology — Arizona State University (allurin/sperm chemotaxis with Chandler & Bieber)
- Postdoctoral Fellowship, Physiology & Biophysics — University of Washington (adenosine receptors with Hille & Babcock)
- MD — University of Illinois College of Medicine (EMMPRIN research with Nowak)
- Residency, OB/GYN — UC San Diego / Kaiser
- Fellowship, FPMRS — UC San Diego / Kaiser (trained with Alperin and Brubaker)

---

## Architecture

- **Vanilla HTML/CSS/JS** — no frameworks, no build step
- **5 HTML pages:** `index.html` (Home), `people.html`, `publications.html`, `opportunities.html`, `news.html`
- **Single data layer:** `js/data.js` — all content lives here (team, publications, themes, grants, news)
- **CSS architecture:** `main.css` (shared layout) + `variant-{A,B,C,D}.css` (theme colors) + `responsive.css`
- **Theme switcher:** `?theme=A|B|C|D` query param; floating pill UI on every page
- **Server:** Zero-dependency Node.js HTTP server with landing page showing all 4 variants
- **Static site** — deployable to any static host (Netlify, GitHub Pages, etc.)

## 4 Design Variants

| Variant | Name | Fonts | Palette |
|---------|------|-------|---------|
| **A** | Pacific Biomedical | Playfair Display + Inter + JetBrains Mono | Sand `#F5F0E8`, navy `#006A96`, teal `#2DD4BF`, copper `#B87333` |
| **B** | Neon Anatomy | Space Grotesk + DM Sans + JetBrains Mono | Midnight `#0C0E12`, violet `#8B5CF6`, cyan `#06B6D4`, gold `#FBBF24` |
| **C** | Clinical Precision | Source Serif 4 + DM Sans + IBM Plex Mono | White `#FAFBFC`, Triton navy `#182B49`, cardinal `#C41230`, blue `#006A96` |
| **D** | Renaissance Scholar | Crimson Pro + Source Sans 3 + Fira Code | Parchment `#F8F4ED`, walnut `#2C1810`, copper `#B87333`, forest `#1B4332` |

**Default:** Variant B (Neon Anatomy)

## Research Themes (5)

1. **Pelvic Floor Muscle Biology & Birth Injury** (`pelvic-muscle`) — color: `#006A96`
2. **Urinary Microbiome & Metabolomics** (`urobiome`) — color: `#2DD4BF`
3. **Metabolism & Pelvic Floor Disorders** (`metabolism`) — color: `#8B5CF6`
4. **Clinical Urogynecology & Health Equity** (`clinical`) — color: `#C41230`
5. **Foundational Reproductive Biology** (`foundations`) — color: `#B87333`

## Team (as of March 2026)

| Name | Role | Photo |
|------|------|-------|
| Lindsey Burnett, MD, PhD | PI | burnett.png |
| Katelyn Fong | Research Staff, P-HAB | fong.png |
| Danahe Medina-Hernandez | Lab Assistant | (none) |
| Tiffany Aung | Student Researcher | aung.png |
| Ella Rust | Student Researcher | rust.png |
| Devika Rao | Student Researcher | rao.jpg |

**Alumni:** Megan Routzong, PhD (now at UT Southwestern); Luna Glenn Reyes (CADRE intern)

## Key Collaborators

- Marianna Alperin (UCSD) — pelvic floor, biomaterials
- Linda Brubaker (UCSD) — urobiome, recurrent UTI
- Pieter Dorrestein (UCSD Pharmacy) — metabolomics
- Karen Christman (UCSD Bioengineering) — ECM hydrogels
- Alan Wolfe (Loyola) — urinary microbiology
- Stacy Aslam (UCSD) — phage therapy
- Catherine Putonti (Loyola) — bacteriophage genomics
- Charles Nager (UCSD Emeritus) — urogynecology

## Publications

37 verified publications (2004–2026), each with confirmed PMID and DOI. Span four career phases:
1. **Arizona State (2004–2012):** Allurin/CRISP sperm chemoattractants — 9 papers
2. **UW Seattle (2009–2010):** Sperm ion channels (CatSper, adenosine receptors) — 3 papers
3. **UIUC Med School (2012–2016):** Uterine exosomes, cardiac ablation — 3 papers
4. **UC San Diego (2019–present):** Pelvic floor, urobiome, metabolomics, clinical — 22 papers

All publications are filterable by research theme on the Publications page.

## Content Editing

All content lives in `js/data.js`. This is the single source of truth.

Sections in data.js:
- `lab` — institution info, contact, social links
- `mission` / `vision` — text blocks
- `themes` — 5 research themes with id, title, color, summary, detail, keyPubs
- `pi` — PI profile with bio, education, links
- `team` — staff, students, alumni (each with name, role, photo, bio)
- `collaborators` — name, credentials, affiliation, area, theme
- `publications` — year, title, authors, journal, PMID, DOI, theme
- `grants` — source, title, period, status
- `news` — date, title, excerpt, url
- `opportunities` — intro text + position descriptions
- `societies` — professional society memberships

## File Structure

```
├── index.html
├── people.html
├── publications.html
├── opportunities.html
├── news.html
├── server.js               (local dev server, port 4500)
├── package.json
├── CLAUDE.md               (this file)
├── README.md
├── .gitignore
├── css/
│   ├── main.css
│   ├── variant-A.css
│   ├── variant-B.css
│   ├── variant-C.css
│   ├── variant-D.css
│   └── responsive.css
├── js/
│   ├── data.js             (ALL content)
│   └── main.js             (rendering engine)
├── images/
│   ├── team/               (headshots from UCSD)
│   └── hero/               (empty — add hero images here)
└── data/                   (empty — for future data files)
```

## Remaining Work

- [ ] PI review of all content (bios, theme descriptions, publication selection)
- [ ] Hero images: generate or select field-appropriate scientific illustrations per variant
- [ ] Additional team photos (Danahe Medina-Hernandez has no photo)
- [ ] Gallery section with lab photos
- [ ] GSAP scroll animations (currently using CSS-only IntersectionObserver reveals)
- [ ] AI infrastructure: llms.txt, agents.txt, robots.txt, sitemap.xml, JSON-LD
- [ ] Mobile hamburger menu testing on real devices
- [ ] Actual deployment to hosting provider
- [ ] Custom domain setup
- [ ] Consider whether earlier-career publications (pre-UCSD) should appear
- [ ] P-HAB Program dedicated section or page
- [ ] News scraping from UCSD OB-GYN website
