# Optimus Prime.. Cinematic Scroll Transformation

> A scroll-controlled cinematic experience that transforms a mechanical truck into Optimus Prime across **200 high-resolution frames**. Built with Next.js, Framer Motion, and HTML Canvas for buttery-smooth frame interpolation.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-FF0055?logo=framer)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

---

## Features

- **Scroll-Driven Animation** — 200 frames mapped to scroll position for a cinematic transformation sequence
- **Canvas Rendering** — High-performance `<canvas>` drawing with device pixel ratio support for razor-sharp visuals
- **Responsive Cover Mode** — Frames fill the entire viewport edge-to-edge, like `object-fit: cover`
- **Keyboard Navigation** — Use arrow keys (↑↓←→) to step through frames manually
- **Reduced Motion Support** — Respects `prefers-reduced-motion` for accessibility, showing a static fallback
- **DPR-Aware** — Automatically scales canvas for Retina and high-DPI displays
- **Frame Preloading** — All 200 frames are preloaded in memory for instant playback

---

## Tech Stack

| Technology     | Purpose                          |
| -------------- | -------------------------------- |
| Next.js 16     | App Router, SSR, Turbopack       |
| React 19       | UI components                    |
| Framer Motion  | Scroll progress tracking         |
| HTML Canvas    | High-performance frame rendering |
| Tailwind CSS 4 | Utility-first styling            |
| TypeScript 5   | Type safety                      |

---

## Project Structure

```
transformingoptimus-prime/
├── app/
│   ├── globals.css        # Global styles, CSS variables, fonts
│   ├── layout.tsx         # Root layout with Orbitron & Rajdhani fonts
│   └── page.tsx           # Main page — scroll container + FrameCanvas
├── components/
│   └── FrameCanvas.tsx    # Core canvas component (scroll → frame rendering)
├── public/
│   └── frames/            # 200 JPG frames (ezgif-frame-001.jpg → 200.jpg)
├── next.config.ts
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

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

| Input             | Action                         |
| ----------------- | ------------------------------ |
| Scroll Down       | Advance the transformation     |
| Scroll Up         | Reverse the transformation     |
| Arrow Right / Down| Step forward one frame         |
| Arrow Left / Up   | Step backward one frame        |

---

## Author

**[RishiBuilds](https://github.com/RishiBuilds)**
