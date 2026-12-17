# Pranjal Dhirani — Portfolio

A personal portfolio website for **Pranjal Dhirani**, built as a new standalone React project.

This site is based on Pranjal's confirmed interview profile (see `../content/` source-of-truth files) and is designed to present her learning journey, skills, and projects honestly.

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS (v4)
- Framer Motion
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Lint

```bash
npm run lint
```

## Project Structure

```text
src/
  components/    # UI sections and shared components
  data/          # Confirmed profile/project content
  hooks/
  utils/
  index.css      # Global styles and design tokens
  App.tsx
  main.tsx
public/
  favicon.svg
  robots.txt
  sitemap.xml
content/ (workspace root)
  pranjal-profile.md
  projects.md
  brand-guidelines.md
  design-strategy.md
```

## Content & Privacy Notes

- All personal content is based on Pranjal's confirmed interview answers.
- Location and age are intentionally not displayed.
- Skills are listed only at confirmed levels (no fabricated percentages or expertise).
- LiveX coursework is presented as coursework/practice, not professional experience.
- Contact uses a real mailto link (no fake backend form).

## Deployment

Recommended: **Vercel** (simple static/Vite deployment).

1. Push this project to a new GitHub repository (only after Pranjal approves).
2. Import the repo in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`

No public deployment/domain connection should be made without Pranjal's approval.
# portfolio  
