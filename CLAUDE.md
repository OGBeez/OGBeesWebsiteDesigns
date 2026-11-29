# OGBees UX/UI Designs: notes for Claude

## Admin portal: current direction is **v2**

Before designing or coding any admin portal screen, read
[`admin-portal/creators-management/v2/DESIGN-GUIDE.md`](admin-portal/creators-management/v2/DESIGN-GUIDE.md).
It has the process, principles, tokens, components and the open questions.

- Figma file: https://www.figma.com/design/XwsU7CNAO0dBOVXWa0kruf/Admin-portal (v2 frames are on the "Gamal's Draft" page; tokens are the "OGB Admin · Theme" collection).
- Design system library: "[Previous Space] OGBees ll R1 and R2". Alias new tokens to its primitives.
- Live HTML: v2 https://claude.ai/artifact/DZuPZrF9odAWSqNmtmzGhb · v1 https://claude.ai/artifact/Ep3pfGWEyJABYYtNZ4Bp1B
- Every colour must be a token, and every screen must work in Light and Dark mode and at phone width.
- Workflow: reference → Figma frame on the tokens → HTML on the same tokens → review → sync.
- Keep sample data marked as sample.

## Admin portal: sharing work between Karim and Gamal

Full branch flow is in [`BRANCHING.md`](BRANCHING.md). Standing rules for "get me the latest" requests:

- **Karim says "get me Gamal's latest update"** (or similar): fetch `admin-portal/gamal-work` and `admin-portal/staging`, and tell Karim what is new from Gamal (commits, files, what changed). Bring it into `admin-portal/karim-work` by merging the latest `admin-portal/staging`; if Gamal's newest work is on `gamal-work` but not yet on staging, say so and ask whether to merge `gamal-work` directly. Show conflicts before fixing them. Never change `admin-portal/gamal-work`.
- **Gamal says "get me Karim's latest update"** (or similar): give Gamal the latest from `admin-portal/staging` only, by merging `admin-portal/staging` into `admin-portal/gamal-work`. Do not hand over Karim's unmerged work from `admin-portal/karim-work`. Never change `admin-portal/karim-work`.
- Everyone works only on their own branch and opens PRs into `admin-portal/staging`. Nothing goes to `admin-portal/main` without Karim's OK.
