# Portfolio 2.0 - Complete Redesign Architecture Plan

## Current State Analysis
- 4-page static site (Home, About, Projects, Contact)
- Vanilla HTML/CSS/JS with Font Awesome + Google Fonts (Poppins)
- Dark/Light theme support with CSS custom properties
- Basic IntersectionObserver scroll reveals
- Accessible mobile nav drawer, certificate lightbox
- Responsive breakpoints: 992px, 768px, 480px

## Design System Overhaul

### 1. Color & Surface System
**Dark Theme (Default):**
- Base: `#06080a` (deep charcoal, not pure black)
- Surface: `#0d1117` (GitHub-like)
- Surface Elevated: `#161b22`
- Card: `rgba(255,255,255,0.035)` with 1px `rgba(255,255,255,0.06)` border
- Card Hover: `rgba(255,255,255,0.07)` with accent border
- Accent: `#00e5c7` (refined teal, less neon)
- Accent Muted: `rgba(0,229,199,0.15)`
- Text Primary: `#f0f6fc`
- Text Secondary: `#8b949e`
- Text Muted: `#6e7681`

**Light Theme:**
- Base: `#f6f8fa`
- Surface: `#ffffff`
- Surface Elevated: `#f6f8fa`
- Card: `#ffffff` with 1px `rgba(27,31,35,0.08)` border
- Card Hover: `#f6f8fa` with accent border
- Accent: `#008771` (WCAG AA on white)
- Text Primary: `#1f2328`
- Text Secondary: `#424a53`
- Text Muted: `#656d76`

### 2. Typography System
- **Display/Heading Font:** `Syne` (distinctive, geometric, wide) - weights 400/500/600/700/800
- **UI/Body Font:** `IBM Plex Sans` (clean, technical, readable) - weights 300/400/500/600/700
- **Mono/Code Font:** `JetBrains Mono` - weights 400/500/600
- **Scale:** Fluid clamp-based (rem-based with viewport scaling)
- **Display Tracking:** `-0.03em` for headlines
- **Line Heights:** 1.1 (display), 1.3 (heading), 1.6 (body), 1.5 (UI)

### 3. Spacing & Layout Tokens
- Space Scale: `0.25rem` base (4px) → 4, 8, 12, 16, 24, 32, 48, 64, 96, 128
- Container Max: `1200px` (content), `1400px` (full-bleed)
- Border Radius: `6px` (sm), `12px` (md), `18px` (lg), `24px` (xl), `9999px` (full)
- Shadow System: Layered (ambient + direct + glow)

### 4. Motion System
**Easing Curves:**
- `ease-out-expo: [0.19, 1, 0.22, 1]` - primary UI transitions
- `ease-out-quart: [0.25, 1, 0.5, 1]` - card reveals
- `ease-spring: [0.34, 1.56, 0.64, 1]` - magnetic/tactile interactions
- `linear` - scroll-linked only

**Durations:**
- Fast: `150ms` (micro-interactions)
- Normal: `300ms` (UI transitions)
- Slow: `500ms` (card reveals, section entrances)
- Ambient: `800-1200ms` (scroll parallax, hero)

**Stagger:** `80ms` base increment for cascade reveals

## Page Architecture

### Home (`index.html`)
- Sticky glassmorphic nav with scroll progress indicator
- Hero: Bold value statement + animated focal point (canvas/WebGL or SVG blob)
- Featured project carousel (3 cards) with horizontal scroll snap
- Capabilities preview (6 pills with hover expand)
- CTA band to Projects page

### About (`about.html`)
- Hero with portrait + bio
- Timeline-style experience/education (vertical, scroll-revealed)
- Skills as categorized chips with proficiency rings
- Achievements as masonry cards
- Certificates in lightbox gallery (enhanced)

### Projects (`projects.html`)
- Filter tabs (All, Web, Systems, Data, Hardware) with shared-element transition
- Rich project cards: thumb, tags, metrics, description, links
- Click → drawer/detail modal with case study (problem, approach, outcome, stack)
- Keyboard navigable, focus trapped

### Contact (`contact.html`)
- Minimal hero with animated "Hello World" typewriter
- Contact cards with magnetic hover, one-click copy
- Social links with hover preview tooltips
- Simple contact form (Formspree/Netlify) with validation states

## Animation Implementation

### 1. Entrance Choreography (Above Fold)
- Nav: slide down + fade (200ms)
- Hero headline: letter-by-letter (stagger 30ms, 600ms total)
- Hero subhead: fade + slide up (delay 200ms, 500ms)
- Hero CTA: scale in (delay 400ms, 400ms spring)
- Focal point: scale + rotate in (delay 100ms, 800ms)

### 2. Scroll-Revealed Sections
- `IntersectionObserver` with `rootMargin: "0px 0px -10% 0px"`
- `threshold: 0.1`, `once: true`
- Stagger children: `transition-delay: calc(var(--stagger-index) * 80ms)`

### 3. Scroll-Linked Effects
- Nav background opacity based on scrollY
- Progress bar at top (0→100%)
- Hero focal point: subtle parallax (translateY up to -50px)
- Project cards: slight scale/opacity on scroll approach

### 4. Micro-Interactions
- Nav pills: `layoutId` shared element transition (Framer Motion style via FLIP)
- Buttons: magnetic follow (mouse proximity), press scale(0.96)
- Cards: 3D tilt on mouse move (max 3°), glow follows cursor
- Tags: spring hover expand
- Copy button: success checkmark animation

### 5. Reduced Motion
- `@media (prefers-reduced-motion: reduce)` disables all non-essential motion
- Instant transitions, no parallax, no stagger delays
- `scroll-behavior: auto`

## Technical Stack
- **Zero dependencies** (vanilla ES6+)
- **CSS-first animations** (keyframes, transitions, `@property` for smooth color)
- **Web Animations API** for complex sequences (supported everywhere)
- **IntersectionObserver** for scroll reveals
- **ResizeObserver** for responsive layout adjustments
- **CSS `@property`** for animating custom properties (color, blur)

## File Structure (New)
```
/ (root)
├── index.html
├── about.html
├── projects.html
├── contact.html
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Design tokens (custom properties)
│   │   ├── base.css            # Reset, typography, utilities
│   │   ├── components.css      # Reusable components (btn, card, nav, etc.)
│   │   ├── layout.css          # Grid, container, section spacing
│   │   ├── motion.css          # Keyframes, transitions, reduced-motion
│   │   └── pages/              # Page-specific styles
│   ├── js/
│   │   ├── core/
│   │   │   ├── init.js         # App bootstrap
│   │   │   ├── theme.js        # Theme management
│   │   │   ├── motion.js       # Animation utilities (WAAPI helpers)
│   │   │   ├── observe.js      # IntersectionObserver wrapper
│   │   │   └── utils.js        # DOM, easing, FLIP helpers
│   │   ├── components/
│   │   │   ├── nav.js          # Navigation + scroll progress
│   │   │   ├── hero.js         # Hero focal point animation
│   │   │   ├── project-card.js # Project card interactions
│   │   │   ├── filter-tabs.js  # Filter with FLIP transition
│   │   │   ├── lightbox.js     # Certificate/project lightbox
│   │   │   └── contact.js      # Copy, form, magnetic buttons
│   │   └── pages/
│   │       ├── home.js
│   │       ├── about.js
│   │       ├── projects.js
│   │       └── contact.js
│   └── fonts/                  # Self-hosted fonts (WOFF2)
└── images/                     # Optimized assets (WebP/AVIF)
```

## Implementation Priority
1. **Design tokens + base styles** (foundation)
2. **Navigation + scroll progress** (shared across pages)
3. **Home page** (hero, entrance choreography, focal point)
4. **Projects page** (filter tabs, cards, drawer)
5. **About page** (timeline, skills, achievements)
6. **Contact page** (magnetic buttons, form)
6. **Motion polish + reduced-motion audit**
7. **Cross-browser testing + performance check**