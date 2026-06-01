# spec/plan.md — Barn Management App

## Current Status
Starting from scratch. Project initialized, not yet built.

## Goal for This Milestone
Ship a working barn management web app by August 1, 2026. Core deliverables: daily service logging, PDF invoice generation, groom email task lists, supply tracking. Single-user (trainer) with no client portal in v1.

## Architecture
Next.js (App Router) on Vercel. Supabase for Postgres database and authentication. Server Actions for data mutations. Resend for groom email delivery. react-pdf for invoice PDF generation. Tailwind CSS for styling. No separate backend — all API logic in Next.js route handlers and server actions.

**v2 note:** Database and Supabase RLS policies are designed from day one to support multi-role auth (trainer + client) so the v2 client portal requires no migration.

## Database Schema

**clients** — horse owners and lesson students
- id, name, email, phone, active, created_at

**horses** — horses at the barn
- id, name, client_id (→ clients), active, created_at

**services** — daily service log (core billing table)
- id, date, client_id (→ clients), horse_id (→ horses), category (lesson | training_ride | lunge | tack_up | other), amount, notes, created_at

**grooms** — barn staff who care for horses
- id, name, email, active, created_at

**groom_tasks** — daily task assignments per groom
- id, date, groom_id (→ grooms), horse_id (→ horses), task_type, notes, created_at

**supplies** — inventory items
- id, name, unit (bales | bags | lbs | other), quantity, low_stock_threshold, updated_at

## Page Structure
- `/` — dashboard: today's service count, monthly revenue, low stock alerts
- `/services` — daily log: add a service, view/edit today's entries
- `/services/[date]` — log for a specific past date
- `/invoices` — select client + month → generate and download PDF
- `/clients` — manage client list (add, edit, deactivate)
- `/horses` — manage horse list (add, edit, link to client)
- `/grooms` — manage groom list + assign daily tasks
- `/grooms/tasks` — today's task assignments, send email button
- `/supplies` — inventory view + update quantities
- `/settings` — trainer profile, default service prices

## Implementation Order
1. Initialize Next.js + Tailwind + Supabase, deploy skeleton to Vercel
2. Set up Supabase: create all tables, enable Auth, configure RLS policies (with v2 multi-role in mind)
3. Build auth: login page, protected routes, trainer session
4. Build client + horse management (CRUD pages)
5. **Build daily service logging** — most important screen, core of the app
6. **Build monthly invoice PDF** — react-pdf, per-client download button
7. Build groom management: groom CRUD + daily task assignment UI
8. Wire Resend: send daily task email to each groom automatically
9. Build supply tracking: inventory view + update form
10. Build dashboard: today's summary, monthly total, low stock alerts
11. Mobile optimization pass — test every screen at 375px and 390px
12. End-to-end testing + Vercel production deploy + trainer sign-off

## Known Risks
- **PDF formatting:** react-pdf has a learning curve. Mitigation: use a simple table layout, test invoice early in step 6.
- **Resend email delivery:** Free tier limits. Mitigation: test with real email addresses in development before launch.
- **Trainer adoption:** Low-tech user. Mitigation: test with actual trainer before declaring done — not just technical testing.
- **Timeline:** 2 months is tight for full scope. Mitigation: steps 1–6 (service logging + invoices) are non-negotiable. Groom email and supply tracking can slip to v1.1 if needed.

## Definition of Done
- [ ] Mobile-optimized — tested at 375px (iPhone SE) and 390px (iPhone 14), no horizontal scroll
- [ ] No console errors — browser console clean across all pages
- [ ] Full flow verified — log service → generate invoice → download PDF, all without errors
- [ ] Real data only — all totals match underlying database records
- [ ] Auth enforced — protected routes block logged-out users
- [ ] No secrets in repo — .env gitignored, verified with git log check
- [ ] Groom email tested — at least one real delivery confirmed via Resend dashboard
- [ ] Deployed — live Vercel URL with no build errors
- [ ] Trainer sign-off — non-technical user completes core flow without assistance
