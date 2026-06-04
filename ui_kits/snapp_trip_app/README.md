# Snapp Trip — Mobile App UI Kit

A click-through hi-fi recreation of the Snapp Trip mobile app, built on STDS Core tokens and components. Persian (RTL) by default. Renders 5 screens side-by-side inside iPhone 16 device frames.

## Screens

| # | Screen | Components used |
|---|---|---|
| 01 | **Home** — venture grid, search hero, popular destinations, Snapp Plus promo | TabBar · Card · Button · Badge · VentureTile · Icon · Avatar |
| 02 | **Flight search results** — filter chips, sortable list of flights | Card · Chip · Badge · Button |
| 03 | **Flight detail** — itinerary, seat picker, baggage options, sticky CTA | Card · Button · Badge · Icon · Radio |
| 04 | **Booking confirmed** — success state, full ticket card, share & PDF | Card · Button · Badge |
| 05 | **My trips** — upcoming/past tabs, hero-image trip cards | Card · Badge · Icon · TabBar |

## Files

```
ui_kits/snapp_trip_app/
├── index.html              ← the full kit, all 5 screens
├── tokens.js               ← window.STDS — color / radius / spacing / shadow / grad
├── ios-frame.jsx           ← iOS 26 device shell (starter)
├── Primitives.jsx          ← Button, Icon, Chip, Card, Badge, Avatar
├── TabBar.jsx              ← bottom nav (5 tabs, fa labels)
├── HomeScreen.jsx          ← screen 01
├── SearchResultsScreen.jsx ← screen 02
├── FlightDetailScreen.jsx  ← screen 03
├── ConfirmationScreen.jsx  ← screen 04
└── TripsScreen.jsx         ← screen 05
```

## Conventions

- **RTL**: HTML is `dir="rtl"`. Hard-LTR sections (time displays, flight codes, fare strings) override with inline `dir="ltr"` on the affected element only.
- **Type**: every body element uses `font: <weight> <size>/<line-height> <family>` shorthand. Family comes from `STDS.font.fa` or `STDS.font.en`.
- **Icons**: RemixIcon from CDN. Pass `name` without the `ri-` prefix (e.g. `<Icon name="flight-takeoff-line" />`).
- **Currency**: Persian numerals + " تومان" suffix (e.g. `۱٬۲۸۰٬۰۰۰ تومان`).
- **Component dimensions**: iPhone 16 frame is 360×760 in this kit (scaled-down from the 402×874 default to fit 5 phones in the viewport).

## Caveats

- Photo placeholders in destinations & trips are CSS gradients — drop real travel photography into `assets/` and replace those gradients.
- The hotel / train / bus / tour search flows are stubbed (the venture grid links into them but only Flight is implemented).
- No real navigation router — `onSelect` / `onBook` callbacks are wired but the index uses 5-up display rather than a stacked single-phone flow.
