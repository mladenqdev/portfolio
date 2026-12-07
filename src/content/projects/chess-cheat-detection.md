---
title: "Chess Cheat Detection"
order: 1
glyph: "!!"
years: "2026"
summary: "A statistical fair-play report for any chess.com or lichess account, compared against honest players of the same rating."
annotation: "The engine runs in the visitor's browser, so there is no analysis server to pay for or to trust. Each metric is z-scored against a rating-matched baseline and the result is reported as evidence, never as a verdict."
stack: ["React 19", "TypeScript", "Stockfish 18 WASM", "Cloudflare Workers, D1", "pnpm monorepo"]
status: "live"
sealed: true
links:
  - label: "Live site"
    href: "https://chess-cheat-detection.com"
stats: ["124 commits", "20 test files", "3,722 baseline players"]
still: "../../assets/stills/chess-cheat-detection.png"
stillAlt: "Chess Cheat Detection home page with the username form and a short explanation of the method"
---

## The position

Chess Cheat Detection takes a chess.com or lichess username, downloads recent games from the public APIs and runs Stockfish over every move in the visitor's browser. There is no analysis server. The hard part is the reference: an engine-match rate means nothing until you know what honest players at that rating score with the same engine and depth. The site reports statistical evidence, never verdicts.

## Candidate moves

Early builds asked the lichess cloud-eval cache for opening positions. I took it out: the baselines were measured at depth 12 without it, so mixing sources made scores inconsistent with them and different between visitors. Tests showed that a weighted mean of z-scores lets independent anomalies dilute each other. The composite uses Stouffer's method, Σ(w·z)/√Σw², which moved an engine-like test profile from 2.9 to 5.4.

## The move played

A pnpm monorepo holds the React 19 app, a DOM-free TypeScript core with every metric, and Node calibration scripts. The browser fetches games directly, chess.com through one serial queue to avoid 429s. Up to four Stockfish 18 WASM workers evaluate each position at depth 12 with three lines, cached in IndexedDB. A filter keeps only real decisions, dropping the first 16 plies, forced moves, positions decided by over 300 centipawns, and repetitions. The rest yields engine-match rates, centipawn loss, accuracy and timing, each z-scored against honest players at the same rating and platform, then combined into one of four tiers. Under 120 eligible moves, summaries are withheld.

## Annotations

### Same account, same score, any device

A UCI engine keeps its transposition table between searches, so a fixed-depth result depended on what that worker searched before, and pool size follows the visitor's core count. The session now sends `ucinewgame` before every position, trading some speed for a machine-independent score, and the cache key was bumped to drop older results.

### Calibrated with the shipping engine

Match rates depend on engine and depth, so published numbers do not transfer. Calibration runs the same lite WASM build in Node through the same UCI session class, which took workarounds: the Emscripten glue nulls global `fetch`, so it is restored after init. The baseline covers 3,722 players, banned accounts excluded.

### Bursts judged game by game

The composite averages across games, so a few assisted games get diluted. A second signal tests each game against the honest single-game 95th percentile of accuracy, or 5th of centipawn loss. Honest counts follow Binomial(n, 0.05), and a one-sided z of 3.5 raises a callout. It stays outside the composite: merging would dilute the burst and break the calibration.

## Still on the board

The read is statistical only: no mouse, focus or device data. A few assisted moves per game look normal. A strong player on a new account scores high honestly, so ratings from 2400 up carry a reliability note. Only blitz and rapid are calibrated.
