# Coastal Threat Alert System Plan

## Overview

A real-time coastal threat alert system and Command Center dashboard. Built with a Next.js frontend, Convex for reactive real-time state, BetterAuth for authentication, and Shadcn for UI components and maps. It will process 10-second updates from a FastAPI ML model, render alerts via map clustering, trigger automated notifications (Email/SMS/In-App) when threat thresholds are exceeded, and retain data via a 24H raw / 7D rollup strategy. The system will employ a "Nautical Minimalist" visual theme, prioritizing accessibility and oceanic vibes while reserving red strictly for danger.

## Project Type

**WEB** (Next.js, Convex, BetterAuth)

## Success Criteria

1. Web application parses incoming FastAPI 10-sec tick data correctly into Convex.
2. Real-time Leaflet map clustering handles 1000s of data points interactively without lag.
3. Automated notifications (Email/SMS/In-App) are triggered and delivered reliably when high-threat data is ingested.
4. Convex scheduled CRON correctly aggregates older 10s tick data into hourly blocks.
5. BetterAuth manages user sessions and connects correctly to Convex queries.
6. Nautical Minimalist theme is strictly enforced (deep ocean blues, seafoam, with crimson for danger).

## Tech Stack

- **Frontend Framework**: Next.js App Router (React, Tailwind CSS v4)
- **UI Components**: Shadcn UI (accessible, radix-based)
- **Map Visualization**: React-Leaflet (clustering with dynamic threshold markers)
- **Database & Real-time Sync**: Convex (WebSocket reactive state)
- **Authentication**: BetterAuth (framework agnostic, connects smoothly to Convex)
- **Backend ML Ingestion**: Convex HTTP Actions (receives data from FastAPI models)
- **Notification Services**: Resend (Emails) / Twilio (SMS) / Shadcn Sonner (In-App Toasts)

## File Structure

```text
/
├── app/                        # Next.js App Router pages
│   ├── (auth)/                 # Login & Registration
│   ├── dashboard/              # Role-specific dashboard views
│   ├── globals.css             # Tailwind v4 Nautical theme
│   └── layout.tsx
├── components/                 # React UI Components
│   ├── map/                    # Leaflet map & clustering
│   └── ui/                     # Shadcn components
├── convex/                     # Backend Logic & Scheme
│   ├── schema.ts               # Database definitions (Users, Threats)
│   ├── auth.ts                 # BetterAuth config & methods
│   ├── ingestion.ts            # HTTP actions to receive FastAPI JSON
│   ├── queries.ts              # Map data & dashboard metrics
│   ├── notifications.ts        # Threat alert triggering logic
│   └── cron.ts                 # 24H/7D Data rollup jobs
├── hooks/                      # Custom hooks (e.g. useRealtimeMap)
└── docs/                       # Project Documentation
```

## Task Breakdown

### 1. Repository Setup & Auth Base

- **task_id**: `init-auth`
- **name**: Initialize Next.js with Convex and BetterAuth
- **agent**: `frontend-specialist`
- **skills**: `app-builder`, `clean-code`
- **priority**: P0
- **dependencies**: None
- **INPUT**: Clean codebase
- **OUTPUT**: Next.js scaffold with Convex connected and BetterAuth endpoints configured.
- **VERIFY**: User can sign up, log in, and see their role via Convex query.

### 2. Database Schema & ML Ingestion Action

- **task_id**: `db-schema`
- **name**: Create Convex Schema and HTTP Post Action
- **agent**: `backend-specialist`
- **skills**: `database-design`, `api-patterns`
- **priority**: P1
- **dependencies**: `init-auth`
- **INPUT**: Example ML JSON schema
- **OUTPUT**: `schema.ts` defining user roles + sensor data. `ingestion.ts` HTTP Action to receive POST.
- **VERIFY**: Executing a POST with dummyJSON from terminal saves a row in Convex DB.

### 3. Nautical Minimalist Theme

- **task_id**: `ui-theme`
- **name**: Build Theme Core & Shadcn Shell
- **agent**: `frontend-specialist`
- **skills**: `frontend-design`, `tailwind-patterns`
- **priority**: P1
- **dependencies**: `init-auth`
- **INPUT**: Nautical Minimalist palette request
- **OUTPUT**: Configured globals.css with oceanic tokens, responsive shell layout.
- **VERIFY**: No purple/violet hex codes present in CSS. Base Shadcn components match theme.

### 4. Real-time Map Clustering

- **task_id**: `map-cluster`
- **name**: Implement React-Leaflet Live Map
- **agent**: `frontend-specialist`
- **skills**: `performance-profiling`, `frontend-design`
- **priority**: P2
- **dependencies**: `db-schema`, `ui-theme`
- **INPUT**: Live threat queries from Convex
- **OUTPUT**: Map component rendering clustered markers with color codes based on threat levels.
- **VERIFY**: Injecting new readings via FastAPI dummy script updates clusters instantly without page reload.

### 5. Role-based Dashboard Views

- **task_id**: `dashboard-views`
- **name**: Build Command Center UI
- **agent**: `frontend-specialist`
- **skills**: `frontend-design`, `clean-code`
- **priority**: P2
- **dependencies**: `map-cluster`
- **INPUT**: BetterAuth role state
- **OUTPUT**: Public (map read-only), Gov (map + history graphs), Admin (node management) views.
- **VERIFY**: Switching test users via DB changes the accessible dashboard pages and sidebar links.

### 6. Cron Retention Jobs

- **task_id**: `cron-retention`
- **name**: 24H Raw / 7D Rollup Implementation
- **agent**: `backend-specialist`
- **skills**: `database-design`, `nodejs-best-practices`
- **priority**: P3
- **dependencies**: `db-schema`
- **INPUT**: Raw 10s dummy data in DB
- **OUTPUT**: Scheduled `cron.ts` that compresses `[T-24h to T-48h]` data into hourly averages and deletes raw ticks.
- **VERIFY**: Manual trigger of the cron job reduces database row count accurately.

### 7. Real-time Notification System

- **task_id**: `notification-alerts`
- **name**: Implement Threat Alert Notifications
- **agent**: `backend-specialist`
- **skills**: `api-patterns`
- **priority**: P2
- **dependencies**: `db-schema`, `dashboard-views`
- **INPUT**: Threat thresholds and user notification preferences
- **OUTPUT**: Convex actions that evaluate incoming data against thresholds and trigger external (Email/SMS) and in-app (Toast) notifications.
- **VERIFY**: Pushing a dummy 8.0+ threat rating immediately sends an email and triggers an in-app toast for subscribed users.

## Phase X: Verification

- [ ] Run `python .agent/scripts/verify_all.py . --url http://localhost:3000`
- [ ] NPM build output validates without Type/Lint errors
- [ ] No purple/violet hex codes found inside the Tailwind config
- [ ] Security Scan (OWASP) passes
- [ ] Map performance remains stable under simulated load
