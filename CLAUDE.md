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
