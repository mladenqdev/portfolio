---
title: "MovieVault"
order: 4
glyph: "!"
years: "2025 to 2026"
summary: "A film community with ratings, reviews, watchlists, watch rooms with live chat and an AI assistant."
annotation: "The rate limiter is one Postgres upsert on database time, so it stays correct across serverless instances. The assistant streams its answer and grounds it with TMDB tool calls."
stack: ["Next.js 15", "TypeScript", "Prisma, Postgres", "NextAuth", "Supabase Realtime", "Groq"]
status: "live"
links:
  - label: "Live site"
    href: "https://movie-vaultz.vercel.app"
  - label: "GitHub"
    href: "https://github.com/mladenqdev/movie-vault"
stats: ["137 commits", "36 API routes", "50 automated tests", "13 data models"]
still: "../../assets/stills/movie-vault.png"
stillAlt: "MovieVault home page with search and trending titles"
---

## The position

MovieVault is a Next.js 15 app for rating, reviewing and discussing films and TV shows, with watchlists, invite-only watch rooms and an AI assistant built on TMDB and OMDb data. It runs under a written zero-extra-cost rule: free tiers only. The only remote database is production, a hosted Supabase Postgres, so every change is tested against a local Supabase in Docker first.

## Candidate moves

Two parts had an earlier version in the history. Rate limiting started in memory, which counts per serverless instance. I moved it to a shared counter in the existing Postgres rather than adding a service. Realtime started as a public broadcast channel per watch room carrying full payloads, so room content travelled on public channels. I removed those events, ran on authenticated HTTP polling, then rebuilt realtime as private, signal-only topics.

## The move played

The App Router serves 36 route handlers over Prisma, with NextAuth for email and password login and SWR on the client. Title pages merge TMDB data with IMDb, Rotten Tomatoes and Metacritic scores from OMDb, cached in Postgres. A failed lookup keeps the last good row. Top Rated re-ranks three TMDB pages with a Bayesian weighted rating and a 1,000-vote floor. In a watch room the host picks a title or episode for every accepted member, and each title gets its own chat thread. The repo has 50 automated tests, including 8 Playwright browser tests.

## Annotations

### One upsert as the rate limiter

The limiter is one `INSERT ... ON CONFLICT DO UPDATE` that takes its window from `statement_timestamp()`, so every instance shares one clock and one count. Keys are HMACs, so no email or IP is stored. If the table is down it answers 503 rather than failing open. A test sends 30 parallel requests through three Prisma clients at a limit of 5: exactly 5 pass.

### Realtime that carries no data

The broker only ever says "re-read this". A session route signs a 120-second JWT for a dedicated Postgres role, scoped to one private topic per user. An RLS policy lets that role read only its own topic, and there is no INSERT policy, so clients cannot publish. The topic includes an HMAC of the password hash, so a password change rotates it.

### A grounded, cancellable assistant

The assistant streams from Groq in a tool loop: up to five rounds in which gpt-oss-120b can call five TMDB tools instead of answering from memory. The last round forces `tool_choice: "none"`, so a reply never ends mid-call. The request's abort signal reaches Groq and TMDB, so Stop ends upstream work too.

## Still on the board

Expired rate-limit rows are not pruned: the cleanup function exists, but nothing calls it. Email delivery, image uploads, Groq generation and video playback lack end-to-end tests. One low-severity advisory in the Quill editor has no upstream fix.
