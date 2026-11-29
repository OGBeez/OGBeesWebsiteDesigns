# Branching

Two products live in this repo: the **website** and the **admin portal**. Each product has the same three levels:

1. a personal **work branch** per person
2. a **staging** branch where the work is combined for review
3. a **main** branch with the approved version

The repo-level `main` is the combined final version of both products.

```
website/karim-work        ┐
website/gamal-work        ┴─ PR ─▶ website/staging ─▶ PR ─▶ website/main ──┐
                                                                          ├─▶ main
admin-portal/karim-work   ┐                                               │
admin-portal/gamal-work   ┴─ PR ─▶ admin-portal/staging ─▶ PR ─▶ admin-portal/main ┘
```

| Branch | Purpose | Who can change it |
| --- | --- | --- |
| `*/karim-work`, `*/gamal-work` | Day-to-day work | Their owner, push freely |
| `*/staging` | Karim's and Gamal's work combined for review | Pull request, owner approval |
| `*/main` | Approved version of that product | Pull request from `*/staging`, owner approval |
| `main` | Final combined release of both products | Pull request, owner approval |

## Steps

1. **Separate work.** Each person works only on their own branch.
2. **Into staging.** After each change, open a PR from your branch into that product's `staging`.
3. **Daily catch-up.** Merge the latest `staging` into your own branch so you see the other person's work.
4. **Approved.** When staging is confirmed, open a PR from `*/staging` into `*/main`.
5. **Release.** When both products are approved, a PR into `main` ships the combined version.

## Rules

- Nobody pushes directly to `main`, `*/staging` or `*/main`.
- A work branch never goes straight to `*/main` or `main`.
- Every pull request into a protected branch needs approval from the owner (see `.github/CODEOWNERS`).
- No force pushes and no deleting the protected branches.
- Never edit the other person's work branch.

## Folders

- `admin-portal/` holds the admin portal designs (`admin-portal/karim/`, `admin-portal/gamal/`).
- The website files stay where they are. Both products merge into `main` side by side.

## Setting the rules up on GitHub

The rules are in `.github/rulesets/protected-branches.json`. An owner or admin imports them at **Settings → Rules → Rulesets → New ruleset → Import a ruleset**.

## Branches to delete (old names)

`admin-portal/design`, `admin-portal/updated`, `website/updated` and the plain `staging` are leftovers and can be deleted once nobody uses them.
