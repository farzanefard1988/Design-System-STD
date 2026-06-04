# Fonts

This folder is where webfonts go.

## What&rsquo;s here now

Nothing. Inter and Vazirmatn are loaded over Google Fonts CDN in `colors_and_type.css`.

## What you should drop in

The Snapp source kit uses **IRANSansX** for Persian — a licensed Snapp in-house typeface. To get pixel-perfect rendering:

| File | Weight |
|---|---|
| `IRANSansX-Regular.woff2`  | 400 |
| `IRANSansX-Medium.woff2`   | 500 |
| `IRANSansX-DemiBold.woff2` | 600 |
| `IRANSansX-Bold.woff2`     | 700 |
| `IRANSansX-ExtraBold.woff2`| 800 |

The `@font-face` rules in `../colors_and_type.css` already point at these filenames — drop them in and everything just works.

## Current substitution

`Vazirmatn` (open-source, similar metrics) stands in for IRANSansX. It is loaded over Google Fonts and is a near-but-not-exact match — the x-height and stroke contrast are slightly different.

`Inter` (Latin) is the original — no substitution needed.
