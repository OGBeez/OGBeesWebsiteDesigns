# What is in the tickets but not in the design yet

Scope: epic OGBEES-134 (Admin Portal Revamp) and the older tickets it points to, compared with the HTML on 1 January 2027.
Meetings are on hold and left out. The same gaps are marked on the FigJam board: red dashed = missing, orange dotted = different from the ticket.

**Nothing missing:** Dashboard (OGBEES-234).
**Built in v144:** Creator Share Link (OGBEES-274).

## 1. Missing steps that stop a flow

| What the ticket asks for | Ticket | Where |
|---|---|---|
| Client review after the account manager's review: accept, reject or ask for changes, with the client's feedback, days and deduction | 235, 261 / 119 | Concept tracking, video |
| "Reject" for a video, and "Mark delivered" with a final file or link | 235, 261 / 119 | Concept tracking, video |
| After accepting: publish date, post links, ad codes and insights | 261 / 123 | Concept tracking |
| Product return for loaned products: photos, then close | 261 / 122 | Product tracking |
| Edit a concept (the button is there, the form is not) | 259 / 16 | Concept page |
| "Reject the rest" once the slots are filled | 260 / 127 | Concept requests |
| Delivery address when attaching a creator to a product concept | 260 / 251 | Attach a creator |
| Branch appointments: real add and edit form, delete, missed visit, no free slot, asks for another time | 261 / 114, 187, 195 | Branch tracking |
| Promo codes: one shared code or one each, typed by the admin; "Request new code"; "Force start" | 261 / 116, 212 | Service tracking |
| Set or update the delivery window; "Not received" | 261 / 112 | Product tracking |
| The delivery address the creator gave when applying, in their timeline, with a copy button | 261 / 112, 150 | Product tracking |
| Brief: one shared file or one file for each creator, with upload; brief section for branch visits | 261 / 111, 164 | Concept tracking |

## 2. Missing fields, columns and lists

| What the ticket asks for | Ticket | Where |
|---|---|---|
| Lists of all branches and all products, across brands | 262 | Brands |
| "Skip" buttons: save the brand, branch or product and stop | 262 | Brand forms |
| Creators list: ID, phone, tags and created date columns; add tags to many creators | 233 | Creators |
| Filters and column selector | 260 / 254 | Concept requests |
| Column selector on Brands; "Reset", "Apply columns" and remembering the choice | 254 | All tables |
| Attach a creator by number, with an optional custom price | 260 / 14 | Attach a creator |
| Form answers split into before and after filming | 260 | Form answers |
| New concept: branch dates, promo code choice, reference products for visits and services | 259 | New concept |
| Day, stage and amount for each creator | 235 | Concept tracking |
| Pay for each tier by day range | 235 | Campaign pricing |
| "Select all authorities" across all tabs | 264 / 57 | Admins, Roles |
| Flag upload | 263 / 40 | Countries |
| Messages for an empty or unknown email | 256 / 3 | Forgot password |

## 3. In the design, but it works differently

| In the ticket | In the design now | Ticket |
|---|---|---|
| Activation link lasts 7 days | 24 hours | 233 / 98 |
| Creators added by an admin are accepted without a review | They go to In review | 233 / 98 |
| Status request is decided after about 2 days | 4 days | 34 |
| Suspending from the profile creates a status request | Suspends at once | 33 |
| Restriction is always sent by an admin | Text says it is applied automatically after warnings | 157 |
| Warning count never goes down | Warnings expire after 7 days and can be removed | 157 |
| One role for each admin, and it is required | Several roles, or none | 264 / 57, 101 |
| A role with admins can't be deleted | "Move admins & delete" | 264 / 101 |
| Reject reason for an application is optional | Required | 260 / 19 |
| Completion reason only when videos are missing | Always required | 235 |
| Total budget is optional | Required | 235 |
| Re-roll opens the same concept again | Creates a draft copy | 259 / 13 |
| New concepts always start as Draft | Can start as Published | 259 / 185 |
| Sign in with email and password only | Also asks for a 6-digit email code | 256 |
| Product and static page images accept SVG | PNG and JPG only | 125 |

Many button names and messages also differ from the exact text in the tickets.

## Decided

- **Delivery address on product concepts:** always required. The creator gives it in the app when applying, so the admin has no "Collect Delivery Locations" switch. This follows OGBEES-112. OGBEES-109, 160 and 259 still mention the switch and need an update. Decided by Karim, 1 January 2027.

## Needs its own ticket

- **Campaign share link:** see `FUTURE-ENHANCEMENTS.md`.
