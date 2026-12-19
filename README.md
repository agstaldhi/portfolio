# Agusta Aldhi - Personal Portfolio

Personal portfolio website for **Agusta Aldhi** (Digital Creative Developer), built with React, TypeScript, Tailwind CSS, and Three.js.

## Overview

The site opens with a full-viewport 3D hero gate (procedural faceted basalt monoliths, custom GLSL amber-gold crosshair beams, orbital rings, and bokeh dust) that automatically pauses rendering once scrolled out of view, then flows directly into clean, scrollable sections for profile, work, skills, journey, and contact.

## Highlights

- **3D Opening Hero (`Three.js` + `GLSL`)**: Responsive WebGL scene with pointer parallax, subtle scroll-exit glide, mobile portrait framing, and automatic off-screen pause via `IntersectionObserver`.
- **Selected Work Marquee & Case Studies**: Infinite right-to-left horizontal project strip with category filters, hover/focus pause, explicit `Pause / Play` control, and dedicated `/karya/:slug` detail pages.
- **Interactive Skills Index**: Filterable stack breakdown (`Frontend`, `Creative & 3D`, `Backend & Data`) linked directly to real projects.
- **Bilingual & Theme Controls**: Instant `ID / EN` switcher, Dark Obsidian / Light Gallery theme toggle, and explicit motion Play / Pause control with OS `prefers-reduced-motion` support.
- **Contact Form**: Integrated with Web3Forms, client-side validation (`react-hook-form`), honeypot spam protection, and direct `mailto:` fallback.

## Tech Stack

- **Core**: Vite 5, React 18, TypeScript, React Router 6
- **Styling & UI**: Tailwind CSS 3, Radix UI (`Dialog`, `Label`, `Slot`), Lucide Icons, Sonner
- **3D & Motion**: Three.js (custom GLSL shaders), Framer Motion (`LazyMotion`), Lenis
- **Forms**: React Hook Form, Web3Forms API

## Project Structure

```text
public/              # Static assets, favicon, OG image, sitemap, robots.txt
src/
  assets/            # Project screenshots and portrait imagery
  components/
    cursor/          # Custom pointer indicator on fine-pointer devices
    gl/              # Lazy-loaded HeroGateCanvas wrapper
    layout/          # Nav, Footer, SkipLink, GovernorBanner, RevealWeave
    project/         # Lazy-loaded /karya/:slug case study view
    sections/        # Hero, Profil, Karya, Keahlian, Jejak, Kontak
    ui/              # Shared accessible UI primitives
  data/              # Profile, projects, skills, and timeline data
  gl/                # Three.js HeroGateWorld, scroll bridge, GPU tier detection
  hooks/             # Experience context, reduced-motion hook
  i18n/              # Indonesian (id) and English (en) dictionaries
  pages/             # Index and NotFound routes
  styles/            # Design tokens and global styles
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:8080)
npm run dev
```

### Environment Variables

Create a `.env` file in the project root to enable contact form submissions via [Web3Forms](https://web3forms.com/):

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `8080` |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npm run analyze` | Build with bundle size visualizer (`stats.html`) |

## Content Customization

- **Identity & Social Links**: `src/data/profile.ts`
- **Projects & Screenshots**: `src/data/projects.ts` and `src/assets/`
- **Skills**: `src/data/stack.ts`
- **Journey & CV**: Update entries in `src/data/timeline.ts`, place your CV at `public/cv-aldhi.pdf`, and set `profile.cvUrl` in `src/data/profile.ts`.

## Contact

- **GitHub**: [github.com/agstaldhi](https://github.com/agstaldhi)
- **LinkedIn**: [linkedin.com/in/agstaldhi](https://linkedin.com/in/agstaldhi/)
- **Email**: [aldhiagst@gmail.com](mailto:aldhiagst@gmail.com)
