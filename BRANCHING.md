# Branching

Two products live in this repo: the **website** and the **admin portal**. Each has its own personal work branches and its own `staging` branch. `main` holds the final version of both.

```
website/karim-work        ┐
website/gamal-work        ┴─ PR ─▶ website/staging ──┐
                                                      ├─ PR ─▶ main
admin-portal/karim-work   ┐                           │
admin-portal/gamal-work   ┴─ PR ─▶ admin-portal/staging ┘
```

| Branch | Purpose | Who can change it |
| --- | --- | --- |
| `*/karim-work`, `*/gamal-work` | Day-to-day work. Push freely. | Their owner |
| `website/staging` | Reviewed website work | Pull request, owner approval |
| `admin-portal/staging` | Reviewed admin portal work | Pull request, owner approval |
| `main` | Final, combined, approved | Pull request from a `staging` branch, owner approval |

## Steps

1. **Separate work.** Each person works on their own branch.
2. **Into staging.** Open a PR from your branch into that product's `staging` branch.
3. **Daily catch-up.** Pull the latest `staging` into your own branch so you see the other person's work and stay current.
4. **Release.** When staging is confirmed, a PR from `staging` into `main` ships it.

## Rules

- Nobody pushes directly to `main`, `website/staging` or `admin-portal/staging`.
- A work branch never goes straight to `main`. It goes to its product's `staging` branch first.
- Every pull request into a protected branch needs approval from the owner account (see `.github/CODEOWNERS`).
- No force pushes and no deleting the protected branches.

## Folders

- `admin-portal/` holds the admin portal designs (`admin-portal/karim/`, `admin-portal/gamal/`).
- The website files stay where they are. Both products merge into `main` side by side.

## Setting the rules up on GitHub

The rules are in `.github/rulesets/protected-branches.json`. An owner or admin imports them at **Settings → Rules → Rulesets → New ruleset → Import a ruleset**.
