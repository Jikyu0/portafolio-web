# Juliana Mejia — Portfolio

Bilingual (ES/EN) portfolio of UX/UI design and frontend work.

**Live:** https://portafolio-web-beta-two.vercel.app

## Stack

- **React 19 + TypeScript + Vite** with React Router
- **Tailwind CSS 4** with brand tokens in `src/index.css`
- **Three.js** via React Three Fiber for the 3D hero, loaded only when the browser is idle
- **GSAP + ScrollTrigger** for scroll animations, **Lenis** for smooth scrolling, **Motion** for page transitions
- **i18next** for Spanish/English content
- **Vitest + Testing Library** for tests

## Structure

```
src/
├── app/           # router and app-wide providers (smooth scroll)
├── features/
│   ├── home/      # hero (3D sparkles) and work grid
│   └── projects/  # project catalog and case study pages
└── shared/        # i18n, layout, custom cursor, hooks
```

Project content (texts, images, links) lives in `src/features/projects/projects.ts`.

## Scripts

```bash
npm run dev      # start the dev server
npm test         # run the test suite
npm run build    # type-check and build for production
npm run lint     # lint with oxlint
```

## Accessibility and performance

- Respects `prefers-reduced-motion`: animations, 3D scene and custom cursor are disabled
- Static fallback when WebGL is unavailable or the device cannot keep a smooth frame rate
- The 3D scene pauses when it is off screen or the tab is hidden
