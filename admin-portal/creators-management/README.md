# Creators Management — Redesign

Redesign of the **Creators Management** section of the OG Bees admin portal (Creators, Status Requests, Tier Settings, Bonus & Deductions), in **Light and Dark mode**, built on the OGBees design system library *[Previous Space] OGBees ll R1 and R2*.

**Figma file:** [Admin portal](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=0-1)

Open [`index.html`](index.html) to browse every screen with a Light/Dark switch.

## Screens

| Screen | Light | Dark |
|---|---|---|
| Creators | [Figma](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=12-2) · [PNG](screens/creators-light.png) | [Figma](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=18-931) · [PNG](screens/creators-dark.png) |
| Status Requests | [Figma](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=13-328) · [PNG](screens/status-requests-light.png) | [Figma](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=18-1411) · [PNG](screens/status-requests-dark.png) |
| Tier Settings | [Figma](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=16-534) · [PNG](screens/tier-settings-light.png) | [Figma](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=18-1774) · [PNG](screens/tier-settings-dark.png) |
| Bonus & Deductions | [Figma](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=17-760) · [PNG](screens/bonus-deductions-light.png) | [Figma](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=18-2033) · [PNG](screens/bonus-deductions-dark.png) |

Pages in the Figma file: **📌 Cover** (summary + references), **🎨 Foundations** (tokens + type), **🧩 Components — Creators Mgmt**, **🖥 Screens — Creators Mgmt** (top row Light, bottom row Dark).

## Components

All components live on the *🧩 Components — Creators Mgmt* page. Every fill, stroke and radius is bound to a variable, so each one switches theme automatically.

| Component | Variants / properties | Figma |
|---|---|---|
| Button | Variant: Primary · Secondary · Tertiary · Destructive × Size: md (40) · sm (32); Label, Show icon, Icon (swap) | [8:48](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=8-48) |
| Icon Button | Variant: Ghost · Outline × Size: md · sm; Icon (swap) | [8:72](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=8-72) |
| Badge / Status | Tone: Success · Warning · Error · Neutral · Brand; Label, Show dot | [8:88](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=8-88) |
| Badge / Tier | Tier: 1 · 2 · 3 (signal-bar level, Tier 3 = lime accent) | [8:107](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=8-107) |
| Checkbox | State: Unchecked · Checked · Indeterminate | [8:113](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=8-113) |
| Avatar | Type: Image · Initials × Size: 32 · 40 | [8:120](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=8-120) |
| Input | Type: Search · Number · Select × State: Default · Focus; Value | [9:81](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=9-81) |
| Sidebar / Nav Item | State: Default · Hover · Active; Label, Icon, Show count, Count | [9:114](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=9-114) |
| Tab / Segment | State: Default · Active; Label, Count | [9:123](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=9-123) |
| Table / Header Cell | Sort: None · Asc · Desc; Label, Sortable | [9:136](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=9-136) |
| Table / Pagination | Summary | [9:146](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=9-146) |
| Stat Card | Label, Value, Delta, Icon | [9:137](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=9-137) |
| Layout / Sidebar | 264px, grouped nav, account switcher | [10:27](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=10-27) |
| Layout / Topbar | Breadcrumbs, ⌘K search, theme toggle, notifications; Section, Page | [10:165](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=10-165) |
| Settings / Tier Card | Price, Min label, Max label, Creators | [10:223](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=10-223) |
| Settings / Payout Rule Card | Type: Bonus · Neutral · Deduction | [10:293](https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal?node-id=10-293) |

Icons are instances of the Material *Round* icons from the OGBees library. Text styles are `OGB/*` (Inter); effect styles are `OGB/Shadow/xs`, `OGB/Shadow/sm` and `OGB/Focus ring`.

## Tokens

- Figma collection **OGB Admin · Theme**, modes **Light / Dark**: 32 semantic colours, each aliased to a primitive in the OGBees library (Brand Primary, Gray light/dark, Success, Warning, Error, lime accent).
- Figma collection **OGB Admin · Size**: spacing (4–32) and radius (6–16, full).
- Code: [`tokens.css`](tokens.css) holds CSS custom properties (`--ogb-*`) for Light, `[data-theme="dark"]` and `prefers-color-scheme`. [`tokens.json`](tokens.json) has the same values as JSON.

Brand colours used: teal `#004A43` (light) / `#008680` (dark) for primary actions, and lime `#D6FF61` for the accent.

## References studied

| Reference | What we took |
|---|---|
| Stripe Dashboard | Dense, scannable tables; status pills with dot + label; right-aligned row actions |
| Linear | Calm grouped sidebar, count pills for queues, ⌘K global search |
| Shopify Polaris (Index table) | Tabs-with-counts as quick filters, bulk-select column, sticky header |
| Vercel / Geist | Neutral surfaces, 1px borders over heavy shadows, first-class dark mode |
| Untitled UI | Semantic token naming (bg / text / border), the same structure the OGBees library uses |
| Atlassian lozenges | Status vocabulary: Success / Warning / Error / Neutral / Brand, never colour-only |

## What changed vs. the current portal

1. **Orange → OGBees teal + lime.** Actions use the design-system brand colour instead of off-brand orange.
2. **Light and Dark from one source.** Every colour is a variable, so the dark frames are the same instances with the mode switched.
3. **Context before data.** KPI cards, tab counts and an attention banner show what needs action first.
4. **Correct status semantics.** The current portal shows "Approved" in red; status colours now match their meaning, and request *type* (Activation/Suspension) is visually separate from *status*.
5. **Readable settings.** A tier ladder bar and a delivery-day timeline replace bare number grids, with inline validation and a payout preview.
6. **Edge cases designed.** A creator with no name or photo (#348) gets an initials fallback and an "Incomplete" status; long reasons truncate.

> Sample rows #45–#47 in Status Requests are illustrative data, added to show the pending/approve flow.
