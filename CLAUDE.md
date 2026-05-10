# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — start the dev server on http://localhost:3000
- `npm run build` — production build
- `npm start` — run the production build
- `npm run lint` — ESLint (flat config in `eslint.config.mjs`)

There is no test runner configured.

## Stack notes that don't match older training data

- **Next.js 16.2.6 + React 19.2.4.** Training data through Next 14/15 is unreliable here. Per `AGENTS.md`, consult `node_modules/next/dist/docs/` (organized as `01-app`, `02-pages`, `03-architecture`) before writing non-trivial framework code. App Router lives in `src/app/`.
- **Tailwind CSS v4.** `src/app/globals.css` uses the v4 syntax (`@import "tailwindcss";` and `@theme inline { ... }`) — not v3's `@tailwind base/components/utilities` directives. The PostCSS plugin is `@tailwindcss/postcss`. Theme tokens are declared as CSS custom properties inside `@theme inline`.
- **ESLint 9 flat config.** `eslint.config.mjs` composes `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript` via `defineConfig`.
- **Path alias.** `@/*` resolves to `./src/*` (see `tsconfig.json`).
- **Fonts.** `Geist` and `Geist_Mono` are loaded via `next/font/google` in `src/app/layout.tsx` and exposed as `--font-geist-sans` / `--font-geist-mono` to Tailwind's `--font-sans` / `--font-mono` theme tokens.


## Project
Personal portfolio for Nuran Sahabandu, a 2nd-year IT student at SLIIT
specializing in Software Engineering, full-stack, mobile, and AI/ML.

## Stack
- Next.js 16 App Router, TypeScript strict mode
- Tailwind CSS for styling
- GSAP + ScrollTrigger for scroll animations
- Framer Motion for micro-interactions
- React Three Fiber for 3D backgrounds

## Design
- Dark techy aesthetic — deep blacks (#0a0a0a), terminal greens (#00ff41), electric blues (#00d4ff)
- Scrollytelling narrative: the whole site tells a story as you scroll
- No detached fade-in animations — everything is part of a continuous scroll timeline

## Conventions
- Server components by default, client components only when using browser APIs
- No `any` types
- Always use TypeScript interfaces for data shapes
- Keep components in /src/components, sections in /src/sections
- Run `npm run dev` to start on localhost:3000
- Run `npm run build` to verify no type errors before committing

## Don't
- Don't use CSS modules, use Tailwind only
- Don't mix GSAP and Framer Motion on the same element
- Don't use inline styles except for dynamic GSAP values