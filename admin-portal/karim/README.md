# Karim · Admin portal: Creators (Insense UX + OGBees design system)

Branch `admin-portal/karim-work`. This folder is the HTML design of the **Creators management tabs**, using **Insense** as the main UI/UX reference. Once Karim approves the HTML, it goes into Figma.

- Live preview: https://claude.ai/artifact/Err81nHHyfN75C5aBvQL16
- Source: [`creators/app.html`](creators/app.html). To open locally, serve the folder (e.g. `python3 -m http.server`) and open `creators/index.html`. The logo loads with `fetch`, so it needs a server.

## Screens
| Route | Screen |
|---|---|
| `#overview` (home) | Overview, built from Gamal's draft and extended: greeting with date-range / brand filters and Export report; 4 identical KPI cards (Active creators, Concepts, Approval, Payouts), each with a trend sparkline; Creator performance with a segmented All / Top / Underperforming control, tier badge under each name, approval and delivery chips, rating, warnings and earnings; Needs your approval (its own card): admin-raised status changes ("Suspend Salma Fathy · Raised by Ops Team") with round approve/reject buttons and an auto-approve countdown; a separate Next payout run card; Creators by tier |
| `#creators` | Creators, matching Gamal's frame 25:8725: title and subtitle, Import / Add creator; segmented groups (All creators 351 · Needs review · Top performers · Inactive · Suspended); pill filters (Tier, Country, Niche, Status, All filters), search; "Sort by" (Top earners, Newest, Oldest, Highest approval, Most warnings) and the icon-only **Cards / Table** switch (tooltips say which) sit at the right of the tabs row (remembered, arrow-key accessible); a "N creators match your filters · Clear all" line shows only while a search or filter is active. Each card has 3 UGC thumbnails, a status pill, an overlapping avatar, name + verified badge + tier, location + rating · niche, a stats strip (concepts, approval, earnings), View profile / Change tier / More, and warning / suspension badges on the media. Hover a card to show its checkbox; selecting any card shows a sticky bulk bar. The table view keeps every column (warnings, suspensions, next-tier progress). |
| `#creator-<id>` | Creator side sheet, matching Gamal's Figma frame 25:9863: a floating panel 16px from the edges (radius 24, 1px `#EAECF0` stroke), a 4-image content cover, a 104px avatar overlapping the cover, name + verified, rating · tier · status, square Message and More (⋯) buttons. All actions (Edit, Change tier, Issue warning, Send password, Suspend/Reactivate) live in More. A warning/suspension callout appears when there's a record, then 4 stat tiles (Concepts, Approval, Delivery, EGP earned) and progress to the next tier. Below that: niche/language/platform chips, a collapsible Creator info card (incl. warnings and suspensions), Recent content (4 thumbnails with status badges, View all), then sticky tabs: Overview (Creator info card + Recent content), Content (grid with statuses), Projects, Payouts and Activity. "View history" on the record banner jumps to Activity. |
| `#status-requests` | Admin-raised activations and suspensions (creators can never request a suspension; a second admin approves). Pending / Approved / Rejected / All, auto-decision countdown chips, inline Approve and Reject (with reason) |
| `#tier-settings` | Tier ladder with live validation, plus an editable table of ranges and prices |
| `#bonus-deductions` | Summary cards, delivery-day timeline, rules table, payout preview |
| Dialogs | Add / Edit creator, Change tier (with reason), Suspend confirm, Delete (type DELETE), Reject reason |

## What we took from Insense
- Collapsible navigation with tooltips when collapsed.
- Large page title with a primary action on the right, and **text tabs with counts** underlined in the brand colour.
- **Attention cards** with a chevron (“Profiles awaiting review 3 ›”). They're clickable and filter the table.
- Wide search plus **pill dropdown filters**.
- Table with a grey header, avatar with platform badge, two-line names, **mini progress bars** (“7 / 11”), soft **red / amber chips** (“2 late”, “1 due today”), a dot + label status, and “⋯” actions.

## OGBees Figma design system (applied Nov 28)
- **Icons**: vuesax/linear (Iconsax) exported as SVG from the OGBees library and inlined as a sprite (`<symbol id="i-…">`, 1.5 stroke, `currentColor`). Lucide has been removed.
- **Shell**: a floating white sidebar card (radius 24) holding the logo + Admin pill, *Creators* and *Brands* groups, and the active item as a light grey pill with dark text and a teal icon. It collapses to a 76px rail, and the setting is remembered. The top row has a pill search (⌘K) and round 48px Messages, Notifications and Theme buttons, then the avatar. The sidebar footer has Settings, Help center and an account card (Gamal Admin · Super admin).
- **Buttons**: DS pills (radius 999, h40 / sm 34). Primary is teal `#004A43` with lime `#D6FF61` text (in dark mode, lime with dark text). Secondary is grey outline. `.btn.out` is the teal outline style.
- **Badges**: soft fill plus a 1px border (success `#ABEFC6`, warning `#FEDF89`, error `#FECDCA`). Tier badges have signal bars.
- **Cards** radius 20–24, inputs h44 radius 12, and the toast is DS `#00665C`, radius 24, with a lime tick.
- Font: GT America (the DS font) has no web licence, so Inter stands in.

## iPad / tablet (checked at 768×1024, 820×1180, 1024×768, 1180×820, 1024×1366, 1366×1024)
- 901–1279px: the sidebar opens as the 76px icon rail (tooltips on hover), so content gets the width. The expand button still works and the choice is remembered.
- ≤900px (portrait): the sidebar becomes a slide-in drawer from the menu button.
- Tables fit without sideways scrolling: low-priority columns hide step by step (Creators: Next tier → Deliveries/Status → Approval; Status requests: Raised date → Raised by (moved under the creator) → Status; Tier settings: Last updated; Bonus: Effect).
- Creators filter row: the search fills the remaining space, or goes full width when it wraps.

## What's OGBees
- Colours come from the Figma v2 dashboard (frame 25:9139), which uses the **OGB Admin · Theme** tokens: canvas `#F2F4F7`, surface `#FFFFFF`, text `#101828` / `#475467` / `#667085`, borders `#EAECF0` / `#D0D5DD`, brand `#004A43` (dark `#008680`), lime `#D6FF61`, and success / warning / error pairs `#ECFDF3`·`#067647`, `#FFFAEB`·`#B54708`, `#FEF3F2`·`#B42318`. Dark mode uses the same token set.
- Light **and** Dark mode, via the theme toggle in the top bar or the system setting. Works at phone width.
- All data is **sample**. Tab and card counts come from the dev admin.

## Creator badges and social links
- **Tier badge:** an achievement medal with the tier number (1, 2 or 3) inside it, no label (the tooltip and screen readers say "Tier 2"). Tier 1 is grey, Tier 2 teal, Tier 3 lime. It is used on cards, in the table and in the side sheet.
- **Platform logos:** the real Instagram and TikTok logos sit at the right edge of the name row, overlapping each other, for every platform the creator shared (one or both). The tier medal overlaps the lower-right edge of the photo on cards and in both tables. Each opens the creator's own profile in a new tab (clicking a logo does not open the side sheet). The side sheet lists the handles too. The handles in the sample data are placeholders.

## Tooltips and the creator action menu
- **Tooltips:** every icon-only control (change tier, more actions, select, tier medal, Instagram/TikTok logos, verified tick, sheet buttons, approve/reject, top-bar buttons, collapse) shows a small label on hover (after a short delay) or keyboard focus. The tier medal says e.g. "Tier 3 · 21–30 concepts". Touch devices skip them.
- **⋯ menu (card, table row and profile sheet),** grouped by what an admin does with a Creator object:
  - **Open:** View profile (not in the sheet), Content, Payouts, Activity history. These open the sheet on that tab. Content and Payouts are disabled when the creator has none.
  - **Contact:** Message on WhatsApp, Send password instructions, Copy phone number.
  - **Manage:** Edit details, Change tier (shows the current tier), Issue warning (shows the count; disabled for incomplete profiles).
  - **Status (depends on the creator's state):** Active → Suspend; Needs review → Activate + Suspend; Suspended → Reactivate (shows past suspensions); Incomplete → Activate is disabled ("Profile incomplete").
  - Keyboard: arrows, Home/End move between items, Escape closes the menu first and the sheet second.
- **Fix:** card hover no longer uses a transform (it made the fixed menu jump and close).

## Full creator profile page (`#profile-<id>`)
- **Opens from:** the "View profile" button on a card, "View profile" in the ⋯ menu, and "Open full profile" in the side sheet (button and menu). Clicking a card or table row still opens the quick-look side sheet.
- **Deep links:** `#profile-mariam`, and a tab with `#profile-mariam-videos` / `-projects` / `-payouts` / `-history`. Switching tabs updates the link without adding browser history.
- **Header:** no cover images; avatar with the tier medal, name, verified tick, Instagram/TikTok logos, rating, niche, location, status. Actions: Message, Edit, Change tier (primary) and ⋯ (Videos / Payouts / History shortcuts, contact, manage, status). A red or amber banner appears when there are warnings or suspensions.
- **Stat row:** concepts delivered, first-pass approval, average delivery, earned, warnings, suspensions.
- **Tabs:** Overview (delivery-speed chart coloured by the bonus / on-time / late windows from Bonus & deductions, recent videos, recent activity), **Videos** (every video with status filter All / Approved / In review / Revision, delivery-time chip, "Show more"), Projects, Payouts (earned, next payout, bonuses and deductions per concept), **History** (full timeline grouped by month, filter by Status / Warnings / Tier / Payouts / Content / Account).
- **Side column:** Creator info, Profile (tags, languages, social links), Next tier progress.
- All video, project, payout and history data is generated sample data; the structure maps 1:1 to the Creator object (content, projects, payouts, activity).

## Sample data
- 24 sample creators (one full page): 8 hand-written plus 16 generated, covering every state (Active, Needs review, Suspended, Incomplete, no content yet), all three tiers, warnings/suspensions and one or two platforms. Tab counts other than "All creators 1,220" are computed from these.
- Only 8 face photos exist, so the 16 added creators show coloured initials avatars. Creators without a name show "?".
- The Overview performance table shows the top 8; "Top performing" there and "Top performers" on Creators use the same rule (approval 88%+, no late deliveries, 5+ concepts).
- The Sort by dropdown keeps the same look whichever option is picked; only the filters (Tier, Country, Niche, Status) turn teal when active.

## Cards for creators with 1, 2 or 3 videos
- A creator shows as many video tiles as they have delivered (max 3 on a card, 4 on the sheet and profile covers). One video fills the whole tile row with a larger play button; two split it in half. No tiles show "No content yet".
- Initials avatars (creators without a photo) are centred in the circle; the tier medal overlaps its lower-right edge and may cover a little of the letters.

## Top bar buttons and menu placement
- **Top-right buttons** (Messages, Notifications, Theme): no fill, border or shadow at rest; a white pill with a thin border appears on hover or keyboard focus. Notifications use the library's **bell** (vuesax/linear/notification) with a red dot.
- **⋯ menu placement:** always below the sticky top bar. It opens below the button if it fits, else above, else to the **side** of the button so the whole menu (down to Suspend) is visible; only in a very short window does it scroll inside.
- **Spacing:** on mouse devices the three icons are 28px circles with exactly 8px between the icons themselves (hover circles touch but don't overlap); on touch screens they keep 40px targets so they stay easy to tap.

## Review round (Gamal's Figma comments) and latest changes
- **Removed:** the profile avatar in the top bar (the account card is in the sidebar) and the "All brands" filter on Overview. The notification icon is the library bell.
- **Trend charts** in the four KPI cards: full-width row, smooth curve, soft area fill, faint grid, a pulsing end point, and a tooltip per week ("Week of Nov 2 · 1,070 concepts") on hover. Green for growth, teal for payouts (a rise there is not good or bad).
- **Message is the main button, at the right:** in the bulk bar it reads "Message N creators" (filled teal) after Clear; on the full profile the order is Edit, Change tier, **Message**, ⋯.
- **Checkbox:** pointer cursor over the whole 32px target, teal border + halo on hover, tooltip says Select / Deselect.
- **Overview KPI cards:** back to the compact style (small trend line beside the number, 168px cards). The trend line keeps the smooth curve, area fill, end point and per-week tooltips.
- **Right-hand cards** use the same header height as Creator performance, so every card title sits at the same height, and the approval count uses the same teal count circle as the tab counts.
- **Profile ⋯ menu** is no longer clipped by the header card.
