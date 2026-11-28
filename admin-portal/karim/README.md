# Karim · Admin portal: Creators (Insense direction)

Branch `admin-portal/karim-work`. This folder is the HTML design of the **Creators management tabs**, using **Insense** as the main UI/UX reference. Once Karim approves the HTML, it goes into Figma.

- Live preview: https://claude.ai/artifact/Err81nHHyfN75C5aBvQL16
- Source: [`creators/app.html`](creators/app.html). To open locally, serve the folder (e.g. `python3 -m http.server`) and open `creators/index.html`. The logo loads with `fetch`, so it needs a server.

## Screens
| Route | Screen |
|---|---|
| `#overview` (home) | Overview: greeting with date-range / brand filters and Export, 4 KPI cards (hero: active creators), creator performance table with All / Top / Underperforming tabs, Needs your attention queue with inline approve/reject, Next payout run, Creators by tier |
| `#creators` | Creators list: checkboxes + bulk bar (message, change tier, warn, suspend), warnings and suspensions columns, Active / Needs review / Suspended / All tabs, 3 attention cards, search + pill filters, table with next-tier progress, delivery chips, status dots and a row menu |
| `#creator-<id>` | Creator profile side panel: stats, next-tier progress, tabs for Overview / Content / Projects / Payouts / Activity, and Message / Edit / Change tier / Suspend |
| `#status-requests` | Pending / Approved / Rejected / All, auto-decision countdown chips, inline Approve and Reject (with reason) |
| `#tier-settings` | Tier ladder with live validation, plus an editable table of ranges and prices |
| `#bonus-deductions` | Summary cards, delivery-day timeline, rules table, payout preview |
| Dialogs | Add / Edit creator, Change tier (with reason), Suspend confirm, Delete (type DELETE), Reject reason |

## What we took from Insense
- White top bar (logo, balance, Help, avatar) and a 64px **icon rail**. The rail expands with the chevron and shows a tooltip on each icon.
- Large page title with a primary action on the right, and **text tabs with counts** underlined in the brand colour.
- **Attention cards** with a chevron (“Profiles awaiting review 3 ›”). They're clickable and filter the table.
- Wide search plus **pill dropdown filters**.
- Table with a grey header, avatar with platform badge, two-line names, **mini progress bars** (“7 / 11”), soft **red / amber chips** (“2 late”, “1 due today”), a dot + label status, and “⋯” actions.
- Icons: Lucide outline (1.75 stroke), the same rounded outline style as Insense.

## What's OGBees
- Colours come from the Figma v2 dashboard (frame 25:9139), which uses the **OGB Admin · Theme** tokens: canvas `#F2F4F7`, surface `#FFFFFF`, text `#101828` / `#475467` / `#667085`, borders `#EAECF0` / `#D0D5DD`, brand `#004A43` (dark `#008680`), lime `#D6FF61`, and success / warning / error pairs `#ECFDF3`·`#067647`, `#FFFAEB`·`#B54708`, `#FEF3F2`·`#B42318`. Dark mode uses the same token set.
- Light **and** Dark mode, via the theme toggle in the top bar or the system setting. Works at phone width.
- All data is **sample**. Tab and card counts come from the dev admin.
