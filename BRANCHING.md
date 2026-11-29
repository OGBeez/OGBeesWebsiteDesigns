# Branching

Two areas live in this repo: the **website** and the **admin portal**. Each has its own personal work branches and its own "updated" branch. `main` holds the final version of both.

```
website/karim-work        ┐
website/gamal-work        ┴─ PR ─▶ website/updated ─┐
                                                    ├─ PR ─▶ main
admin-portal/karim-work   ┐                         │
admin-portal/gamal-work   ┴─ PR ─▶ admin-portal/updated ┘
```

| Branch | Purpose | Who can change it |
| --- | --- | --- |
| `*/karim-work`, `*/gamal-work` | Day-to-day work. Push freely. | Their owner |
| `website/updated` | Reviewed website work | Pull request, owner approval |
| `admin-portal/updated` | Reviewed admin portal work | Pull request, owner approval |
| `main` | Final, combined, approved | Pull request from an `updated` branch, owner approval |

## Rules

- Nobody pushes directly to `main`, `website/updated` or `admin-portal/updated`.
- A work branch never goes straight to `main`. It goes to its area's `updated` branch first.
- Every pull request into a protected branch needs approval from the owner account (see `.github/CODEOWNERS`).
- No force pushes and no deleting the protected branches.

## Folders

- `admin-portal/` holds the admin portal designs (`admin-portal/karim/`, `admin-portal/gamal/`).
- The website files stay where they are. Both areas merge into `main` side by side.

## Setting the rules up on GitHub

The rules are in `.github/rulesets/protected-branches.json`. An owner or admin imports them at **Settings → Rules → Rulesets → New ruleset → Import a ruleset**.
