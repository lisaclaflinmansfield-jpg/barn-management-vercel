# Build Progress — Barn Management App

_Updated: 2026-06-08_

## Phase 1: Foundation
- [ ] Step 1: Initialize Next.js + Tailwind + Supabase, deploy skeleton to Vercel
  - [x] Next.js 16 + Tailwind v4 + TypeScript initialized
  - [x] Supabase packages installed (`@supabase/supabase-js`, `@supabase/ssr`)
  - [x] Supabase browser + server client utilities created (`src/lib/supabase/`)
  - [x] Skeleton home page — lint, type-check, build all pass
  - [ ] **Needs you:** Connect repo to Vercel and deploy (requires your Vercel account)
- [ ] Step 2: Set up Supabase tables, auth, and RLS security policies
- [ ] Step 3: Build login page and protected routes (trainer session)
- [ ] Step 4: Build client + horse management (CRUD pages)

## Phase 2: Core Features
- [ ] Step 5: Build daily service logging (most important screen)
- [ ] Step 6: Build monthly invoice PDF generation (react-pdf, download button)

## Phase 3: Groom & Supply
- [ ] Step 7: Build groom management — groom CRUD + daily task assignment UI
- [ ] Step 8: Wire Resend — send daily task email to each groom automatically
- [ ] Step 9: Build supply tracking — inventory view + update form

## Phase 4: Polish & Launch
- [ ] Step 10: Build dashboard — today's summary, monthly total, low stock alerts
- [ ] Step 11: Mobile optimization pass — test all screens at 375px and 390px
- [ ] Step 12: End-to-end testing + Vercel production deploy + trainer sign-off

## Notes
- Deadline: August 1, 2026
- Primary user is low-tech — keep UI extremely simple
- Steps 1–6 (Foundation + Core Features) are non-negotiable for v1
- Steps 7–9 (Groom email + supply tracking) can slip to v1.1 if timeline is tight
- v2 will add client portal + Stripe payments (architecture supports this from day one)
