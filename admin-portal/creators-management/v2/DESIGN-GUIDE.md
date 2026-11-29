# OGBees Admin · v2 design guide

This is the reference for **continuing the v2 direction** of the OGBees admin portal. Read it before designing or coding any new admin screen, in Figma or HTML.

- **Figma (source of the direction):** [Admin portal → Gamal's Draft](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=25-8725). Frames: `A v2 · Creators — card grid` (25:8725), `B v2 · Overview — admin dashboard` (25:9139), `C v2 · Creator profile drawer` (25:9440).
- **Live HTML build:** https://claude.ai/artifact/DZuPZrF9odAWSqNmtmzGhb. Source: [`app.html`](app.html); open [`index.html`](index.html) locally.
- **Tokens:** [`../tokens.css`](../tokens.css) and [`../tokens.json`](../tokens.json), which come from the Figma collection **OGB Admin · Theme** (Light/Dark).

---

## 1. How we got here (process)

| Step | What happened | Where |
|---|---|---|
| 1. Audit | Screenshots of the live admin (`app-dev-admin.ogbees.com`): Creators table, Status Requests, Tier Settings, Bonus/Deduction, View/Edit creator, Filters panel. Problems: off-brand orange, red "Approved" badge, bare number grids, no dark/light parity, data-first tables with no context. | Chat history, `../README.md` |
| 2. Foundations | Built **OGB Admin · Theme** in Figma: 32 semantic colours aliased to the OGBees library ("[Previous Space] OGBees ll R1 and R2"), Light/Dark modes, plus spacing/radius tokens and `OGB/*` Inter text styles. | Figma 🎨 Foundations |
| 3. v1 (table direction) | 16 components and 4 screens × 2 themes, built from those tokens. Live HTML v1 added View/Edit creator. | Figma 🧩 / 🖥 pages, `../live/` |
| 4. References | Mobbin and Insense (creator discovery, performance, side panel), Stripe, Linear, Polaris, Vercel, Untitled UI. | Figma "Mobbin References — Creators Management" (27:2), "UX rationale" (25:7147) |
| 5. v2 (content-first direction) | Gamal's draft: creators shown through their **content**, a decision-first overview, and a profile **drawer** that keeps list context. v1 → v2 adds the official logo, iconsax icons and real-looking content. | Gamal's Draft page |
| 6. HTML v2 | Every v2 frame converted to working HTML on the same tokens, with dark mode, phone layout and interactions. | this folder |

**Rule of thumb:** each new screen follows the same loop: **reference → Figma frame on the tokens → HTML on the same tokens → review → sync**.

---

## 2. Principles

1. **Show the work, not just the row.** A creator is judged by their content. Lead with UGC thumbnails, then the numbers.
2. **Decisions first.** Anything waiting on an admin (tier requests, reactivations, new profiles, payouts) goes in a *Needs your attention* list with approve/reject buttons in place.
3. **Keep context.** Open details in a **drawer** over the list. Use full pages only for long forms (edit/create).
4. **Two densities.** The card grid is for vetting, the list view for bulk ops. Every collection offers both (grid/list toggle).
5. **Brand, but calm.** Teal is for primary actions and the active nav. Lime is a *highlight* only: counts on the active tab, Tier 3, the hero KPI badge, the logo pill. Never use lime for large areas of text.
6. **Status is never colour alone.** Always show a dot plus a label.
7. **One token set, both themes.** No hard-coded colours. Light and dark are both designed, not inverted.

---

## 3. Layout

| Element | Spec |
|---|---|
| Canvas | `--canvas` (#F2F4F7 / #0C111D). 12px outer padding. |
| Sidebar | Floating card, **248px** wide, radius **24**, 1px `--line` border, sticky, full height minus 24px. |
| Topbar | No background. Pill global search (440 × 44, radius 999, ⌘K hint) on the left. Circular 44px icon buttons on the right (theme, inbox, notifications with red dot), then a 44px avatar with a 2px lime ring. |
| Content | Column with 18px vertical gap. Page header = H1 + one-line description + actions aligned to the bottom right. |
| Breakpoints | ≤1200 KPI grid becomes 2 columns and the dashboard 1 column. ≤900 the sidebar becomes an off-canvas drawer opened from a ☰ button. ≤560 single column, avatar hidden, drawer tiles 2-up. |

## 4. Type (Inter)

| Role | Size/line | Weight |
|---|---|---|
| Hero KPI | 44/48 | 600, −0.6 |
| Page title (H1) | 30/38 | 600, −0.6 |
| KPI value | 28/36 | 600, −0.6 |
| Drawer name | 22/30 | 600, −0.4 |
| Section title | 18/26 | 600, −0.2 |
| Body / buttons | 14/20 | 400 / 500 / 600 |
| Meta, labels, badges | 12/16 | 400 / 500 |
| Overline (nav groups) | 11/16 | 600, +0.6, uppercase |

Figma buttons use *GT America Trial Md*, which is a trial font and can't ship. Production and HTML use **Inter Semi Bold** instead. Numbers use `tabular-nums`.

## 5. Shape and depth

- Radii: **999** (pills, chips, tabs, avatars, small buttons) · **24** (panels, cards, sidebar, drawer) · **14** (tiles, nav items, list items) · **12** (thumbnails, inner metric box, primary buttons) · **6** (tier badge).
- Shadows: `--sh-xs` `0 1px 2px rgba(16,24,40,.05)` on buttons · `--sh-soft` `0 8px 24px -6px rgba(15,51,38,.06)` on cards and panels · `--sh-drawer` `0 16px 48px rgba(0,0,0,.2)` on the drawer and popovers.
- Borders: 1px `--line` by default. Selected card: **1.5px brand**.
- Icons: **iconsax linear**, 1.5px stroke, 20px (16–18px inside chips and buttons). Inline SVG with `stroke="currentColor"`.

## 6. Colour usage (tokens)

| Token (Figma → CSS) | Light | Dark | Use |
|---|---|---|---|
| bg/brand-solid → `--brand` | #004A43 | #008680 | Primary buttons, active nav, active tab, hero KPI |
| bg/accent → `--accent` | #D6FF61 | #D6FF61 | Count on active tab, Tier 3, hero delta, logo pill, list-view toggle icon |
| text/brand → `--brand-text` | #004A43 | #00CCB8 | Links, outline buttons, verified tick |
| bg/subtle → `--subtle` | #F2F4F7 | #1F242F | Metric boxes, tiles, attention items, chips |
| bg/surface → `--surface` | #FFF | #161B26 | Cards, panels, sidebar, drawer |
| text/primary · secondary · tertiary | #101828 · #475467 · #667085 | #F5F5F6 · #CECFD2 · #94969C | Text hierarchy |
| Success / Warning / Error (bg · text · border · dot) | #ECFDF3 · #067647 · #ABEFC6 · #17B26A … | see `tokens.css` | Status, approval/delivery thresholds |

**Thresholds** used in tables: Approval ≥85% green, ≥70% amber, below that red. Avg. delivery ≤2.2 days green, ≤3.5 amber, above that red.

## 7. Components (v2)

| Component | Anatomy | States / notes |
|---|---|---|
| **Creator card** | 3 UGC thumbs (124h, r12) · status badge overlay (top-left) · 52px avatar with a 3px surface ring overlapping the thumbs · name + verified tick · tier badge · location + ★ rating · niche · metric box (Concepts / Approval / Earnings) · **View Profile** (outline brand pill) + Change tier (crown) + More | Hover: stronger border. Selected/open: 1.5px brand border. No content: "No content yet" placeholder and `?` avatar. |
| **Segment tabs** | White pill track · active = brand fill + lime count | Counts always visible. |
| **Search mode** | Subtle track: *Filters* / *AI search* | AI mode swaps the chip row for a natural-language field. |
| **Filter chips** | 40h white pills with a chevron, opening a popover menu | Applied filter: brand-subtle fill and brand text, plus a removable chip in the "applied" row. |
| **Grid/List toggle** | Pill with 2 icon buttons | Active = brand fill, lime icon. |
| **KPI card** | Label · value · delta pill + comparison · icon in a circle (top-right) | Hero variant: brand fill, 44px value, lime icon and delta. |
| **Performance table** | Subtle header (r10) · avatar + name + tier · pills for approval/delivery · ★ rating · bold earnings | Rows open the drawer. |
| **Attention item** | Subtle tile r14 · avatar · title + reason · age · ✕ (error) · ✓ (brand fill, lime tick) | Approving or rejecting removes the item and shows a toast. |
| **Payout card** | Brand-subtle tile · title + date · summary · "Review Payouts" (brand fill, lime text) | |
| **Profile drawer** | 470px, r24, full height · 4-image strip · 84px avatar · name + verified · message / more · rating, tier, status · 4 stat tiles · niche/language/platform tags · collapsible *Creator info* · *Recent content* with review status · footer: Suspend / Adjust Payout / **Change Tier** | Esc or the scrim closes it. Suspend asks for confirmation inline. Change Tier opens an inline tier picker. |

## 8. Content rules

- Money: `EGP 31.2K` on cards, `31.2K` in tables (column already says Earnings), `EGP 64,050` when exact.
- Ratings: `4.9` with an outline star, plus a niche or review count after a middle dot (`4.9 · Beauty`, `4.9 (23 reviews)`).
- Empty values: `—`, never `0%` or blank. Missing name: **Unnamed creator** with a `?` avatar. Missing location: **Location not set**.
- Times: relative for queues (`2d`, `5h`), absolute for records (`Nov 3, 2026`).
- Copy is written from the admin's side: "Needs your attention", "Review Payouts", "Change Tier".

## 9. Known gaps (decide before production)

1. **Data contract.** Rating, location, niche, platform, earnings, approval % and avg. delivery aren't in the current admin. Confirm the backend fields. The current admin's filters are Tier, Status, From/Until, Social Class, English level and Account Deletion Request.
2. **Drawer actions.** Edit, Send password instructions and Force delete live in the v1 View/Edit pages (`../live/`), so the drawer's "More" menu should link to them.
3. **Navigation.** v2 drops General Settings (Countries, Interests, Place & Moods, Role To Plays, Leave Reasons). Plan: move them under **Settings**.
4. **"Needs review" vs Status requests.** Define the difference, or merge them.
5. **Not yet in v2:** Status requests, Tier settings, Bonus & deductions, Content library, Brands. The HTML links to the v1 versions for now.

## 10. Working rules (for designers and agents)

- **Start in Figma on the tokens.** Every fill, stroke and text colour is bound to *OGB Admin · Theme*. Check dark mode by switching the frame's variable mode.
- **Reuse** the components on 🧩 *Components — Creators Mgmt*, or the v2 frames' patterns above, before creating anything new.
- **HTML mirrors Figma.** CSS variables in `app.html` have the same names and values as `tokens.css`. Don't introduce literal colours. Test at 1440, 820 and 400px, in both themes.
- **Sync** in both directions through Claude ("sync to Figma" / "sync to HTML"). Record any new token in both Figma and `tokens.css`/`tokens.json`.
- Sample data is clearly marked as sample. Never present it as live figures.

## 11. Files

```
admin-portal/creators-management/
├── README.md            v1 overview + Figma links
├── tokens.css / .json   shared tokens (Light/Dark)
├── screens/             v1 Figma exports
├── live/                v1 live HTML (table direction + View/Edit)
└── v2/
    ├── DESIGN-GUIDE.md  ← this file
    ├── app.html         v2 source (publishable artifact)
    ├── index.html       v2 standalone page (open locally)
    ├── assets/          logo-admin.svg, face-*.jpg, ugc-*.jpg (sample imagery from Figma frames 55:2 / 55:3)
    └── screens/         v2 renders (light + dark)
```
