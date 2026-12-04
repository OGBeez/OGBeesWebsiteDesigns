# OG Bees website: site map

Source: `website/karim/index.html` on branch `website/karim-work` (commit `62da1b2`), read on 4 Dec 2026. The whole site is one HTML file (about 6 MB, 9,688 lines, mostly inlined base64 images and fonts). Pages are `<div class="view" data-view="...">` blocks switched by a hash router. Design rules live in `website/karim/DESIGN-RULES.md`.

Audience tags used below: **B** = brands (and agencies), **C** = creators, **Both**.

---

## 1. How the site is built

| Item | What it is |
|---|---|
| Routing | Hash routes: `#home`, `#work`, `#creators`, `#ethics`, `#audit`, `#book`, `#about`, `#quiz`, `#case-<id>`. Arabic adds an `ar-` prefix: `#ar-creators`. Every link is a `data-route` that the router rewrites to the right hash for the current language. |
| Real views (10 in the file) | `home`, `work`, `about`, `audit`, `book`, `case` (one template that renders all 8 case studies from a JS data object), `creators`, `ethics`, `quiz`, `soon`. |
| Fallback view | `soon` ("In the next build... This page is specified in Jira") is shown for any route that has no view. Today that means **`#privacy` and `#terms`** (both linked from the footer) show this placeholder. |
| Case studies | 8 case IDs: `bites`, `app`, `roof`, `glow`, `fizz`, `phone`, `burger`, `serum`. |
| Language | English and Arabic (RTL). Strings carry `data-t` (text) or `data-th` (HTML). An `AR = {...}` dictionary holds the Arabic (about 1,290 Arabic strings found). `setLang()` swaps text, sets `html lang` and `dir`, and rebuilds motion. Audit, booking, quiz and case data carry their own EN/AR pairs in JS. |
| Fonts | GT America Compressed (headings), GT America (body), GT America Mono, plus a patched "GTC Q" glyph. Arabic: Alexandria (headings) and IBM Plex Sans Arabic (body). Fonts are base64 in the file (17 `@font-face` blocks: GT America ×7, GT America Expanded ×7, Compressed, Mono, GTC Q); Arabic fonts come from Google Fonts. |
| Motion | Sticker pops, letter-weight hover on big headings, marquees, curtain-reveal footer, count-up and slider "imp" cards, smooth scroll. 74 `prefers-reduced-motion` references in the CSS. |
| Data capture | Nothing is sent anywhere. There is no `fetch`, no analytics tag, no form backend. Booking and audit are demo flows (the page says so: "Sample data... Nothing is sent."). Newsletter and ethics reports open the visitor's email app via `mailto:`. |
| Head | `<title>OG Bees Website</title>`, viewport meta. No meta description, Open Graph, canonical, hreflang, favicon link or JSON-LD found. |

---

## 2. Global elements

### 2.1 Header (`header.hdr`)
- Logo (links home), main nav, language button, primary CTA, burger (mobile).
- Nav items (in order): **Home**, **Case Studies** (`#work`), **For Creators**, **Code of Ethics**, **Free Audit**, **About**.
- Header CTA: **Start a campaign** → `#audit`. Mobile menu repeats it.
- Behaviour (rule 16): transparent over the hero, plain white after scroll; the active page is a dot under the word.
- Language button shows `عربي` in English and `EN` in Arabic.

### 2.2 Mega menu (`.nv-panel`, desktop)
Opens on hover or focus, closes on Escape. Four groups. In the markup every sub-link goes to its parent route with no section anchor, except the About group's footer link, which goes to `#book`.

| Group | Sub-links | Footer link |
|---|---|---|
| Case Studies | Case studies · Results by goal · How we measure impact | See all our work |
| For Creators | Join the hive · How it works for creators · Creator FAQ | Download the app |
| Code of Ethics | Our promise to brands · Fair to creators · Honest with audiences | Read the full policy |
| About | Our story · The team · Contact us | Book a strategy call |

### 2.3 Mobile full-screen menu (`#fm`)
Numbered list of the six nav items, contacts (`support@ogbees.com`, `[Support WhatsApp]` placeholder), and an EN/AR toggle.

### 2.4 Footer (`footer.ftr.f2`, cream, curtain reveal)
- Description: "A UGC and creator marketing agency in Egypt and MENA..."
- **Sitemap** column: Home, Our Work, For Creators, Code of Ethics, Free Audit, About. (Naming differs from the header: "Our Work" vs "Case Studies".)
- **Office Cairo**: `[Office address]` placeholder, `support@ogbees.com` (click to copy), `[Support WhatsApp]` placeholder.
- **Creators**: Become a creator, Creator FAQ, Community (Facebook group link, URL incomplete).
- **Socials**: Instagram, TikTok, LinkedIn, Facebook (generic root URLs, not OG Bees handles yet).
- **Download the app**: App Store and Google Play buttons that route to `#creators` (not real store links).
- **Newsletter** field (opens the visitor's email app).
- **Closing CTA**: "Ready to launch your next campaign?" with **Book a strategy call** and **Chat on WhatsApp**.
- Legal row: © 2026 OGBees for Electronic Marketing · Privacy Policy · Terms & Conditions (both show the placeholder page) · Code of Ethics.

### 2.5 Other global behaviour
- Floating emoji rain and "ring" sticker on the Book button on hover.
- Ribbons: ink strip with white words and lime stars (rule 20). Words: Real creators, Real content, Real results, Made in Egypt, El Reach Naaaar, Be bold, Creativity, Originality.
- Logo strip ("Trusted by"): same `.logos.mq.st-logos` marquee on Home and Creators. Brand names: Ahmadna, Almentor, Arzum, Cellvive, Dayra, Decathlon, Fitclan, Jimmykey, Motion, Nazim, Ninos, Richbake, Ziko. These are labelled as sample data on the Work page.
- Arabic/RTL: full mirror (order of buttons flips per rule 4), Arabic fonts, Arabic-aware copy such as "الر..." ribbon wordplay.

---

## 3. Navigation tree

```mermaid
flowchart TD
  H[Header + footer on every page]
  H --> HOME[Home #home]
  H --> WORK[Case Studies #work]
  H --> CRE[For Creators #creators]
  H --> ETH[Code of Ethics #ethics]
  H --> AUD[Free Audit #audit]
  H --> ABT[About #about]

  HOME --> BOOK[Book a call #book]
  HOME --> AUD
  HOME --> CRE
  HOME --> ETH
  WORK --> C1[case-bites]
  WORK --> C2[case-app]
  WORK --> C3[case-roof]
  WORK --> C4[case-glow]
  WORK --> C5[case-fizz]
  WORK --> C6[case-phone]
  WORK --> C7[case-burger]
  WORK --> C8[case-serum]
  C1 & C2 & C3 & C4 & C5 & C6 & C7 & C8 --> AUD
  C1 & C2 & C3 & C4 & C5 & C6 & C7 & C8 --> BOOK
  WORK --> AUD
  WORK --> BOOK
  CRE --> QUIZ[Bee quiz #quiz]
  CRE --> WORK
  CRE --> STORES[App Store / Google Play - external, placeholders]
  QUIZ --> STORES
  ABT --> BOOK
  ABT --> CRE
  AUD --> BOOK
  BOOK --> AUD
  FOOT[Footer] --> PRIV[Privacy #privacy: placeholder page]
  FOOT --> TERMS[Terms #terms: placeholder page]
  FOOT --> WA[WhatsApp - placeholder link]
  FOOT --> MAIL[mailto: support@ogbees.com]
```

Main conversion funnels:
- **Brand:** Home / Work / Case → **Free Audit** (8 questions) → **Book** (30-minute call) → human sales call.
- **Creator:** Home band / Creators → **App Store / Google Play** (sign-up only in the app). Side path: **Bee quiz** → app.

---

## 4. Pages in order

### 4.1 Home (`#home`) · Both, weighted to brands

Section order, top to bottom:

| # | Section (id) | Purpose and key content | Interactive features | CTAs → target |
|---|---|---|---|---|
| 1 | **Hero** (`#hero`) | H1 "The UGC agency with real Creators". Sub: vetted creators, scripted concepts and two layers of QC, delivered as ad-ready videos. | Eyebrow card ("UGC videos, creators & activations"), emoji stickers, "Get started" opens a split chooser. | **Get started** opens 2 tiles: *I'm a brand* → `#audit`, *I'm a creator* → `#creators`. **Book a call** opens 2 tiles: *Free audit* (8 questions, "Free · 3 min") → `#audit`, *Strategy call* (30 min) → `#book`. |
| 2 | **Statement + stat slider** (`#stmt`, `#impSl`) | "The leading UGC agency in Egypt & MENA..." plus 6 claims: 100+ brands, 1,000+ vetted creators, 2× QC, 33M+ organic views, one team, 3 years in Egypt. | Tilted "imp" cards with prev/next. | none |
| 3 | **Videos people stop scrolling for** (`#vsec`) | What we make. Pitch "Send us your product link. In 3 minutes you get a free audit of what to film first." Four visual cards: scroll-stopping videos (handle chips, 01–06 counter, "Ready in 10 days" average delivery), TikTok / Reels / Snapchat / Shorts / Ads, creator matching (OG Bees Insights demo: "Who fits your brand?"), campaign report demo (weekly/monthly toggle; snack brand, home brand, restaurant results). | Horizontal track, creator-match mock, weekly/monthly toggle. | **Get my free audit** → `#audit` ("Free · no card · reply in 24h"). |
| 4 | **OG Bees Method ®** (`#method`) | "Trusted by" logo marquee and the method statement. | Logo marquee slows on hover. | **Find out more** → `#how`. |
| 5 | **Connected capabilities** (`#cap`) | Creators, Content, Activation, Seeding, Reporting as one system. | Scrollable word list that swaps the description. | none |
| 6 | **Native content band** (`.band.gp`) | "Made for the feed. Not for the ad break." TikTok · Reels · Snapchat · Shorts. | Emoji stickers (`#phs`). | none |
| 7 | **Brief to live in 5 steps** (`#how`) | 1 Brief & goals (30-minute call) · 2 Concepts (hooks, scripts) · 3 Creator match (you approve before anyone films) · 4 Review & QC (two QC layers, second-precise feedback) · 5 Deliver & report. | Stacked step cards. | none |
| 8 | **Code of Ethics band** | Three cards (promise to brands, to audiences, data & privacy) with the same stats. | Reveal on scroll; ethics ticker (`#ethRun`). | **Read the full Ethics & Policy** → `#ethics`. |
| 9 | **Why OG Bees** (`#why`) | Two sheets: "The right creators" (hand-vetted, mix, 2× QC; Brief → Script → Film → QC → Live) and "The work, done properly" (deadlines, second-precise feedback, results you can report). | Animated sheet cards. | **Start a campaign** → `#audit`; **Book a strategy call** → `#book`. |
| 10 | **Client platform preview** (currently `hidden` in the markup, so it does not show on the live page) | "Run every campaign in one place." Eyebrow: "Client platform · coming [launch date]". Six tabs: Home, New request, Approve creators, Review videos, Files, Insights, each a mock screen on `app.ogbees.com`. | Tab switcher with mock UI. Labelled "Sample data... to be confirmed in the client platform PRD." | **Start a campaign** → `#audit`. |
| 11 | **Pick your campaign** (`#offer`) | Four types: **UGC**, **Micro-influencers** (tagged New), **Activation**, **Add-ons**. Tapping a type reveals its packages. | Tap-to-select tabs with package panel. | Each package → `#book`. |
| 12 | **Testimonials** | "Brands that grew with OG Bees." Slider of text and video testimonials, all `[Name] [Title], [Company]` placeholders. | Prev/next, video play buttons. | **Book a strategy call** → `#book` ("30 min · free · no commitment"). |
| 13 | **Promises** | ∞ unlimited revisions · +1 backup creator · 2× QC · 100% money-back guarantee. | Counter-style cards. | none |
| 14 | **Brand FAQ** | 5 questions: speed, ownership, choosing creators, disliked videos, who posts. | Accordion (`aria-expanded`). | **Book a call** → `#book`. |
| 15 | **Creators band** (`#gcr`) | "Get paid to create with brands you love." 1,000+ creators, paid on time. | Emoji stickers. | App Store and Google Play buttons (`href="#"` placeholders); **Visit the creator page** → `#creators`. |

**Package and price data on Home** (shown in EGP, so this is real pricing, not a placeholder; confirm with the team before launch):

| Type | Package | Contents | Total |
|---|---|---|---|
| UGC | Starter | 3 videos, 3 creators, 3 scripts | EGP 25,000 |
| UGC | Growth (Most booked) | 6 videos, 6 creators, 6 scripts | EGP 46,000 |
| UGC | Premium | 9 videos, 9 creators, 9 scripts | EGP 60,000 |
| Micro-influencers | 10 | 10 profiles (10K–100K followers each), Reel + Story + Post each | EGP 150,000 |
| Micro-influencers | 20 (Most booked) | 20 profiles, ready for Spark Ads and whitelisting | EGP 280,000 |
| Activation | Spark | 25 videos by 25 creators | EGP 120,000 |
| Activation | Buzz (Most booked) | 50 videos by 50 creators | EGP 225,000 |
| Activation | Spotlight | 100 videos by 100 creators | EGP 420,000 |
| Add-ons | Hook variation / Static UGC / Creator posting / Whitelisting-Spark codes / Street interviews | | EGP 500 per video / 1,500 per post / 2,000 per post / 3,000 per creator / 10,000 per video |

### 4.2 Case Studies (`#work`) · B

| # | Section | Purpose and content | Interactive features | CTAs |
|---|---|---|---|---|
| 1 | **Hero** (`#wk-top`) | "Want proof before you pick an agency? Real campaigns, real results." | Three result cards (Launch: views in launch week; Better ads: cheaper clicks; Drive visits: more branch visits). | **See the cases ↓**, **Get a free audit** → `#audit`. |
| 2 | **The buzz, in action** (`#ow-nums`) | From brief to shoot to final cut, with a goal ticker (Launch ✦ Build trust ✦ Drive visits ✦ Better ads ✦ Sell more) and ribbon. | Steps animation, marquees. | none |
| 3 | **Our work** (`#ow-cases`) | List of 13 brand rows. Each expands to show goal, industry, headline result, challenge, one insight and 3 result bullets. | **Two filters** (Goal: Launch / Build trust / Drive visits / Better ads / Sell more; Industry: Electronics / Food & beverage / Restaurants / Beauty / Apps / Home & furniture), accordion rows, empty state "No cases match these filters yet". Note: "Sample data: brand names, results and videos are placeholders until each brand approves publishing." | **Read the case** → `#case-<id>`. |
| 4 | **Let's work together** (`#ow-svc`) | Same four campaign types as Home. | Selector. | **Get a free audit** → `#audit`; **Book a strategy call** → `#book`. |
| 5 | **Who are you?** (`#ow-who`) | Router for brand vs agency. | Two big tiles. | *A brand* → `#audit`; *An agency* → `#book`. |

Case-to-brand mapping (13 rows → 8 case pages): Ahmadna and Richbake → `bites`; Almentor → `app`; Arzum and Nazim → `roof`; Cellvive → `glow`; Dayra and Ninos → `fizz`; Decathlon and Motion → `phone`; Fitclan and Ziko → `burger`; Jimmykey → `serum`. Two or more brands share one case page, which confirms they are placeholders.

### 4.3 Case study template (`#case-<id>`) · B

One template, filled from a JS object (EN and AR). Section order:
1. **Hero**: back link (All case studies), tags (goal, industry, type, duration), brand name (shown as bracketed placeholders such as `[Snack brand]`), headline result, tagline, videos strip, sticker stack. CTAs: **Start with this setup** → `#audit`, **Book a 30-min call** → `#book`.
2. **The challenge, and how we cracked it**.
3. **How we did it** (four steps).
4. **The results in numbers**: tabs **Reach / Engagement / Business impact**, an index chart (Before = 100). Rule: "Costs show only as % change or an index, never amounts."
5. **Top videos**: three most-watched, with hook text.
6. **What we learned**.
7. **Get this setup**: "The recipe" plus the same two CTAs.
8. **Next case** link and the "Sample data" disclaimer.

Cases and headline results (all sample data, to confirm with each client before publishing):

| ID | Goal / industry | Headline result on the page |
|---|---|---|
| `bites` | Better ads / Food & beverage | −30% cost per click, +44% CTR |
| `app` | Launch / Apps | +120K installs, −30% cost per install |
| `roof` | Launch / Home & furniture | 983K views in 7 days, +27% site visits |
| `glow` | Better ads / Beauty | −34% cost per purchase, +61% thumb-stop rate |
| `fizz` | Build trust / Food & beverage | +18 pts trust score, 92% positive comments |
| `phone` | Sell more / Electronics | 2.3x add-to-cart rate, +31% sales in 4 weeks |
| `burger` | Drive visits / Restaurants | +42% branch visits, −22% cost per visit |
| `serum` | Sell more / Beauty | +57% online sales (8 weeks), −26% cost per purchase |

### 4.4 For Creators (`#creators`) · C

| # | Section | Purpose and content | Interactive features | CTAs |
|---|---|---|---|---|
| 1 | **Hero** (`#cr-top`) | "Get paid to create with brands you love". Sign-up happens in the app only. | Phone "deck" with 4 app screens and a 4-step caption (sign up with phone, finish profile, discover bees, track and get paid). Sticker pops. | **Download the app** opens a small popover with App Store ("For iPhone") and Google Play ("For Android") links (`https://apps.apple.com/`, `https://play.google.com/` roots). **Bee quiz** → `#quiz`. Hover card "Find your Bee type, 5 quick questions". |
| 2 | **Stat strip** (`#cr-imp`) | Vetted creators already in the hive; free to sign up; `[X] hours` for a person to review every profile; steps from download to first campaign. | Slider with logo marquee. | none |
| 3 | **App walkthrough** (`#cr-walk`) | Four phone screens: Join the hive (phone number, TikTok/Instagram handle) → Profile (niche, best videos) → In review (team review, `[X] days`) → Campaigns for you (apply, payout "Paid ✓"). | Step switcher. | none |
| 4 | **The process** (`#cr-stmt`) | "01 Film it": hook in the first 2 seconds, upload, sent for review, payment sent. | Chips + animated visual. | none |
| 5 | **What kind of bee are you?** (`#cr-quiz`) | Teaser for the quiz with 4 draggable Bee-type cards: **Storyteller, Hype, Expert, Lifestyle**, each with industries and a vibe. | Drag deck ("Drag the cards"), type chips, autoplaying video cards. | **Take the full quiz** → `#quiz`. |
| 6 | **Why creators join** (`#cr-why`) | Six benefit cards: Paid on time, Brands you love, Your own style, Clear briefs (fee shown up front), Feedback that grows you, A real team. | Mini UI mocks (payout card, match 94%, chat bubbles). | none |
| 7 | **Take a look at our work** (`#cr-brands`) | Same brand rows as Work (first four). | Accordion. | **See all our work** → `#work`. |
| 8 | **Creator FAQ** (`#cr-faq`) | Followers needed? Free? How do I get paid? Sign up on the website? How am I picked? | Accordion. | A button to download the app. |
| 9 | **Download** (`#cr-download`) | "Get the app. Start creating." With an app-screen mock (campaign card with fee). | Stickers, app mock. | App Store and Google Play buttons; note "[OG Bees app link] goes in at launch." |

Hidden duplicate: a legacy hero (`.cr-hero.cr-old`) is in the DOM with `hidden` and `display:none`. It can be deleted to reduce the file.

### 4.5 Code of Ethics (`#ethics`) · Both

| # | Section | Content |
|---|---|---|
| 1 | **Hero** | "Want to know how we work with brands, creators and the people who watch their videos? These are the rules we work by. Plain words, no small print." Last updated: 30 November 2026. |
| 2 | **Clear with brands. Honest with audiences.** (`#et-brands`) | Three cards: Our promise to brands (clear pricing before we start, no fake views or bought engagement, we never publish what a brand paid); To audiences (paid posts labelled as ads, creators only show what they really tried, no misleading before and after); Data and privacy (creator profiles public only by opt-in, brand data shared only with permission, keep only what the campaign needs). |
| 3 | **Fair to creators. Real with viewers.** (`#et-creators`) | Four cards: Clear briefs, your call · Paid on time · Real content only · Respect and privacy (zero tolerance for harassment). |
| 4 | **Switch** | Buttons "For brands, 3 rules" and "For creators, 4 rules" filter the view. |
| 5 | **Report a concern** (`#et-report`) | "Tell us... reply within `[2 working days]`." **Report a concern** opens `mailto:[ethics@ogbees.com]` (placeholder address). Note: "[Draft: this page is reviewed by legal before launch, and the Arabic says the same as the English.]" |

### 4.6 Free Audit (`#audit`) · B (main conversion page)

- **Hero**: "Tell us about your campaign before we meet". Eight quick questions so the account manager knows the goals; answers travel with the booking. CTAs: **Start the free audit**, **Book a call instead**.
- **Form** (`#au-form`, JS wizard): first asks **brand or agency**. A brand gets 8 questions with progress ("n of 8 answered"); an agency is sent to the booking page.
  1. Goal (launch, build trust, drive visits, fresh ad creatives, grow on social, not sure)
  2. Industry (9 options)
  3. Concept (product, service, branch visit)
  4. Campaign (you post = UGC, creators post = Activation, not sure)
  5. Platforms (multi-select: TikTok, Instagram, YouTube, paid ads)
  6. Vibe (pick up to 2 of 6)
  7. Creator role (reviewer, unboxing, how-to, day in the life, before and after, storyteller)
  8. Videos (1–5, 6–15, 16–30, 30+)
- **Done state**: confirmation then a hand-off to Booking, with the answers attached.
- No data leaves the browser.

### 4.7 Book a strategy call (`#book`) · B

- **Hero**: "Let's talk about your next campaign". Free 30-minute Google Meet. CTAs: **Pick a time**, **Start with the free audit**.
- **Booking panel** (`#bk-panel`): meeting type, date and time picker (generated in the browser; note: "Sample data: free times and hosts are generated in your browser until Calendar settings are connected. Nothing is sent."), details form: brand or agency, full name, company (or agency name and which brands), work email, phone/WhatsApp, interest (UGC, activation, both, not sure), videos wanted, notes, website.
- Attached Free Audit answers shown with **Edit answers**, or removed if the visitor is an agency.
- Error fallback shows `[hello@ogbees.com]`.
- Confirmation view: Google Meet link "sent by email", email-me button using `mailto:hello@ogbees.com`.

### 4.8 About (`#about`) · Both

| # | Section | Content |
|---|---|---|
| 1 | **Hero** (`#ab-top`) | "The OG Bees is an Egyptian UGC agency with real Creators". CTAs: **Become a UGC creator** → `#creators`; **Work with us** → `#book`. |
| 2 | **Impact slider + ribbon** | Same four claims as Home. |
| 3 | **Mission and vision** (`#ab-mv`) | Mission, vision, and "We started in Cairo with one belief: people trust people." Note: `[Same wording as the app]` draft. |
| 4 | **Track record** | "The track record so far." Year picker `[2023] / [2024] / [2025] / [2026 Now]`: Day one; Two layers of QC; We pass 100 brands and 33M organic views; The app and MENA (creator app launches). Years are in brackets (placeholders). |
| 5 | **Meet the founders** (`#ab-founders`) | Hussien Elagaty (Founder and CEO), Mahmoud Khalifa (Co-Founder, Marketing), Nabil Khalifa (Co-Founder, Investment), with short bios. |
| 6 | **Regional partner** (`#ab-geo`) | Egypt and the Gulf; Cairo HQ with `[Office address]`, `[Phone]`, `[Email]`. CTA: Book a strategy call. |
| 7 | **Why make ads when you can make content** | Statement plus chips. |
| 8 | **Two paths** (`.ab-pa`) | For brands: "Videos that sell." → `#book`. For creators: "Earn in your style." → `#creators`. |

### 4.8b Bee quiz (`#quiz`) · C (and a brand-friendly share toy)

- **Start card**: "What kind of bee are you?" five questions, share card. Note: "[Draft content] Questions and Bee types are placeholders until OG Bees signs off the final copy."
- **Flow**: back button, progress bar, question with 4 answers (A–D / أ–د).
- **Result**: Bee type name, "You'll shine with" (industries), "Your vibe", "Campaigns to look for".
- **Actions**: **Get the app**, **Share to Instagram** (uses the Web Share API with an image file), **Save story card**, **Retake the quiz**.

### 4.9 Soon / placeholder (`soon`)
"In the next build. This page is specified in Jira..." with Back to Home and Chat on WhatsApp. Currently the page behind `#privacy`, `#terms`, and any unknown route.

---

## 5. Features inventory

| Feature | Where | Notes |
|---|---|---|
| Quiz (Bee quiz) | `#quiz`, teaser on Creators | 5 questions, 4 Bee types, shareable card |
| Free Audit wizard | `#audit` | 8 questions, persists into booking |
| Booking form | `#book` | Demo slots; no backend |
| Filters (goal, industry) | Work | Two dropdown-style chip groups with empty state |
| Hover cases / accordion rows | Work, Creators | Row expands with result, challenge, insight |
| Result tabs | Case pages | Reach / Engagement / Business impact |
| Package tabs | Home | UGC / Micro-influencers / Activation / Add-ons |
| Platform preview tabs | Home | 6 mock screens |
| Testimonial slider | Home | Placeholder content |
| Accordion FAQs | Home (brands), Creators | |
| Ethics switch | Ethics | For brands / For creators |
| Draggable cards | Creators | Bee types |
| App download | Hero popover, band, footer | Store links are root URLs |
| Language switch | Header, mobile menu | EN ↔ AR, full RTL |
| Stickers and emoji | Home, Creators, About, Work | One at a time, hidden on phone |
| Marquees (logos, ribbons) | Home, Work, Creators, About | |
| WhatsApp | Footer, Soon page | `https://wa.me/` without a number |
| Newsletter | Footer | `mailto:` hand-off |

---

## 6. Placeholders still to fill

**Contact and links**
- `[Office address]` (footer, About), `[Phone]`, `[Email]` (About), `[Support WhatsApp]` and `https://wa.me/` (no number) (footer, mobile menu, Soon page)
- `[hello@ogbees.com]` (booking error), `[ethics@ogbees.com]` (Ethics report)
- App Store and Google Play URLs (`https://apps.apple.com/`, `https://play.google.com/`, `href="#"` on Home), `[OG Bees app link]`
- Social URLs (Instagram, TikTok, LinkedIn, Facebook, Facebook group): root domains only
- `app.ogbees.com` (shown on the platform preview; "coming `[launch date]`")

**Numbers and content**
- `[N]` / `[X]` values: `[X] days` to first videos (Home FAQ), `[X] hours` to review a profile and `[X] days` review time (Creators), `[2 working days]` reply time (Ethics). No standalone `[N]` appears in the English copy (the Arabic dictionary has one, `"cr.st.c": "[N] حملة"`); the closest are the `[X]` values above and the survey sample `(n = [000])` on the `fizz` case (brand-lift survey by `[Research partner]`).
- Testimonials: every `[Name] [Title], [Company]`, `[Short headline quote]`, `[Date]`, and video poster.
- Case studies: brand names (`[Snack brand]`, `[Haircare brand]`, `[Electronics store]`...), client names and quotes (`[Client name]`, `[Role]`), research partner (`[Research partner]`), all numbers (labelled sample).
- About: years `[2023]`–`[2026]`, mission and vision "same wording as the app", founders' photos/bios to confirm.
- Booking: free time slots and host names (generated in the browser).
- Platform preview: all screen data ("Sample data").
- Usage terms `[Usage terms to be confirmed by legal.]` (Home FAQ), payment methods `[Payment methods to be confirmed by finance.]` (Creators FAQ).
- Quiz copy: "[Draft content]".
- Creators app mocks: `[Your name]`, `[Product name]`, `[Place]`, `[Mood]`, `[Role]`, `[Age]`, `[Look]`.

**Pages**
- Privacy Policy and Terms & Conditions pages (show the placeholder page today).
- Arabic review: the Ethics page notes the Arabic must match the English after legal review.

**Consistency checks found while mapping**
- Nav says "Case Studies"; footer says "Our Work"; the Work page H2 says "Our work".
- Stat claims on Home/About (100+ brands, 1,000+ creators, 33M+ views, 3 years) need one agreed source. The About timeline places "Day one" in `[2023]`, which is consistent with "3 years" only if today is 2026.
- The 13 logo-strip names include well-known brands (for example Decathlon). They are marked as sample data; confirm approval to show each logo, or replace them, before any public release.
