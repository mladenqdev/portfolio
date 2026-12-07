---
title: "FPL Draft Tracker"
order: 5
glyph: "!"
years: "2025 to 2026"
summary: "A live companion for a Fantasy Premier League draft league: standings, a pitch view with live bonus points and a season recap."
annotation: "The cache refuses the \"game updating\" page that the FPL API serves with status 200, so a bad response is never stored. A job diffs live snapshots every minute and pushes goals and cards to phones."
stack: ["Node, Express", "Vanilla JS PWA", "Supabase edge function", "pg_cron", "Web Push"]
status: "live"
links:
  - label: "Live site"
    href: "https://fpl-draft-tracker.vercel.app/"
  - label: "GitHub"
    href: "https://github.com/mladenqdev/fpl-draft-tracker"
stats: ["87 commits", "4 npm dependencies", "19 cache lifetimes", "no build step"]
still: "../../assets/stills/fpl-draft-tracker.png"
stillAlt: "FPL Draft Tracker showing the fixtures and scores of a gameweek"
---

## The position

FPL Draft Tracker is a phone-first PWA for a three-manager Fantasy Premier League Draft league, and now any draft league. It shows standings, monthly winners, a season race, the draft board and a live pitch. The upstream set the rules: two FPL APIs with different player IDs, a 2 to 5 minute lag, an HTML "Game Updating" page served with HTTP 200 during the yearly reset, and a season wipe every July.

## Candidate moves

Push notifications were the clearest fork. The app runs as stateless Vercel functions, so the scheduler, the match state and the sending moved to a separate Supabase project. The poller does not reimplement scoring. It diffs the app's own live endpoint. Ownership used to mean fetching every manager's picks and matching names across both APIs. I replaced that with one element-status request.

## The move played

The server is Express with four npm dependencies. The frontend is vanilla JavaScript with no build step: one class in a 4,200-line `app.js`, rendering with template literals and routing by hash. The server proxies both APIs, computes bench points, transfer hindsight and draft steals, and caches under 19 TTL classes, from 30 seconds to 24 hours. Before each July wipe, a script snapshots the season to static JSON. The Live tab polls every 30 seconds during matches, every 2 minutes in the 45 minutes before kickoff, and not at all once games finish.

## Annotations

### Autosubs before FPL applies them

While a gameweek is live, a starter whose matches finished with zero minutes is projected out. A bench player comes in only if he already played, in bench order, goalkeeper for goalkeeper, keeping the formation legal. A replay script reverses the official subs across the captured 2025/26 season (114 manager-gameweeks, 45 with autosubs) and checks that every sub and total matches.

### A cache that refuses bad data

`cache.wrap` shares one upstream promise between concurrent misses on a key. Live points, lineups and fixtures keep a one-hour stale copy served on upstream failure. The fetch layer retries once and throws on non-JSON bodies, so the reset page is never cached. When the Draft live feed freezes mid-match, players with more minutes in the main FPL feed take those stats.

### Push from a diff, not a feed

`pg_cron` calls a Deno edge function every minute. For each subscribed team it compares 13 per-player counters with the last snapshot in Postgres and fires only on increases, so stat corrections stay silent. The first pass of a gameweek only seeds the snapshot. Stable tags dedupe resends, and expired subscriptions are deleted.

## Still on the board

The cache is per serverless instance, so cold starts begin empty and hit rates are best-effort, with TTL-only expiry. In-form and fixture windows are hardcoded client-side, and `app.js` is due for a split into ES modules.
