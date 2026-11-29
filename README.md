# Don't Lose Your Way

A space for those who almost gave up — and stayed.

**Live at [dontloseyourway.com](https://dontloseyourway.com)**

Don't Lose Your Way is CC3PO's mental-health-through-music project: songs and stories for people in the middle of it, built from real life — grief, recovery, and the long way back. This repo is its website.

> If you or someone you love is struggling right now: call or text **988** (Suicide and Crisis Lifeline), or text **TALK** to **741741** (Crisis Text Line). The site's own crisis protocol lives at dontloseyourway.com/legal/crisis-protocol.

## What's here

- **The Chapel** — the listening space at the heart of the project (`src/pages/chapel.astro`)
- **Journal** — writing from the project
- **Podcast** and **resources** pages
- **Legal, in plain sight** — crisis protocol, AI disclosure, privacy, terms (`src/pages/legal/`)

## Stack

- Astro 5 (static site) with `@astrojs/sitemap`
- Node 20

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

CI runs the build on every push and pull request to `main`.

## License

MIT © CC3PO LLC
