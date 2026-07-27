# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project state

This repository holds two unrelated things side by side:

- `index.html` — a standalone static HTML file, unconnected to the Next.js app below.
- A Next.js 16 app (App Router, TypeScript, Tailwind CSS v4, Turbopack), scaffolded with `create-next-app`. App code lives under `src/app/`.

## Commands

- `npm run dev` — start the dev server (Turbopack).
- `npm run build` — production build.
- `npm run start` — run the production build.
- `npm run lint` — run ESLint (flat config in `eslint.config.mjs`).

There is no test suite configured.

## Architecture

- App Router: routes/pages live under `src/app/`; `src/app/layout.tsx` is the root layout, `src/app/page.tsx` is the home page.
- Styling: Tailwind CSS v4 via `@tailwindcss/postcss` (see `postcss.config.mjs`); global styles in `src/app/globals.css`.
- Import alias `@/*` maps to `src/*` (see `tsconfig.json`).
