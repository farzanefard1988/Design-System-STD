# Snapp Trip — STDS Core Design System

**STDS** is the Snapp / Snapp-Trip in-house design system (the "Snapp Trip Design System — Core"), used across the Snapp super-app ventures. It defines the foundational variables and styles (color, type, spacing, radius, elevation, gradients), plus a complete primitive-and-semantic token graph and a wide catalog of components — Button, Text-Input, Chips, Badge, Card, Modal, Tooltip, Progress-Indicator, Range, Accordion, Pagination, Breadcrumb, FAB, Toggle-Button, Switch, Radio, Checkbox, Helper-Text, Dropdown, Text-Area, Digital-Text-Field, Selective-Card-Item, Skeleton, Alert-Banner-Notification, Icon-Avatar, Text, Divider.

> "STDS Core" is the **token + primitive component** layer that all Snapp ventures (Snapp Cab, Snapp Trip, Snapp Room, Snapp Express, Snapp Food, Snapp Shop, Snapp Pay, Snapp Doctor, Snapp Market, Snapp Ticket, Snapp Club, Snapp Lenz, Snapp Safety, Snapp SOS, Snapp Charity, Snapp Covid, Snapp Group) build their venture-specific UIs on top of.

The "Trip" flavor of STDS — the variant captured here — uses **Trip Primary red `#f53d46`** as its lead brand color, with **Snapp Secondary indigo `#575eff`** as the cross-venture secondary. Both Persian (RTL, IRANSansX) and English (LTR, Inter) typography are first-class.

---

## Sources

| Source | What it is |
|---|---|
| `💠 STDS - CORE (Copy).fig` | The Figma design source — 29 pages, 84 frames, 3,191 local components covering every primitive token, every component variant (Filled / Soft / Ghost / Link × Primary / Secondary / Tertiary / Neutral / Black / Error / Warning / Success / Info × Size XS → XL × State Default / Hover / Pressed / Disabled × Round On/Off × Dark Mode), and Persian/English mirrored typography. |
| `uploads/tokens.zip` | Tokens-Studio export. Contains four token sets: `Primitive Color/Mode 1`, `Primitive Base/Mode 1`, `Semantic/Light`, `Semantic/Dark`. Unpacked into `tokens_raw/`. |

The token graph is **two layers**:

1. **Primitive** — every raw value. `color.trip_primary.500-Main = #f53d46`, `font.size.lg = 16`, `radius.xl = 12`, `Elevation.3 = …`. These are stable.
2. **Semantic** — role aliases, `{` `}`-referenced to primitives. `color.surface.primary.default = {color.trip_primary.500-Main}`. The same semantic name (`surface.primary.default`) resolves to different primitives across `Light` and `Dark` themes — that's the entire job of the semantic layer.

---

## Index

| File / folder | Purpose |
|---|---|
| `README.md` | This file — context, content rules, visual foundations, iconography |
| `SKILL.md` | Agent Skill manifest — load this skill to design *for* Snapp Trip |
| `colors_and_type.css` | Hand-curated CSS variables — base color scales + semantic light/dark + typography roles |
| `tokens.css` | Auto-generated full token export (every primitive + every semantic, light & dark) |
| `fonts/` | Webfonts: `Inter` (Latin), `Vazirmatn` (Persian — see *Substitution* note) |
| `assets/` | Logos, venture marks, brand imagery |
| `tokens_raw/` | The four original Tokens-Studio JSON files (Primitive Color, Primitive Base, Semantic/Light, Semantic/Dark) |
| `preview/` | Design-system documentation cards (rendered in the Design System tab) |
| `ui_kits/snapp_trip_app/` | High-fidelity recreation of the Snapp Trip mobile app surfaces using STDS components |

---

## Font substitution — flag

The source files reference **IRANSansX** (the Snapp in-house Persian sans). It is a **licensed font** and is **not bundled with the tokens export**. As a near-match for prototyping, this system substitutes **Vazirmatn** (open-source, similar x-height and joining, available on Google Fonts) for any Persian / RTL rendering.

→ **Please attach IRANSansX `.woff2` files** (Regular, Medium, DemiBold, Bold, ExtraBold) into `fonts/` and the `@font-face` rules in `colors_and_type.css` will pick them up automatically. The fallback chain leaves Vazirmatn in second position so nothing will break in the meantime.

Latin (`Inter`) is the original — no substitution needed.

---

## CONTENT FUNDAMENTALS

Snapp products write **bilingual** copy. The brand voice is the same in both languages; only the script flips.

### Persian (RTL, primary)

The default voice is **conversational and direct**, written in standard modern Persian (محاوره‌ای-رسمی). Sentences are short — most CTAs are 2–4 words. Labels favor the imperative ("جستجو", "ادامه", "ثبت سفر"). The brand addresses the user with **"شما"** (formal "you"); never "تو".

- **No honorifics in chrome.** Buttons say "ادامه", not "لطفاً ادامه دهید".
- **Numbers are Persian numerals (۰۱۲۳۴۵۶۷۸۹) in body copy**, but Latin digits inside form fields and where data is mixed (e.g. ticket codes, OTPs, prices in some surfaces — both forms coexist).
- **Currency** — تومان is the unit (not ریال). Always after the number, with a non-breaking space: `۱٬۲۰۰٬۰۰۰ تومان`.
- **Sample button labels** (verbatim from the kit): `لیبل`, `ادامه`, `ثبت سفر`, `جستجو`, `پرداخت`, `بازگشت`, `لغو`, `تأیید`, `دانلود اپلیکیشن`.

### English (LTR)

The English voice is **utilitarian and lowercase-friendly** in chrome, but **Title Case** for primary CTAs and headers. No exclamation marks in product UI. Pronoun is **"you"** (never "we", except in legal / about / marketing).

- Examples from the kit: `Label`, `Continue`, `Search`, `Pay`, `Cancel`, `Confirm`, `Download the app`, `Book trip`.
- Toast / error copy is plain and factual: `Network error. Try again.` — no apology, no emoji.
- Tone: **clear, calm, no clever**. Avoids exclamations, marketing words ("amazing", "awesome"), and second-person plural.

### Emoji

**Emoji are not part of the product UI.** The source file uses emoji only as **component-tag prefixes inside Figma** (🧩, ✅, 🟢) — those are tooling labels, not user-facing strings. Use real iconography in product surfaces.

### Casing

- Persian has no case. Headlines use **regular weight at large sizes, DemiBold/Bold at small sizes** to compensate for x-height differences.
- English UI: **Title Case** on buttons/section headers, **Sentence case** for body/helper-text. ALL-CAPS is reserved for tiny labels (eyebrows, table headers) and uses `letter-spacing: 0.04em`.

### Voice — vibe summary

> Clear. Functional. Bilingual-native. Never chatty. Never apologetic. Numbers and prices are first-class citizens — the design treats them like type, not like data.

---

## VISUAL FOUNDATIONS

### Color philosophy

The palette is **brand-strong but neutral-grounded**. The page is white. Surfaces are white. Borders are thin and grey. Color is reserved for **action, state, and venture identity** — a primary CTA is the loudest thing on the screen, and that's intentional.

- **Trip Primary red `#f53d46`** is the lead brand color. It is a true crimson — slightly orange, never pink. Always paired with white text. Used for primary CTAs, selected states, error attention.
- **Snapp Secondary indigo `#575eff`** is the cross-venture accent. Used for secondary CTAs, links (`color.content.link → #22358c`), informational chrome.
- **Trip Secondary deep navy `#17245f`** is the "tertiary" / dark accent — used for prestige surfaces and deep-mode chrome.
- **Greys** are a custom warm-cool blend (`#f8fafc → #0d121c`, 11 stops). The 100/200/300 stops do nearly all the work — dividers, subtle surfaces, disabled states.
- **Status colors** (red/orange/green/blue/yellow/cyan/fuchsia) each ship a full 50→950 scale + alpha-10/16/24 variants for soft tints.
- **Venture brand colors** are isolated swatches (one shade each) — `snapp_cab #22a958`, `snapp_express #ff7300`, `snapp_food #ff00a6`, `snapp_pay #008efa`, etc. — used only in venture-switcher chrome, never as semantic surface roles.

Two themes ship: **Light** (default) and **Dark**. Every semantic role has both. Token names never encode the theme.

### Typography

- **Latin** — Inter. Five weights in use (Regular 400, Medium 500, SemiBold 600, Bold 700, ExtraBold 800).
- **Persian** — IRANSansX. Five weights in use (Regular, Medium, DemiBold 600, Bold, ExtraBold). Substituted with Vazirmatn for prototyping (see note above).
- **Scale** — 10 sizes from 10 → 48 (`2xs / xs / sm / base 14 / lg 16 / 2xl 18 / 3xl 20 / 4xl 22 / 5xl 24 / 6xl 28 / 7xl 32 / 8xl 36 / 9xl 40 / 10xl 48`). **Line-height tracks paragraphSpacing** — 1:1 — so vertical rhythm is deterministic.
- **Type roles** are organized as a 5-tier hierarchy, *each with `_bold` variant where applicable*:
  - `Display` (48 / 40 / 36) — marketing only
  - `Headline` (32 / 28 / 24) — page heroes
  - `Title` (22 / 20 / 18 / 16 / 14) — section headers
  - `Body` (18 / 16 / 14 / 12)
  - `Label` (16 / 14 / 12 / 11 / 10) — chrome, buttons, chips
- The base UI font-size is **14px (`font.size.base`)**, not 16px. This is unusual and is deliberate — supports denser Persian UIs.

### Spacing

A **4-pt grid**: 0, 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 72, 80, 96 … 320. Half-stops exist (`0.5 = 2`, `1.5 = 6`, `2.5 = 10`, `3.5 = 14`) for fine adjustments inside tight components. Most component padding is 8 / 12 / 16.

### Radii

10 radii: `none 0`, `xs 2`, `sm 4`, `md 6`, `lg 8`, `xl 12`, `2xl 16`, `3xl 24`, `4xl 32`, `full 9999`. **`xl (12)` is the default for components** — buttons, cards, inputs. Chips use `2xl (24)` or `sm (10)`-rounded depending on shape variant. Avatars and badge dots use `full`.

### Elevation (shadows)

A 5-level scale, each shadow is a **two-layer** drop (key + ambient), keyed to `grey-a10` (10% alpha) for the soft layer and `grey-a16` (16% alpha) for the sharper layer.

```
Elevation 1 → 0 1 3 1 rgba(54,65,82,.10), 0 1 2 0 rgba(54,65,82,.16)
Elevation 2 → 0 2 6 2 rgba(54,65,82,.10), 0 1 2 0 rgba(54,65,82,.16)
Elevation 3 → 0 4 8 3 rgba(54,65,82,.10), 0 1 3 0 rgba(54,65,82,.16)
Elevation 4 → 0 6 10 4 rgba(54,65,82,.10), 0 2 3 0 rgba(54,65,82,.16)
Elevation 5 → 0 8 12 6 rgba(54,65,82,.10), 0 4 4 0 rgba(54,65,82,.16)
```

Inner shadows are **not used** anywhere in the kit. Selected states use a **background fill** (`grey-200`-ish) rather than an inset shadow.

### Gradients

Every primary surface role ships a **subtle 180° two-stop gradient** — `stop-1 → stop-2` = `500 → 600` for the default state, `600 → 700` for hover, `700 → 800` for pressed. This is what makes a Filled primary button "pop" instead of feeling flat. Invert (light-tint) gradients are also provided for soft surfaces. There is a separate set of **utility gradients** that combine two adjacent hues (e.g. `dark_violet_indigo`, `light_teal_cyan`) for marketing illustrations.

### Borders

Strokes: `0, 1, 2, 4, 6, 8` px. **1px is the default.** Border color defaults to `grey-400` (default), `grey-300` (disabled), `grey-100` (base / hairline). Status borders use the matching 700 stop.

### Hover / pressed / focused / loading / disabled

A **5-state model** on every interactive surface. Each surface color role ships all five:

- `default` — base
- `hovered` — one step darker (e.g. `500 → 600`)
- `pressed` — two steps darker
- `focused` — back to default tone, with a `2–3px outline-ring` in the same family
- `loading` — same color as `pressed`, with a spinner overlay
- `disabled` — replaced with `grey-200` (surface) + `grey-400` (text/icon)

No bouncy scale-down on press. Persians read RTL — the eye is more sensitive to color shift than to motion.

### Motion

The kit has **no codified motion tokens**. The practical defaults observed in the venture apps:
- **Transitions**: `150ms ease-out` for color/background, `200ms ease-out` for transform.
- **Fades**: 200ms.
- **No bounces.** Modals slide-up `cubic-bezier(0.2, 0.8, 0.2, 1)`.
- **Loading**: skeleton shimmer is a slow, horizontal-sweep gradient — not a pulse.

### Imagery

The kit contains **30+ full-bleed photo plates** (~800–950 KB PNGs) — moody travel photography (Iranian destinations, hotels, transport). Warm, golden-hour, slightly desaturated; not high-contrast or grainy. Imagery is **always inside a `radius: xl` (12px) container** with a subtle `Elevation 1` shadow.

### Layout rules

- **Mobile is the design canvas.** Most components are sized for a 360–428px viewport.
- **Tab-bar / bottom-nav fixed at bottom**, height ~72px, `radius: 0`, `Elevation 4`.
- **Sticky top bar** height 56px, background-default, bottom hairline 1px `grey-100`.
- **Cards** never carry both shadow AND border — pick one. Default card is `radius: xl`, `border: 1px grey-100`, no shadow. Elevated card is `Elevation 1`, no border.

### Transparency / blur

Blur is **not used** as a default chrome treatment. The two places it shows up:
1. **Modal scrim** — `rgba(9,12,21,0.4)` over the page, no blur. (Some products override to add a 6–8px backdrop blur — not codified.)
2. **Selected-card overlays** in venture pickers — translucent venture-color tint at 10–20% alpha.

Alpha tokens exist for **every primary** (`a10`, `a16`, `a24`) and are used heavily for soft button backgrounds, chip selected states, and tinted dividers.

---

## ICONOGRAPHY

The Figma kit relies on a large **in-house icon set** (`fill/anchor`, the `Loading / tripledotcarbongrey24px`, hundreds of `add`, `chevronleft`, `chevronright`, `info`, `arrow-right-s-line`, `file-copy-line`, `arrow-dropdown`, `check`, `timelapse` instances). The naming pattern (`*-line`, `*-s-line`, `file-copy-line`, `arrow-right-s-line`, `check-fill`) is the **RemixIcon** convention — the Snapp design team appears to use **RemixIcon v3** as the underlying source.

→ **Substitution**: `RemixIcon` is on jsDelivr CDN as a webfont. This system pulls it in over CDN for any prototype work:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css">
```

Sizes: **24×24px** is the default. Compact components use 20. Tiny chrome (badge dot indicator) uses 16. Stroke icons are 1.5px stroke equivalent; fill icons are solid. Both styles coexist — fill is used for **active / selected** states, line for **default**.

**Unicode / emoji** are **not** used as icons. Persian numerals (۰–۹) and currency text ("تومان") are typed as text, never as icons.

The **venture mascot** `biker` (a tiny illustrated motorbike-rider, 2,160 instances) is a brand-specific bitmap — kept under `assets/biker.png` for reference. It is *only* used inside the SOS / safety surfaces — not as a generic icon.

---

## How to use

```html
<!-- 1. Tokens + base type -->
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="colors_and_type.css">

<!-- 2. Icons -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css">

<!-- 3. Use semantic tokens -->
<button style="
  background: var(--gradient-surface-primary-default);
  color: var(--content-base);
  border: 0;
  border-radius: var(--radius-xl);
  padding: 12px 16px;
  font: var(--title-small);
  box-shadow: var(--elevation-1);
">ادامه</button>
```

For Persian / RTL, set `dir="rtl"` on the root or container; the `colors_and_type.css` `body[dir="rtl"]` selectors swap the font-family to `Vazirmatn` (or `IRANSansX` once you drop the real fonts in).
