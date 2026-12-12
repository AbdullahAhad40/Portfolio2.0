# Md. Abdullah — Portfolio

A four-page static portfolio for presenting Md. Abdullah's profile, academic background, projects, and contact links. The site uses semantic HTML, a shared stylesheet, and vanilla JavaScript; it has no build step or runtime package dependencies.

## Technologies

- HTML5 for the four pages and their content
- CSS3 for layout, themes, responsive styling, and motion
- Vanilla JavaScript for navigation, theme persistence, project filters, certificate previews, and contact interactions
- Google Fonts for Syne, IBM Plex Sans, and JetBrains Mono, with system fallbacks when the font service is unavailable

## Project structure

```text
.
├── index.html                 # Home
├── about.html                 # Profile, education, certificates, skills
├── projects.html              # Project archive and category filters
├── contact.html               # Contact and social links
├── assets/
│   ├── css/style.css          # Shared design system and responsive styles
│   └── js/app.js              # Shared interactive behavior
├── certificates/              # Certificate originals and optimized WebP images
├── icons/                     # Original contact icon images
├── logos/                     # Brand, favicon, and institution logos
├── profile-pic/               # Profile images in source and optimized formats
├── app.js                     # Legacy script; current pages do not load this file
└── REDESIGN_PLAN.md            # Historical design notes; not used by the site
```

## Run locally

Serve the project root over HTTP so the JavaScript module loads correctly. From this directory, run:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`. Stop the local server with `Ctrl+C`. No package installation or compilation is required.

## Features

- Four responsive pages with shared desktop and mobile navigation
- Dark and light themes, with the selected theme saved in browser storage
- Scroll progress, page-entry loading treatment, and scroll-triggered reveals
- Reduced-motion support
- Category filters for Java, database, and C projects
- Certificate previews in a native dialog, with direct image links as a fallback
- Email copying with `mailto:` fallback, plus existing social/contact destinations
- Locally stored profile, logo, certificate, and contact icon assets

## Updating content and assets

- Edit the relevant page: `index.html` for the homepage, `about.html` for profile and education, `projects.html` for project cards, or `contact.html` for contact links.
- Project filters use each card's `data-category` value and the buttons' `data-filter` values. If the project list changes, update the displayed filter counts as well.
- Contact links are in `contact.html`; the email copy action uses both its `href` and `data-copy` value.
- Replace images in their existing folders and update the corresponding relative `src`, link, alt text, and intrinsic dimensions in the page markup.
- Shared layout, theme colors, focus states, and responsive rules are in `assets/css/style.css`. Shared behavior is in `assets/js/app.js`.

The pages intentionally contain no canonical URL or absolute social-preview image URL because a production domain has not been supplied.