# Assets

This folder is where logos, brand imagery, and other binary assets live.

## What&rsquo;s here

Currently empty — the Snapp Trip brand requires licensed assets (IRANSansX font, the venture logos, the in-house RemixIcon variant, hero photography) which are not included in the design-tokens export.

## What you should drop in

| File | Why |
|---|---|
| `snapp-trip-logo.svg` | Primary wordmark. Used in app launch / marketing. |
| `snapp-trip-mark.svg` | Square brand mark for app icon / favicons. |
| `venture-*.svg` (×17) | One logo per venture (cab, room, express, food, shop, ticket, market, pay, doctor, club, lenz, group, covid, safety, sos, charity, trip). |
| `biker.png` | The illustrated motorbike-rider mascot — used in SOS / safety surfaces only. ~3 KB in the source kit (84 instances). |
| `hero-photos/*.webp` | Travel photography (Tehran, Mashhad, Kish, Isfahan, Shiraz, Istanbul, etc). The Figma source bundles 30+ of these — they are ~800-950 KB PNGs and would inflate this folder significantly, so we kept references only. |

## Icon system

This kit uses **RemixIcon v4.5.0** from jsDelivr CDN, which mirrors the line-/fill- naming convention used in the Snapp source kit. No icon files need to live here.

```html
<link rel="stylesheet"
      href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css">
```

If you ship to production and need offline icons, run `npm i remixicon` and self-host the woff2/css.
