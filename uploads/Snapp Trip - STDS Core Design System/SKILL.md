---
name: snapp-trip-design
description: Use this skill to generate well-branded interfaces and assets for Snapp Trip (the travel venture of the Snapp super-app), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Built on STDS Core — the same token graph and primitives the Snapp Trip product team uses in Figma.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map

- **README.md** — full context: brand voice, content rules, visual foundations, iconography. Read this first.
- **colors_and_type.css** — hand-curated CSS variables + typography roles. The semantic surface — start here when building HTML.
- **tokens.css** — full auto-generated token export (every primitive + every semantic, light & dark). Use when you need a specific shade or alpha that isn't in `colors_and_type.css`.
- **tokens_raw/** — original Tokens-Studio JSON sources. Don't read unless you need to regenerate `tokens.css` or change the token graph.
- **fonts/** — webfonts. Currently empty; `colors_and_type.css` falls back to Vazirmatn (Google Fonts) for Persian and Inter for Latin.
- **assets/** — logos, mascots, photography. Currently empty (see `assets/README.md` for what to add).
- **preview/** — small documentation cards (also rendered in the Design System tab). Glance at these when picking colors or typography in a hurry.
- **ui_kits/snapp_trip_app/** — full hi-fi mobile app recreation with reusable React components (`Button`, `Card`, `Chip`, `Badge`, `Icon`, `Avatar`, `TabBar` + 5 product screens).

## When designing for Snapp Trip — quick checklist

1. **Persian first**. `dir="rtl"` on the root. Use IRANSansX → Vazirmatn fallback. English (Inter) only in latin-only chrome.
2. **Lead brand color**: Trip Primary red `#f53d46`. Always paired with white text. Use the gradient `linear-gradient(180deg, #f53d46, #db242d)` for primary CTAs — the kit *never* uses a flat brand red on buttons.
3. **Border radius default is 12px** (`xl`). Cards 16px. Chips 9999 (pill) or 10 (rect). Buttons 12.
4. **Body base is 14px** not 16. Headlines use Medium (500) at large sizes, Bold (700) at small.
5. **No emoji in product UI**. Use RemixIcon (`https://cdn.jsdelivr.net/npm/remixicon@4.5.0/fonts/remixicon.css`). Filled variants for selected/active, line variants for default.
6. **No bouncy motion**. 150ms ease-out for color, 200ms for transform. Modals slide-up with `cubic-bezier(0.2, 0.8, 0.2, 1)`.
7. **Currency**: Persian numerals `۱٬۲۸۰٬۰۰۰ تومان`. Always after the number. Don't use ریال.
8. **Numbers**: Persian numerals in Persian body copy; Latin digits in form inputs, codes, and flight numbers.

## Building from primitives

The fastest way to ship a new Snapp Trip surface is to copy `ui_kits/snapp_trip_app/Primitives.jsx` and the screen files for reference. They demonstrate the canonical use of every primitive component and follow the visual foundations exactly.

```jsx
<Button variant="filled" tone="primary" size="lg" full>ادامه و پرداخت</Button>
<Card elevated>...</Card>
<Chip selected>تهران</Chip>
<Badge tone="success">تأیید فوری</Badge>
```

If a component you need isn't covered (`Switch`, `Radio`, `TextInput`, `Accordion`, `Toast`, `Modal`), check the preview cards in `preview/components-*.html` — every common pattern is sketched there with the correct colors / radii / shadows. Lift the markup.

## Bilingual policy

Every Snapp Trip surface is bilingual. The Figma source ships **two type ramps** — `En.*` (Inter) and `Fa.*` (IRANSansX). When mocking quickly, the Persian copy is the canonical version. Latin is a secondary, generated mirror.
