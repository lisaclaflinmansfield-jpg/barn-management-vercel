# CLAUDE.md — Barn Management App

## Project Overview
A web app for horse trainers to replace manual Google Sheets tracking. Logs daily services (lessons, training rides, lunges, tack-ups), generates monthly PDF invoices per client, sends daily task lists to grooms by email, and tracks supplies like grain, hay, and shavings.

## Tech Stack
- Frontend: Next.js + Tailwind CSS
- Backend / Auth / Database: Supabase
- Hosting: Vercel
- Email: Resend (free tier)
- PDF: react-pdf

## Core Rules

### Never without explicit approval:
- Install packages, dependencies, or CLIs
- Delete files or folders
- Push, publish, or deploy to any remote
- Add features not in the request

### Always:
- Explain what you are about to do before doing it
- Make the smallest change that solves the problem
- Ask when intent is ambiguous — do not guess
- Run lint, type-check, and tests after changes; fix failures before claiming done
- Keep the UI extremely simple — the primary user has limited tech experience

### Security — Non-Negotiable:
- Never hardcode API keys or secrets — use .env
- .env must be in .gitignore before the first commit
- Never commit .env

## Coding Style
- Indentation: 2 spaces
- Modules: ES modules (import/export)
- Async: async/await
- Naming: descriptive; single letters only for loop counters

## Key Files
- PRD.md — what we're building and why (source of truth)
- spec/plan.md — technical architecture and implementation order
- SECURITY.md — security rules

## Definition of Done
A task is done when:
1. Behavior matches the request
2. No console or terminal errors
3. /review passes
4. Tests pass (if any exist)
5. Changes committed via /commit

---

## Autonomous Build Rules

### Before you pick up a task
1. Read PRD.md to understand what this project is.
2. Read spec/plan.md for the current implementation plan.
3. Read PROGRESS.md to find the next unchecked task.

### While you work
- Implement one task at a time. Do not skip ahead.
- Write small, focused commits with clear messages.
- Run `npm run pre-commit` before every commit. If it fails, fix the issue before trying again.
- Update PROGRESS.md as you complete each task.

### Hard rules — do not bypass
- NEVER commit code that fails tests, linting, or type-checking.
- NEVER skip the pre-commit check with `--no-verify` or similar.
- NEVER commit anything that looks like a secret (API keys, passwords, tokens).
- NEVER deploy to production without explicit approval from me.
- NEVER install packages without asking me first.

### When to stop and ask
- The task requires a design or UX judgment call.
- You would need to change the architecture to finish the task.
- The task is out of scope for PRD.md or spec/plan.md.
- Something feels unsafe or irreversible.
- A test keeps failing after 2–3 honest attempts to fix it.
- You are unsure which of two approaches to take.

### Definition of done (autonomous)
- [ ] The feature behaves as described in PRD.md.
- [ ] All tests pass (`npm test`).
- [ ] Type-check passes (`npm run type-check`).
- [ ] Lint passes (`npm run lint`).
- [ ] No console errors in the browser.
- [ ] PROGRESS.md is updated to reflect completion.
