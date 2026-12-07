---
title: "Moviez"
order: 6
years: "2021"
summary: "A Vue 3 and Firebase app where signed-in users build film lists from OMDb search results, with YouTube trailers and IMDb links."
annotation: "Firestore listeners live in composables that register their own cleanup, so components need no teardown code. The security rules repeat the ownership check that the interface makes."
stack: ["Vue 3", "Vue Router 4", "Firebase Auth, Firestore", "OMDb API", "YouTube Data API"]
status: "live"
links:
  - label: "Live site"
    href: "https://moviez-5be36.web.app/"
  - label: "GitHub"
    href: "https://github.com/mladenqdev/moviez"
stats: ["5 commits", "8 composables, no store", "6 routes, 4 guarded"]
still: "../../assets/stills/moviez.png"
stillAlt: "A Moviez list page with three films, each with a trailer thumbnail, details and a personal rating"
---

## The position

I built moviez in 2021 on Vue CLI 4, Vue 3 and the Firebase 8 SDK. Signed-in users create film lists, add titles found through an OMDb search, and open each film's trailer and IMDb page. It landed in one commit that August. Later commits fixed CSS (2023), removed the Firebase Storage cover upload and added a Vercel config (2026).

## Candidate moves

Firebase is the whole backend: Auth, Firestore, and Hosting with a catch-all rewrite to `index.html`. There is no server code. Composables replace Vuex: `get*` ones wrap live listeners, `use*` ones wrap writes and auth calls with `error` and `isPending` refs. Each list is one document with its movies embedded as an array, so a detail page needs one listener.

## The move played

I guard four of six routes with `requireAuth`, which sends visitors without a `currentUser` to Login. The list owner adds a film by title with a 1 to 10 rating. OMDb results are filtered to exact title matches, ignoring case. One match is added directly; several open a picker with poster and year. The chosen film is fetched from OMDb by IMDb ID for director, cast, plot, runtime and rating. A YouTube Data API search for `"{Title} {Year} trailer"` supplies the embed URL and thumbnail. The client writes the whole `movies` array back, and trailers play in a modal iframe.

## Annotations

### Mount after auth resolves

`main.js` mounts the app inside the first `onAuthStateChanged` callback, once. By then Firebase has restored any saved session, so the router's first navigation runs `requireAuth` against a settled `currentUser`. A signed-in user who refreshes a protected page stays there.

### Listeners that clean up

`getCollection` and `getDocument` copy `onSnapshot` results into refs, then call `watchEffect(onInvalidate => onInvalidate(unsub))`. The effect tracks nothing and belongs to the component, so it only invalidates on unmount, detaching the listener. `getCollection` also skips documents whose `createdAt` server timestamp is still pending.

### Ownership checked twice

A computed `ownership` compares the signed-in uid with the list's `userId`; only the owner sees the delete buttons and add-movie form. `firestore.rules` enforces the same split: any signed-in user can read or create a list, but update and delete require `request.auth.uid == resource.data.userId`.

## Still on the board

I wrote no tests. API keys for Firebase, YouTube and OMDb are committed in the source. Today I would keep them out of the repository and put the YouTube and OMDb calls behind a small proxy. Modals and forms run on `document.querySelector` and inline styles, not reactive state. The create rule trusts the client's `userId`. Vue CLI 4 and Firebase 8 are dated, and `vercel.json` sets `--openssl-legacy-provider` for the build.
