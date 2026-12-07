---
title: "Chess Helper"
order: 3
glyph: "!"
years: "2025 to 2026"
summary: "A browser extension for chess.com and lichess. It shows notation while you play and hands finished games to the two sites above."
annotation: "It finds moves on lichess by the shape of the text, not by tag names, so it survives their markup changes. The game travels in the URL fragment and never reaches a server."
stack: ["Vanilla JS", "Manifest V3", "No build step", "node:test, jsdom"]
status: "in stores"
links:
  - label: "Chrome Web Store"
    href: "https://chromewebstore.google.com/detail/chess-notation-helper/jikbapnldlagjeghbghipabcimjmmekg"
  - label: "Firefox Add-ons"
    href: "https://addons.mozilla.org/en-US/firefox/addon/chess-notation-helper/"
  - label: "GitHub"
    href: "https://github.com/mladenqdev/chess-notation-helper"
stats: ["version 1.10.2", "Chrome and Firefox", "95 tests"]
still: "../../assets/stills/chess-helper.png"
stillAlt: "Chess Helper showing the notation of the last move, O-O, on its destination square on a chess.com board"
---

## The position

Chess Helper, for Chrome and Firefox, began as a notation trainer: when a move lands on chess.com or lichess, it shows the notation on the destination square. It also links each game to the two sister sites. Its opponent scoring comes from eval, my earlier extension that ran Stockfish in an MV3 offscreen document. All of it depends on two sites whose markup changes without notice.

## Candidate moves

Up to version 1.5.1, settings lived in a background service worker, and the free review opened the lichess import page, where a second content script filled in a stored PGN and clicked submit. One change removed both. Firefox does not support MV3 service workers, and a background copy of settings goes stale when the worker restarts, so popup and content script share `chrome.storage.local`. The review became a link to Free Chess Review.

## The move played

There is no build step. The content script watches the move list with a `MutationObserver`, debounces new moves by 50 ms and paints the SAN on an overlay grid that follows board orientation. On a finished chess.com game, the popup gets a PGN with names and ratings from the page, base64url-encodes it and opens `freechessreview.com/review/pgn#pgn=<PGN>&as=w|b`. The fragment never reaches a server. Two more links lead to Chess Cheat Detection: a report on the opponent and the opponents check. The 95 tests run both scripts in jsdom pages sharing one fake `chrome.storage`.

## Annotations

### Moves by shape, not tag

Lichess renames the made-up tags of its move list now and then (kwdb became z7yx in 2026). So a move is any unknown element outside the board whose first text node matches a SAN pattern. Reading only that node keeps a draw offer or a run-in move number out. Tests cover old and new tags.

### Reading the page as built

With figurine notation, chess.com draws the piece as an icon, so `textContent` turns Nf6 into f6. The script walks child nodes and substitutes each `data-figurine`, which keeps promotions right too. For the time control it reads the player block's `rating-type` attribute, which survives translation, not the visible label, which belongs to the next game's selector.

### A chip the page cannot break

The opponent check, off by default, reads public profile facts like account age and winrate and only flags profiles worth a closer look. The site keeps re-rendering the name row, so the chip lives in a shadow root on a host reset with `all: initial` and is re-placed on every poll. Its panel hangs off `<body>`, where no ancestor can clip it.

## Still on the board

The review hand-off reads chess.com games only. Without a time-control label, the script falls back to the highest clock seen, which is the base time only if the tab was open from the start. Bullet and classical games link to the rapid report.
