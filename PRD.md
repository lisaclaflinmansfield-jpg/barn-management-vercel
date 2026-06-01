# PRD — Barn Management App

## Overview
**What:** A web app that replaces a manual Google Sheets system for a horse trainer. Tracks daily services, generates monthly client invoices, manages groom daily task lists, and tracks supplies.
**Who:** A horse trainer with limited tech experience — trains horses, teaches riding lessons, manages grooms, and tracks supplies like grain, hay, and shavings.
**Why:** Daily service logging requires multiple manual steps. Month-end invoicing takes hours. Groom communication is manual. No supply tracking exists.
**Goal:** By August 1, 2026 — log a full day's services in under 5 minutes, grooms receive their daily task list by email automatically, and invoices generate in one click.

## Problem Statement
The trainer currently logs every service (lessons, training rides, lunges, tack-ups) in a Google Sheets spreadsheet — one row per service, manual dropdowns, manual totals. At month end, they calculate per-client totals and create invoices by hand. Groom daily tasks are communicated separately. There is no supply tracking.

## Target Users
- **Primary:** The horse trainer — logs daily services, manages grooms and supplies, generates invoices
- **Secondary:** Grooms — receive daily email task list (no login required)

## Core Features (MVP)

### Feature 1 — Daily Service Logging
Trainer selects client, horse, service type, and amount. One entry per service per day.
- [ ] Log a service in under 30 seconds using dropdowns
- [ ] Services: Lesson ($90), Training Ride ($75), Lunge ($50), Tack Up (variable)
- [ ] Date defaults to today, editable
- [ ] Entries viewable in a daily log

### Feature 2 — Monthly Invoice Generation
One-click PDF invoice per client for any selected month.
- [ ] PDF shows: client name, date, horse, service, amount per line, monthly total
- [ ] Downloads to trainer's computer for emailing to client

### Feature 3 — Groom Task Management
Trainer assigns horses and tasks to each groom. System emails each groom their daily list automatically.
- [ ] Tasks include: get horse ready, handwalk, administer medicine, bandage legs, custom tasks
- [ ] Daily email sent to each groom via Resend (free tier)
- [ ] Log shows which groom worked with which horse on which day

### Feature 4 — Supply Tracking
Trainer logs inventory (grain, hay, shavings, etc.) and sees current stock levels.
- [ ] Add/update supply quantities
- [ ] Supply types: grain, hay, shavings, plus custom items
- [ ] Current inventory visible at a glance
- [ ] Low stock alerts on dashboard

## Out of Scope — v1
- Client portal or online payments (deferred to v2 — see Future Versions below)
- Mobile app (responsive web is sufficient)
- Multiple barn locations
- Groom payroll or hours tracking
- Automated invoice emailing (trainer emails PDFs manually from their own email)

## Future Versions

### v2 — Premium Tier (optional add-on)
Trainers will be able to choose Basic (v1 features) or Premium at setup:
- **Client portal:** Clients log in to view their own service history and invoices
- **Online payments:** Clients pay invoices directly through the portal (Stripe)

The v1 database and auth are designed from day one to support this — no painful migration required.

## Tech Stack
- Frontend: Next.js + Tailwind CSS
- Database + Auth: Supabase
- Hosting: Vercel
- Email: Resend (free tier, ~100 emails/month)
- PDF generation: react-pdf

## Success Metrics
- [ ] Daily service entry takes under 5 minutes for a full day's work
- [ ] Monthly invoice generates in under 30 seconds per client
- [ ] Groom emails send automatically each day without trainer action
- [ ] Zero spreadsheet use after launch

## Done When
- [ ] Mobile-optimized — works at 375px width, all buttons tappable, no horizontal scroll
- [ ] No visible errors — browser console clean across all screens
- [ ] Full flow works — log services → generate invoice → download PDF without errors
- [ ] Real data — all totals match database records, no hardcoded placeholders
- [ ] Auth — trainer login required, protected routes block logged-out users
- [ ] No secrets in repo — .env gitignored, no API keys in code
- [ ] Groom emails confirmed — at least one real delivery verified via Resend dashboard
- [ ] Deployed to Vercel — live URL, no build errors
- [ ] Trainer sign-off — non-technical user completes core flow without help
