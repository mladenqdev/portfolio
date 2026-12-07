---
title: "Free Chess Review"
order: 2
glyph: "!"
years: "2026"
summary: "Full game review in the browser: accuracy, move badges, an analysis board, a blunder trainer and GIF export."
annotation: "Three search passes. The third compares a sacrifice with the best safe move, so a move is only called brilliant when playing safe was worse."
stack: ["React 19", "Vite", "TypeScript", "zustand", "chessground", "Stockfish WASM"]
status: "live"
sealed: true
links:
  - label: "Live site"
    href: "https://freechessreview.com"
stats: ["40 commits", "81 unit test files", "4 Playwright specs"]
still: "../../assets/stills/free-chess-review.png"
stillAlt: "Free Chess Review share image: unlimited game review in your browser"
---

## The position

Free Chess Review reviews a chess.com or lichess game, or any pasted PGN: accuracy, a badge on every move, engine lines and an evaluation graph. No account, no limit. Stockfish runs in the visitor's browser, so there is no analysis server and the game never leaves the machine. The constraint behind the engine work: the same game must get the same review on any device.

## Candidate moves

Each position can get a time budget or a fixed depth. A time budget keeps review time predictable but makes the result depend on the machine, so reviews use fixed depths (Fast 12, Standard 14, Deeper 18). Bulk scans keep time budgets. Unlike the sister site's round-robin pool, positions wait in one line and the first free worker takes the next, so no worker idles while another grinds through hard positions.

## The move played

It is one Vite, React 19 and strict TypeScript app on chessground and chessops. Domain code never imports from the UI; Zustand stores wire it to React. A review evaluates each unique position once with two engine lines, then badges each move by win percent lost: under 0.5 best, then excellent, good, inaccuracy and mistake below 2, 5, 10 and 20, beyond that a blunder, with mate-aware bands on top. Evaluations are cached in IndexedDB by EPD, depth and move restriction, so re-reviews cost nothing. Content pages are prerendered, and Playwright checks that each one hydrates without a mismatch.

## Annotations

### A deeper second look

A shallow search misjudges exactly the moves that matter. After the first pass, the positions around every mistake, miss, blunder, great and brilliant move are searched four plies deeper and judged again. The set comes from the finished first pass, not timing, and each search starts with a fresh hash, so reruns match.

### Brilliant must beat playing it safe

A Brilliant candidate is the engine's move and a real sacrifice by static exchange evaluation, with x-rays, trapped pieces and declined offers counted. It must beat the best move that gives nothing away by at least one point of win percent. When the engine's second line sacrifices too, a third pass searches only quiet moves through UCI `searchmoves`.

### GIFs drawn in the browser

Export as GIF draws the mainline on a canvas and encodes it with gifenc. Frames share one palette, and each frame after the first makes unchanged pixels transparent, so a 17-move game is about 110 KB. Clock data weights each frame's delay by the move's think time, capped at four times the pace.

## Still on the board

Badge thresholds are starting points, still to be checked against chess.com reviews of the same games. Reopening a game reruns the review, served from the cache. A 429 backoff in the chess.com serial queue blocks other lookups, and no abort signal reaches platform fetches.
