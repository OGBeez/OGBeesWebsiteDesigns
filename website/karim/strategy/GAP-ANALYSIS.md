# Gap analysis: OG Bees site vs competitors and best practice

Date: 4 Dec 2026. Inputs: `SITEMAP.md` (what the site contains today, read from `website/karim/index.html` at commit `62da1b2`) and `COMPETITORS.md` (what the competitors show, with sources). Read those two first; this file does not repeat their evidence, it refers to it.

**How to read the ratings**
- **Impact**: H = affects leads, trust or launch-readiness directly; M = improves conversion or reach; L = polish.
- **Effort**: S = design and copy change inside the current file; M = needs content from other people (clients, legal, finance) or light development; L = needs a structural or technical change.
- **Who**: B = brand visitors, C = creators, Both.
- "Needs decision" means someone other than the designer has to answer a question first.

Where a point comes from the site, I say what I found in the file. Where it depends on a competitor, I point to `COMPETITORS.md`. Where it is best practice and not something I could verify in the file, I say so.

---

## 1. Summary: the ten biggest gaps

| # | Gap | Who | Impact | Effort |
|---|---|---|---|---|
| 1 | **Proof is placeholder.** Testimonials, client names, case studies and the logo strip are samples. Competitors lead with named clients and defined metrics. | B | H | M |
| 2 | **Nothing captures a lead.** Free Audit and Booking are demos with no backend, no calendar, no CRM; WhatsApp has no number. | B | H | M |
| 3 | **No indexable pages.** One URL with hash routes, no meta description, no Open Graph, no structured data. Search engines see one page. | Both | H | L |
| 4 | **Legal pages missing.** Privacy and Terms (linked in the footer) show a "next build" placeholder. App stores and ad platforms expect them; the Ethics page promises data handling. | Both | H | M |
| 5 | **Creator app links are placeholders** and the creator page has no creator-side proof (earnings, payout methods, creator voices). | C | H | S–M |
| 6 | **No analytics, consent or conversion tracking.** Nobody can tell which page produces a booking. | Both | H | S–M |
| 7 | **Performance and maintainability of a 6 MB single file** (base64 fonts and images, duplicate DOM, 9,688 lines). | Both | H | L |
| 8 | **Pricing is on Home only and is not explained.** No "what's included / not included", no usage period, no VAT note, no dedicated page. | B | M | S |
| 9 | **MENA claim with Egypt-only proof.** No KSA/UAE page, no mention of regional rules, no Gulf dialect. | B | M | M |
| 10 | **No content hub** (blog, guides, glossary, UGC rate guides). Insense, Billo and BDB nav to blogs/insights hubs, and Collabstr has programmatic landing pages. | B | M | L |

The rest of this document explains each of these and lists the smaller gaps.

---

## 2. Gaps for brands

### 2.1 Missing pages and features

| Gap | What I found | What competitors do | Impact | Effort |
|---|---|---|---|---|
| **Dedicated Pricing page** | Packages and add-on prices (EGP 25,000 to 420,000) sit inside the Home "Pick your campaign" section and are repeated in Work. There is no URL for pricing, and nothing says what is excluded (product shipping, paid media spend, usage length, VAT). | Insense publishes plan tables ([pricing](https://insense.pro/en/pricing/)); Billo explains what its price covers ([guide](https://billo.app/blog/how-billo-pricing-works/)). Agencies mostly hide price, so OG Bees can win on clarity. | M | S |
| **Services pages** (UGC, Micro-influencers, Activation, Add-ons) | These are tabs on Home and Work, not pages. Each has its own buyer questions. | Get Hyped's nav lists its services as separate items; Insense has use-case pages in its nav. | M | M |
| **Agency / partner path** | "An agency" tile on Work and Audit sends people to Book with no agency-specific message. | Insense has an Agency plan; I did not check agency flows on the other sites. | M | S |
| **FAQ coverage** | 5 brand FAQs. Several answers are placeholders ("within `[X]` days", "usage terms to be confirmed by legal"). | Mature sites answer pricing, rights, shipping, approvals and refunds in detail. | M | S |
| **Guarantee terms** | The "100% money-back guarantee" and "unlimited revision rounds" appear with no terms. | Insense states its refund trigger (fewer than 5 matching applicants). | H | S (needs decision) |
| **Process / timeline page or section with real timings** | "Ready in 10 days" and "5 steps" are shown, but `[X] days` remains in the FAQ. | Insense: "applications within 48 hours, content within 14 days". | M | S (needs decision) |
| **404 and error states** | Unknown routes go to the "In the next build" page. | Standard best practice. | L | S |
| **Case study depth** | Template is strong (challenge, steps, results tabs, top videos, learnings, recipe) but all data is sample, and 13 brand names share 8 pages. | Viral Nation and Influencer.com attach campaign counts to named clients; Get Hyped's undefined "return" is what to avoid. | H | M |

### 2.2 Content and proof

| Gap | Detail | Impact | Effort |
|---|---|---|---|
| **Placeholder testimonials** (`[Name] [Title], [Company]`) | Six cards, two with video play buttons, none real. | H | M (needs clients) |
| **Logo strip shows sample names** | 13 names, some real, widely known brands. The Work page says "Sample data... until each brand approves publishing". Showing a real logo without approval is a risk; showing sample names publicly is a credibility risk. | H | M |
| **Headline stats have no source** | 100+ brands, 1,000+ creators, 33M+ organic views, 2× QC, 3 years. Competitors define their metrics (Billo compares with a control). | M | S (needs decision) |
| **No third-party validation** | No platform partner badge, award, press or review-site presence on the page. | M | M |
| **No video proof above the fold** | Only one `<video>` tag in the file; most video slots are stickers/mocks. | M | M |
| **No named team beyond three founders** | About lists founders only. Competitors show account leads or "who you'll work with". | L | S |

### 2.3 Conversion

| Gap | Detail | Impact | Effort |
|---|---|---|---|
| **Booking and audit do not submit** | `#book` generates slots in the browser and sends nothing; the audit wizard stores answers locally. No confirmation email, calendar invite or CRM record. | H | M |
| **No WhatsApp number** | `https://wa.me/` is empty. In Egypt and the Gulf, WhatsApp is often the first contact channel; the button exists in four places. | H | S |
| **Free Audit promise vs experience** | Hero tile says "Free · 3 min"; page says 8 questions; Home says "In 3 minutes you get a free audit... reply in 24h". The wizard collects answers for a call; it does not deliver an audit. Make the promise match what happens. | M | S |
| **Two CTAs, one destination** | "Start a campaign" (header) and "Free Audit" (nav) both go to `#audit`. | L | S |
| **No pricing-led CTA** | Package buttons say "Choose Starter" and go to Book. There is no "get a quote for this package" form that carries the package choice. | M | S |
| **No lead magnet beyond the audit** | Competitors offer rate guides, vetting guides, benchmark reports (Get Hyped's footer links a rate sheet and vetting guide). | M | M |
| **Newsletter is a `mailto:`** | Opens the visitor's email app. Most people will drop out. | L | S |
| **Mega-menu sub-links do not deep-link** | "Results by goal", "Creator FAQ", "The team" all go to the top of the parent page. | M | S |

### 2.4 Trust and ethics

| Gap | Detail | Impact | Effort |
|---|---|---|---|
| **Ethics page is a draft** | Page says it is "reviewed by legal before launch" and Arabic must match English. Reporting address is `[ethics@ogbees.com]`. | H | S (needs decision) |
| **No regional compliance content** | One market article ([Kolsquare](https://www.kolsquare.com/en/blog/influencer-marketing-in-the-middle-east-in-2026-high-stakes-high-spend-and-the-arabic-first-imperative)) summarises licensing and disclosure rules for creators in Egypt, KSA and the UAE. None of the competitors I checked address them on their site. If confirmed by counsel, this is a differentiator. | M | M |
| **No security or data section** | The Ethics page promises minimal data use but there is no description of how brand assets and creator ID/payment data are handled. #paid and Influencer.com have trust centres and creator-payment FAQs. | M | M |
| **Company identity** | Footer says "OGBees for Electronic Marketing", header says "OG Bees". Address, phone and registration details are placeholders. | M | S |

### 2.5 Brand-side summary view

What OG Bees already does better than most: published EGP prices, a clear "brief to live in 5 steps", a plain-language ethics page, bilingual UX, and a combined brand/creator story.

---

## 3. Gaps for creators

| Gap | Detail | Impact | Effort |
|---|---|---|---|
| **App links are placeholders** | Store buttons point to `https://apps.apple.com/` and `https://play.google.com/` (roots) or `href="#"`; the page says "[OG Bees app link] goes in at launch". No QR code for desktop visitors. | H | S (needs launch URL) |
| **No creator-side proof** | The page explains the app well (phone mock, 4 steps, 6 benefits) but shows no creator testimonials, no sample payout, no "earnings range", no payout methods (marked `[Payment methods to be confirmed by finance.]`). Takefluence lists promo-code, flat-fee and pay-per-click earnings and "fast payouts"; Stllr lists an in-app wallet. | H | M |
| **Review time unknown** | "`[X] hours`" and "`[X] days`" appear in the app walkthrough. | M | S (needs decision) |
| **No creator eligibility page** | FAQ says followers do not matter much. There is no list of requirements (age, country, ID, phone, tax/licence). Regional licensing (see section 2.4) may matter to creators, and an Egyptian-licence note would need legal review. | M | M |
| **No creator resources** | Competitors link vetting guides, rate sheets and education (Insense runs an education programme for creators). OG Bees has a quiz, which is a good hook, but no "how to get your first campaign" guide. | M | M |
| **Quiz is an end in itself** | Result offers Get the app, Share, Save, Retake. No email or WhatsApp capture, no deep link to the app with the Bee type as a parameter. Copy is "[Draft content]". | M | S–M |
| **Community link incomplete** | Footer "Community" points to `https://www.facebook.com/groups/` (no group). | L | S |
| **Creator-facing legal** | No creator terms or payment terms page. Influencer.com publishes separate creator terms for UK/MENA and a Creator Payments FAQ. | M | M |

---

## 4. SEO and technical

| Gap | What I found | Impact | Effort |
|---|---|---|---|
| **Hash routing = one indexable URL** | All pages are `#home`, `#work`, etc. Search engines treat the fragment as part of the same page, so Case Studies, Creators, Ethics and every case have no URL of their own to rank, share or link to. (This is well-known search-engine behaviour, not something I tested here.) | H | L |
| **Head tags** | Title is "OG Bees Website". No meta description, canonical, Open Graph / Twitter tags, favicon link, `theme-color`, or `hreflang`. Social shares will show a blank card. | H | S (the tags) / L (per-page) |
| **Structured data** | No JSON-LD. Candidates: `Organization`, `FAQPage` (brand and creator FAQs), `BreadcrumbList`, `Article` for case studies, `MobileApplication` for the app. | M | M |
| **Language SEO** | Arabic is toggled client-side with a hash prefix (`#ar-creators`). Without separate URLs, `hreflang` and Arabic search results are not possible. Collabstr has landing pages aimed at ["UGC creators in Cairo"](https://collabstr.com/top-influencers/user-generated-content/in/egypt/cairo). | H | L |
| **Content is rendered by JavaScript** | Visible text for Arabic and case studies is injected by script from dictionaries. Crawlers that do not run script see English or nothing. | M | L |
| **Performance** | File is about 6 MB with base64 fonts (17 `@font-face` blocks) and images embedded. On slow mobile networks this is likely to hurt first paint (not measured; test before relying on it). Images do use `loading="lazy"` (30 uses); one `<video>`. The fonts are also embedded in every page load, and Arabic fonts come from Google Fonts. | H | L |
| **Dead and duplicate code** | A hidden legacy creator hero (`.cr-old`), duplicated brand rows on Work and Creators, 74 reduced-motion rules mixed through the CSS. Hard to maintain and to hand to developers. | M | M |
| **Font licensing** | GT America and GT America Compressed are embedded as base64. Confirm the licence covers web embedding and the page-view volume. (Check, not a finding.) | M | S |
| **Hosting basics (not in the file)** | HTTPS, security headers, cache rules, a real 404 and `robots.txt` / `sitemap.xml` depend on hosting. They cannot be judged from the file. | M | M |
| **Analytics** | No tag, no events, no consent banner. The funnels in `SITEMAP.md` (Home → Audit → Book, and Creators → store) cannot be measured. | H | S–M |
| **Forms and email** | No backend, no spam protection, no rate limiting, no consent checkbox. `mailto:` is used for newsletter and ethics reports. | H | M |

---

## 5. Accessibility

The file shows care (481 `aria-` uses, `aria-expanded` accordions, 74 reduced-motion rules, an `aria-label` on the logo strip, Escape closes the menu). These are things to verify or fix, from reading the code. I did not run an automated or screen-reader audit.

| Gap | Detail | Impact | Effort |
|---|---|---|---|
| **No skip-to-content link** found | I searched the markup and did not find one. Keyboard users must tab through the header and the mega menu on every page. | M | S |
| **Single-page navigation announcements** | When a route changes, the page swaps `hidden` views. Check that focus moves to the new H1 and the document title changes (the title stays "OG Bees Website" in the file). | H | S–M |
| **Image alternatives** | 65 `<img>` tags, 28 with `alt=""`. Fine for decorative images; check that product/creator photos that carry meaning have text. | M | S |
| **Motion and stickers** | Heavy motion: marquees, emoji rain, sticker pops, letter-weight hover. Reduced-motion is handled in CSS; confirm marquees and auto-advancing sliders can also be paused (WCAG 2.2.2). | M | S |
| **Contrast** | Rule 5 in `DESIGN-RULES.md` bans bad pairs (green on pink, white on cream, yellow on white). Check small mono and muted text (`--muted`) and text over photos and gradients. | M | S |
| **Custom controls** | Draggable Bee-type cards, tabbed mock screens, goal/industry chips and the booking time picker need keyboard and screen-reader behaviour checked (arrow keys, `aria-selected`, visible focus). | M | M |
| **Forms** | Booking and audit forms: required marker is `*` in text; check `aria-required`, error association and live-region announcements. | M | S |
| **Arabic and RTL a11y** | `lang` and `dir` are set on `<html>` by `setLang()`. Mixed-direction strings (brand names, numbers, `<bdi>` already used in the quiz) should be checked everywhere. | M | S |

---

## 6. Arabic and regional

| Gap | Detail | Impact | Effort |
|---|---|---|---|
| **Arabic is complete in UI strings but unreviewed** | About 1,290 Arabic strings exist. The Ethics page says the Arabic "says the same as the English" and still needs legal review. | H | M (needs reviewer) |
| **Dialect strategy** | Copy uses Egyptian phrasing in places (for example case videos quote Egyptian Arabic). The Kolsquare article says Gulf and Egyptian Arabic are not interchangeable. If KSA/UAE brands are a target, plan a Gulf-friendly layer, or say clearly that the Arabic is Egyptian. | M | M |
| **Arabic URLs and SEO** | See section 4: no separate URLs, no `hreflang`. | H | L |
| **Arabic-first typography check** | Alexandria headings and IBM Plex Sans Arabic body are set. Verify the letter-weight hover and compressed styles do not break Arabic joins, and numerals are consistent (Western vs Eastern Arabic digits). | M | S |
| **Regional pages** | "Regional partner" on About mentions Egypt and the Gulf; there is no KSA/UAE page, no currency (EGP only), no local proof, and no mention of local licensing. Competitors target KSA/UAE with high minimums ($10,000+ and $20,000+ per [a third-party list](https://influencermarketinghub.com/top-influencer-marketing-agencies-in-saudi-arabia/)). | M | M |
| **Pricing currency** | All prices in EGP. A Gulf visitor will look for SAR/AED or USD. | M | S (needs decision) |

---

## 7. Legal, privacy and compliance

| Gap | Detail | Impact | Effort |
|---|---|---|---|
| **Privacy Policy and Terms pages do not exist** | Footer links lead to the "next build" placeholder. Creator sign-up text says "By continuing you agree to the terms and privacy policy" (a mock inside the app preview). | H | M (needs legal text) |
| **Cookie and consent** | None. Needed once analytics, pixels or embedded video are added. | H | S |
| **Content licensing and usage rights** | FAQ: "You do. UGC videos are delivered as raw files you can use in ads and on your own pages. [Usage terms to be confirmed by legal.]" Usage period, whitelisting rights and creator likeness need a one-page summary. | H | M |
| **Disclosure of paid posts** | The Ethics page promises "paid posts are labelled as ads". Egyptian disclosure rules are described in one source only; confirm with counsel before quoting them. | M | M |
| **Guarantee and refund terms** | Money-back guarantee has no conditions. | H | S (needs decision) |
| **Company details** | Registered name, address, tax or commercial register number, and contact details are placeholders. | M | S |
| **Sample data on a public page** | Several pages carry "Sample data" disclaimers. That is honest, and it must be removed or replaced before launch. | H | M |

---

## 8. Competitor-specific lessons

| From | Lesson | Where to apply |
|---|---|---|
| Billion Dollar Boy | Name your method and show craft-led case visuals; awards and accreditation as proof. | Method block; case hero visuals; apply to any awards or platform partnerships you can earn. |
| Insense | Two tracks (self-serve vs managed), public pricing, refund with a clear trigger, platform badges. | Pricing page; guarantee terms. |
| Billo | Brand / creator split above the fold; control-group metrics. | Already in Home hero; use control-group framing in cases. |
| Get Hyped | Single repeated CTA; but do not publish undefined "return" figures. | Keep metrics defined (the case template already has a source line). |
| #paid / Influencer.com | Trust centre; creator terms; creator payments FAQ; scam notice. | New "Trust" page combining Ethics, legal, payments and report-a-concern. |
| Viral Nation | Product layer shown as an illustrative interface mock (SocialAI, CreatorOS). | The Home "client platform" section is built but currently `hidden`; if shown, label it "illustrative" until real. |
| Collabstr | City and category pages capture search demand. | "UGC creators in Cairo / Alexandria / Riyadh / Dubai" landing pages once real URLs exist. |
| Stllr, Takefluence | Creator earnings and payout speed lead the pitch. | Creators page proof strip. |

---

## 9. Roadmap

Ordered by how directly each item blocks a launch or a lead.

### Now (blockers and quick wins; mostly S effort)

**Designer-led (Karim):**
1. **Proof pack design**: states for each proof element so the layout works with "approved / pending / none". Design the logo strip and testimonial card for real content, with a rule for hiding unapproved items.
2. **Pricing page** (EGP packages and add-ons moved from Home): include "included / not included", usage period, shipping, VAT line, and a "Request this package" form that carries the package choice. Reuse the existing package cards.
3. **Guarantee and process microcopy blocks**: one short, plain-language box with the trigger conditions, shown next to the guarantee wherever it appears. Copy and terms come from the team.
4. **Legal page templates**: Privacy, Terms, Creator Terms, Cookie notice: one reusable long-text layout in EN and AR (RTL), with a table of contents and "last updated".
5. **Creator proof strip**: slot for 3 creator quotes, a sample payout card, and payout methods once finance confirms them. Add a QR code state for the download buttons.
6. **Contact states**: WhatsApp button with number, success and error states for audit/booking/newsletter, cookie banner design.
7. **Accessibility pass on design**: skip link, focus ring style, pause control for marquees and auto sliders, contrast check on muted and mono text.

**Needs other people (blockers to unblock):** client approvals for logos and cases; legal text and usage terms; finance payment methods; WhatsApp number and office details; app store URLs; `[X]` timings; one agreed source for the headline stats.

### Next (structural and content; mostly M)

1. **Real forms and CRM hand-off** for Audit and Booking (confirmation email, calendar invite, owner notification, spam protection). Design the confirmation and follow-up emails in EN and AR.
2. **Analytics and consent**: define the 8 to 10 events (audit start/complete, booking submit, store click, quiz complete, filter use, FAQ open, language switch, WhatsApp click). Review funnels monthly.
3. **Services pages**: UGC, Micro-influencers, Activation, Add-ons: each with who it is for, deliverables, timeline, price, example case, FAQ.
4. **Trust page**: Ethics + legal + creator payments + report-a-concern, plus regional compliance once counsel confirms.
5. **Case study set**: replace sample cases with 3 to 4 approved cases, with defined metrics and sources, keeping the existing template.
6. **Creator onboarding content**: eligibility, how review works, "how to get your first campaign", payout schedule FAQ; deep-link the quiz result into the app.
7. **Arabic review round** and a short dialect guide (Egyptian default; what changes for Gulf).
8. **Head and share tags**: a title, description, Open Graph image per page (works even before the structural change).

### Later (L effort)

1. **Move from hash routes to real URLs** (static pages or a lightweight build), with Arabic on its own URLs (`/ar/...`), `hreflang`, canonical tags, a sitemap and per-page metadata. This is the biggest SEO change and a developer decision; the designer deliverable is a URL structure and page templates.
2. **Split the single file**: external CSS and JS, subset and compress fonts (WOFF2), convert images to AVIF/WebP, remove dead code. Target a measurable budget (for example, LCP and total transfer) agreed with the developer.
3. **Content hub**: UGC rate guide for Egypt and MENA, brief templates, "how to measure UGC", creator guides, glossary; programmatic pages ("UGC creators in Cairo / Alexandria / Riyadh / Dubai") once there are real creators to show.
4. **KSA and UAE pages** with local proof, currency options and compliance notes.
5. **Brand self-serve or client portal** (the Home "client platform" preview is already designed but currently hidden; decide whether it becomes real).
6. **Third-party validation**: platform partner badges, awards, review-site profiles.

### Suggested order of work for the next two design sprints

- **Sprint A:** items Now 1–6, plus head and share tags (Next 8).
- **Sprint B:** Pricing and Services pages, Trust page, creator proof strip with real content, form and email designs, analytics event plan.

---

## 10. Open questions for the team

1. Which client logos and cases are approved for public use, and by when?
2. Is the "100% money-back guarantee" real, and under what conditions?
3. What is the real timeline (days to first videos; days for creator profile review)?
4. Are EGP prices final, VAT-inclusive, and valid for KSA/UAE visitors?
5. Who owns legal review of Privacy, Terms, Ethics (EN and AR) and the regional compliance summary?
6. What is the WhatsApp number, office address and registered company name?
7. When do the App Store and Google Play links go live?
8. Will the site stay a single file for launch, or move to real URLs first?
