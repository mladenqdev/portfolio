# Mladen Savić, portfolio

Source of my personal site: selected work, experience and contact.

The site reads like an annotated chess game staged as a film. Chess gives the structure and the notation (opening, middlegame, endgame, numbered moves, an evaluation bar that follows the scroll). Film gives the lighting and the motion (grain, letterboxed stills, cuts between pages).

## Stack

- [Astro](https://astro.build), static output, no client framework
- Project case studies as Markdown in `src/content/projects`
- Plain CSS with custom properties in `src/styles/global.css`
- Small TypeScript modules for the board, the evaluation bar and the move list
- Self-hosted fonts through Fontsource

## Layout

```
src/
  content/projects/   one Markdown file per featured project (frontmatter + case study)
  data/site.ts        experience, credits, smaller projects, contact details
  components/         Board.astro (the knight's tour)
  layouts/Base.astro  head, evaluation bar, header
  pages/              index, work/[slug], 404
  assets/stills/      screenshots, optimized at build time
public/assets/        CV and certificates (stable URLs, linked from the CV)
```

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Adding a project

Add a Markdown file to `src/content/projects`. The frontmatter schema is in `src/content.config.ts`. `order` sets its move number, `sealed: true` marks a private repository and swaps the GitHub link for a request by email.
