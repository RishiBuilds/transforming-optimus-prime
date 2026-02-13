# Optimus Prime — Cinematic Scroll Transformation

> A scroll-controlled cinematic experience that transforms a mechanical truck into Optimus Prime across **200 high-resolution frames** — plus immersive Lore, Gallery, and Timeline pages. Built with Next.js, Framer Motion, and HTML Canvas.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?logo=framer)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

---

## Features

### Home — Scroll Transformation
- **Scroll-Driven Animation** — 200 frames mapped to scroll position for a cinematic transformation sequence
- **Canvas Rendering** — High-performance `<canvas>` drawing with device pixel ratio support for razor-sharp visuals
- **Responsive Cover Mode** — Frames fill the entire viewport edge-to-edge, like `object-fit: cover`
- **Keyboard Navigation** — Use arrow keys (↑↓←→) to step through frames manually
- **Reduced Motion Support** — Respects `prefers-reduced-motion` for accessibility
- **Frame Preloading** — All 200 frames preloaded in memory for instant playback

### Lore — Character Profile
- Parallax hero section with cinematic character name reveal
- Origin story presented in scroll-triggered glass cards
- Animated ability stat bars (Strength, Speed, Intelligence, etc.)
- Iconic quotes section with staggered reveal animations
- Technical specifications table with scroll-triggered entrance

### Gallery — Transformation Frames
- Filterable tabs (All / Truck / Transforming / Robot) with animated tab indicator
- Responsive image grid displaying sampled transformation frames
- Hover effects with zoom, glow, and frame number reveal
- Fullscreen lightbox modal with prev/next navigation

### Timeline — 40 Years of Legacy
- Vertical animated timeline spanning 1984–2024
- Alternating left/right card layout on desktop, single-column on mobile
- Glowing center line with animated dot markers
- Color-coded era badges (Generation 1, Beast Wars, Movies, Modern Era)
- Highlighted milestone events with accent glow

### Shared Components
- **Navbar** — Glassmorphism navigation bar with animated active link indicator, mobile hamburger menu, and scroll-aware backdrop blur
- **Footer** — Cinematic footer with gradient glow line, Autobot insignia, navigation links, and tech stack credits

---

## Tech Stack

| Technology     | Purpose                                  |
| -------------- | ---------------------------------------- |
| Next.js 16     | App Router, SSR, Turbopack               |
| React 19       | UI components, hooks                     |
| Framer Motion  | Scroll tracking, animations, transitions |
| HTML Canvas    | High-performance frame rendering         |
| Tailwind CSS 4 | Utility-first styling                    |
| TypeScript 5   | Type safety                              |

---

## Project Structure

```
transforming-optimus-prime/
├── app/
│   ├── globals.css          # Global styles, CSS variables, custom utilities
│   ├── layout.tsx           # Root layout with Navbar, Footer, fonts
│   ├── page.tsx             # Home — scroll transformation experience
│   ├── lore/
│   │   └── page.tsx         # Lore — character profile & origin story
│   ├── gallery/
│   │   └── page.tsx         # Gallery — filterable frame grid & lightbox
│   └── timeline/
│       └── page.tsx         # Timeline — 40 years of Transformers history
├── components/
│   ├── FrameCanvas.tsx      # Core canvas component (scroll → frame rendering)
│   ├── Navbar.tsx           # Glassmorphism navigation bar
│   └── Footer.tsx           # Cinematic footer with glow effects
├── public/
│   └── frames/              # 200 JPG frames (ezgif-frame-001.jpg → 200.jpg)
├── next.config.ts
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Pages

| Route       | Description                                         |
| ----------- | --------------------------------------------------- |
| `/`         | Scroll-driven truck → Optimus Prime transformation  |
| `/lore`     | Character profile with stats, origin story, quotes   |
| `/gallery`  | Filterable frame grid with fullscreen lightbox       |
| `/timeline` | 40-year franchise history with animated timeline     |

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** or **yarn** or **pnpm**

### Installation

```bash
# Clone the repository
git clone https://github.com/RishiBuilds/transforming-optimus-prime.git
cd transforming-optimus-prime

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and **scroll down** to watch the transformation.

---

## Controls

| Input              | Action                     |
| ------------------ | -------------------------- |
| Scroll Down        | Advance the transformation |
| Scroll Up          | Reverse the transformation |
| Arrow Right / Down | Step forward one frame     |
| Arrow Left / Up    | Step backward one frame    |

---

## Author

**[RishiBuilds](https://github.com/RishiBuilds)**
