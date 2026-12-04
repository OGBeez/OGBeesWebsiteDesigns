# OG Bees website: design-system rules

These rules are applied to every page. Before a new section ships, check it against this list.

## Buttons (CTAs)
1. **One main CTA style:** black (`--ink` #0f1a19), white text, 8px radius, compressed font. On hover it turns violet (`--violet`). Same size everywhere: `.bt.bt-lg.bt-pri`.
2. **Hero buttons:** `.hd-btn`. On light backgrounds the primary is black, the secondary is outlined black. On dark backgrounds the primary is white, the secondary is outlined white. On purple, the primary is green (`--guppie`).
3. **Arrows are hidden at rest** and slide in on hover/focus (`.vs-ar`). Never show a static arrow.
4. **Order:** the main action is first (left in English, right in Arabic).
5. **Contrast:** never green on pink, never white on cream, never yellow on white. Text must stay readable (WCAG AA).
6. **Never stretch buttons full width** on desktop. Side-by-side buttons stay in one row.

## Typography
7. **Headings:** GT America Compressed. Heavy line + light line, uppercase. Arabic uses Alexandria.
8. **Hero headline size = Home hero:** `clamp(50px, min(6.8vw, 11.5svh), 116px)`.
9. **Section headings** use the same size as "Videos people stop scrolling for".
10. **Letter-weight hover** animation on big headings. Lines must be fixed (one block per line) so the animation never re-flows the text.
11. **The letter Q** must use the patched glyph (`"GTC Q"` first in the font stack) in any compressed text.
12. **Small eyebrow phrase** above a section heading: thin compressed style ("What we offer").
13. **No dots** after headlines. No `[ ]` brackets around real content (brackets only mark placeholders).

## Colour
14. **Brand palette only:** violet #6220D9, violet-deep #49108B, chartreuse #E9FF00, guppie #00FF73, pink #FF397E, lilac #F4DCF6, cream #F9F7F4, ink #0F1A19, jungle #004A43, orchid, sky.
15. **Gradients run top to bottom** and the next section continues the colour, with no hard seams.
16. **The header matches the page background only at the very top.** After scrolling it is plain white. The active page is a dot under the word, not a line.

## Layout and motion
17. **Gutters:** 16px on phone, `clamp(16px, 2.8vw, 40px)` on desktop. Content max 1440px. No sideways scroll.
18. **Cards:** 20px radius. Tilted cards use the Home "imp" style (white card, rotate ±3–8°).
19. **Logo strip:** always reuse Home's `.logos.mq.st-logos` markup. It moves right to left, slows on hover, and is never scaled.
20. **Ribbons:** a flat ink strip, white words, lime stars (the About ribbon).
21. **Stickers:** pop one at a time in empty space, never over text, photos or CTAs. Hidden on phone.
22. **Pop-up menus** must never be cut by their section. Allow overflow.
23. **No pinned/sticky sections** unless asked.
24. **Footer:** cream, curtain reveal, small gap above it.

## Every change
25. **Check every change** at 1440px and 390px, in English and Arabic. No JS errors, no overflow.

## Showcase cards (one component)
- Every case/showcase card on the site is rendered from `window.OGB_CASES` and `ogbCaseCard()` in `index.html` (search "SHOWCASE CARDS").
- Edit a case or the card design there only: it updates the Case Studies grid (all cases, filters included) and the creators page (first 4) together.
- Card styles live in the `.wk-*` CSS rules.
