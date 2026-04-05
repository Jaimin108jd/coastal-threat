# Coastal Threat Alert System — Full Rebuild Plan

## Overview

**What:** Complete rebuild of the Coastal Threat Alert System — a life-saving predictive coastal hazard platform.
**Why:** Current frontend is a minimal prototype (redirect to dashboard + basic HUD map). This rebuild creates a production-grade, public-facing landing page + authenticated dashboard + settings system.
**Project Type:** WEB (Next.js + Convex + BetterAuth)

### What Changes

1. **Remove** all existing frontend routes and rebuild from scratch
2. **Keep** entire Convex backend intact (schema, ingestion, sensors, retention, crons, notifications, auth)
3. **Add** Discord OAuth provider to existing BetterAuth setup (already configured in `convex/auth.ts`)
4. **Build** public landing page, authenticated dashboard, and settings page
5. **Add** AI chatbot UI placeholder, live data ticker, risk timeline controls

### What Stays

- `convex/` — All backend files untouched (schema, sensors, threats, rollups, ingestion, retention, crons, notifications, auth, http)
- `lib/auth-client.ts` — BetterAuth client
- `lib/providers.tsx` — ConvexBetterAuth provider
- `app/globals.css` — Nautical Minimalist OKLCH theme (will be enhanced)
- `app/layout.tsx` — Root layout (will be updated)
- `components/ui/` — shadcn components (badge, button, card, input, sonner, table)

---

## Success Criteria

| #   | Criteria                                                    | Measurable                                       |
| --- | ----------------------------------------------------------- | ------------------------------------------------ |
| 1   | Landing page loads at `/` without auth                      | Visual + functional                              |
| 2   | Interactive map preview with risk radiuses shown on landing | Map renders with sample data                     |
| 3   | Discord + Email/Password login works via BetterAuth         | Can sign in/sign out                             |
| 4   | Authenticated dashboard at `/dashboard` with full HUD       | Map + panels render                              |
| 5   | Timeline slider scrubs risk evolution                       | Slider interacts with map                        |
| 6   | "WHY" explainability panel shows causation data             | Panel populates from sensor data                 |
| 7   | Settings page at `/dashboard/settings`                      | Role, locations, thresholds configurable         |
| 8   | AI chatbot UI placeholder visible                           | Widget opens/closes, shows placeholder responses |
| 9   | Live data ticker on landing page                            | Scrolling banner with comparison strings         |
| 10  | `npm run build` passes cleanly                              | Zero errors                                      |

---

## Tech Stack

| Layer             | Technology                             | Rationale                                                 |
| ----------------- | -------------------------------------- | --------------------------------------------------------- |
| **Framework**     | Next.js 16 (App Router)                | Already in use, latest stable                             |
| **Backend**       | Convex                                 | Already in use, real-time subscriptions                   |
| **Auth**          | BetterAuth + `@convex-dev/better-auth` | Already configured with Discord + Google + Email/Password |
| **Styling**       | Tailwind CSS v4 + OKLCH                | Already configured, Nautical Minimalist theme             |
| **UI Components** | shadcn/ui (already installed)          | Already in project                                        |
| **Map**           | React Leaflet + Leaflet                | Already integrated, free, no API key needed               |
| **Notifications** | Sonner (toast)                         | Already installed                                         |
| **Fonts**         | Geist + Geist Mono                     | Already loaded, perfect for Command Center vibe           |
| **Icons**         | Lucide React                           | Already installed                                         |

---

## File Structure (Post-Rebuild)

```
app/
├── globals.css                    [MODIFY] Enhanced with animations + new tokens
├── layout.tsx                     [MODIFY] Add ThemeProvider, keep Providers
├── page.tsx                       [REWRITE] Landing page (public)
├── (auth)/
│   ├── login/page.tsx             [NEW] Login page with Discord OAuth + Email
│   └── layout.tsx                 [NEW] Auth layout (centered, no sidebar)
├── dashboard/
│   ├── layout.tsx                 [REWRITE] HUD sidebar with auth guard
│   ├── page.tsx                   [REWRITE] Full command center dashboard
│   ├── history/page.tsx           [REWRITE] Risk timeline log
│   └── settings/page.tsx          [REWRITE] User preferences & alert config

components/
├── landing/
│   ├── hero-map.tsx               [NEW] Interactive map preview for landing
│   ├── data-ticker.tsx            [NEW] Live scrolling data comparison banner
│   ├── value-cards.tsx            [NEW] Priority routing explanation cards
│   └── chatbot-teaser.tsx         [NEW] Mini chat widget (placeholder)
├── dashboard/
│   ├── risk-timeline.tsx          [NEW] Timeline slider for risk evolution
│   ├── why-engine.tsx             [NEW] Causation/explainability panel
│   ├── threat-feed.tsx            [NEW] Historical alert feed
│   └── stats-hud.tsx              [NEW] Live stats overlay cards
├── auth/
│   ├── login-form.tsx             [NEW] Discord + Email login form
│   └── auth-guard.tsx             [NEW] Client-side auth protection
├── chat/
│   └── chat-widget.tsx            [NEW] Floating AI chatbot widget
├── map/
│   ├── live-map.tsx               [KEEP] Dynamic import wrapper
│   ├── map-component.tsx          [MODIFY] Add heatmap polygons, risk radiuses
│   └── threat-subscriber.tsx      [KEEP] Real-time toast alerts
├── ui/                            [KEEP] All existing shadcn components
│   ├── badge.tsx
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── sonner.tsx
│   ├── table.tsx
│   ├── dialog.tsx                 [NEW] For modals
│   ├── slider.tsx                 [NEW] For timeline control
│   ├── tabs.tsx                   [NEW] For settings sections
│   ├── label.tsx                  [NEW] For form fields
│   └── select.tsx                 [NEW] For role selection

lib/
├── auth-client.ts                 [KEEP] BetterAuth client
├── providers.tsx                  [MODIFY] Add ThemeProvider wrapper
└── utils.ts                       [KEEP]
```

---

## Task Breakdown

### Phase 1: Foundation & Auth (P0)

#### Task 1.1: Add Required shadcn Components

- **Agent:** `frontend-specialist`
- **Skills:** `tailwind-patterns`
- **INPUT:** Current project with badge, button, card, input, sonner, table
- **OUTPUT:** Add dialog, slider, tabs, label, select, separator, avatar, dropdown-menu, sheet
- **VERIFY:** `npx shadcn add` completes without errors
- **Priority:** P0 (Blocker for all UI)

#### Task 1.2: Update Auth Client for Discord Flow

- **Agent:** `frontend-specialist`
- **Skills:** `clean-code`
- **INPUT:** `lib/auth-client.ts` — currently has basic BetterAuth client
- **OUTPUT:** Add `signIn.social({ provider: "discord" })` helpers and sign-out helpers
- **VERIFY:** Auth client exports `signIn`, `signUp`, `signOut` methods
- **Priority:** P0

#### Task 1.3: Build Auth Pages

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `clean-code`
- **INPUT:** BetterAuth integration
- **OUTPUT:** `app/(auth)/login/page.tsx` with Discord OAuth button + Email/Password form matching Nautical Minimalist theme. `app/(auth)/layout.tsx` for centered auth layout.
- **VERIFY:** Login page renders, Discord button triggers OAuth redirect, email form submits
- **Priority:** P0

#### Task 1.4: Build Auth Guard Component

- **Agent:** `frontend-specialist`
- **Skills:** `clean-code`
- **INPUT:** `lib/auth-client.ts`
- **OUTPUT:** `components/auth/auth-guard.tsx` that redirects unauthenticated users from `/dashboard/*` to `/login`
- **VERIFY:** Unauthenticated access to `/dashboard` redirects to login
- **Priority:** P0

---

### Phase 2: Landing Page (P1)

#### Task 2.1: Enhance globals.css

- **Agent:** `frontend-specialist`
- **Skills:** `tailwind-patterns`, `frontend-design`
- **INPUT:** Current OKLCH Nautical theme
- **OUTPUT:** Add animation keyframes (pulse-glow, slide-ticker, fade-in-up), custom utility classes for HUD effects, grain texture overlay
- **VERIFY:** CSS compiles, animations trigger
- **Priority:** P1

#### Task 2.2: Build Landing Page Hero with Interactive Map

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** Existing map-component.tsx, sensor data queries
- **OUTPUT:** `components/landing/hero-map.tsx` — Full-viewport dark map with glowing risk radius polygons. Overlaid with headline text and CTA.
- **VERIFY:** Map renders with sample threat zones, CTA links to login
- **Priority:** P1

#### Task 2.3: Build Live Data Ticker

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** Sensor data from Convex
- **OUTPUT:** `components/landing/data-ticker.tsx` — Scrolling horizontal banner with historical comparisons (auto-animating CSS)
- **VERIFY:** Ticker scrolls, shows data strings
- **Priority:** P1

#### Task 2.4: Build Value Proposition Cards

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** 3 user roles (Fisherfolk, Govt, NGO)
- **OUTPUT:** `components/landing/value-cards.tsx` — Three cards explaining priority routing with icons and role-based descriptions
- **VERIFY:** Cards render with correct content, hover effects work
- **Priority:** P1

#### Task 2.5: Build Chatbot Teaser Widget

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** Design spec for floating chat window
- **OUTPUT:** `components/chat/chat-widget.tsx` — Floating bottom-right chat bubble that expands to show a placeholder conversation. `components/landing/chatbot-teaser.tsx` — Landing page integration.
- **VERIFY:** Widget opens/closes, shows placeholder Q&A
- **Priority:** P1

#### Task 2.6: Assemble Landing Page

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `clean-code`
- **INPUT:** All landing components
- **OUTPUT:** `app/page.tsx` — Assembled landing page with Hero Map → Ticker → Value Cards → Auth CTA. Dark mode by default.
- **VERIFY:** Full landing page renders, all sections visible, scroll works
- **Priority:** P1

---

### Phase 3: Dashboard Rebuild (P2)

#### Task 3.1: Rebuild Dashboard Layout with Auth Guard

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `clean-code`
- **INPUT:** Existing sidebar layout
- **OUTPUT:** `app/dashboard/layout.tsx` — Protected layout with AuthGuard, responsive sidebar with HUD styling, user avatar dropdown
- **VERIFY:** Layout renders for authenticated users, redirects for others
- **Priority:** P2

#### Task 3.2: Build Stats HUD Overlay

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** Sensor data queries
- **OUTPUT:** `components/dashboard/stats-hud.tsx` — Floating stat cards showing active threats count, max risk level, monitored regions, wind speed
- **VERIFY:** Stats populate from Convex queries
- **Priority:** P2

#### Task 3.3: Build Risk Timeline Slider

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** Historical sensor data
- **OUTPUT:** `components/dashboard/risk-timeline.tsx` — Interactive slider that scrubs through 24-72h of threat data, updating map markers
- **VERIFY:** Slider changes map overlay based on time selection
- **Priority:** P2

#### Task 3.4: Build "WHY" Explainability Engine

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `clean-code`
- **INPUT:** Sensor data (wind, tide, pressure, cyclone prediction)
- **OUTPUT:** `components/dashboard/why-engine.tsx` — Panel explaining causation with data breakdown (wind speed, tide level, pressure, combined risk score)
- **VERIFY:** Panel populates when a threat zone is selected on map
- **Priority:** P2

#### Task 3.5: Build Threat Feed / Timeline Log

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** Threats table data
- **OUTPUT:** `components/dashboard/threat-feed.tsx` — Chronological feed of all alerts with severity badges, timestamps, locations
- **VERIFY:** Feed shows real-time threat entries from Convex subscription
- **Priority:** P2

#### Task 3.6: Assemble Main Dashboard Page

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `clean-code`
- **INPUT:** Map, Stats HUD, Timeline, WHY Engine, Threat Feed
- **OUTPUT:** `app/dashboard/page.tsx` — Full command center with map taking primary viewport, HUD overlays, bottom panels
- **VERIFY:** All panels render, interact with map, real-time updates work
- **Priority:** P2

#### Task 3.7: Rebuild History Page

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** Threats + rollups data
- **OUTPUT:** `app/dashboard/history/page.tsx` — Table view of historical alerts with filters, severity badges, pagination
- **VERIFY:** Table populates, filters work
- **Priority:** P2

---

### Phase 4: Settings & Preferences (P3)

#### Task 4.1: Add User Preferences Schema (Convex)

- **Agent:** `backend-specialist`
- **Skills:** `database-design`, `clean-code`
- **INPUT:** Current schema.ts
- **OUTPUT:** Add `userPreferences` table to schema: role, savedLocations, alertThreshold, smsEnabled, emailEnabled, phone, notifyEmail
- **VERIFY:** `npx convex dev` deploys schema without errors
- **Priority:** P3

#### Task 4.2: Add User Preferences Queries/Mutations

- **Agent:** `backend-specialist`
- **Skills:** `clean-code`
- **INPUT:** New userPreferences schema
- **OUTPUT:** `convex/userPreferences.ts` — getPreferences, updatePreferences, addSavedLocation, removeSavedLocation mutations
- **VERIFY:** Queries/mutations work via Convex dashboard
- **Priority:** P3

#### Task 4.3: Build Settings Page

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`, `clean-code`
- **INPUT:** User preferences queries
- **OUTPUT:** `app/dashboard/settings/page.tsx` — Tabbed interface: Profile & Role → Saved Locations (map click or search) → Alert Thresholds (slider) → Notification Channels (SMS/Email toggles)
- **VERIFY:** Settings save to Convex, persist across page reloads
- **Priority:** P3

---

### Phase 5: Polish & Integration (P3)

#### Task 5.1: Add Scroll Animations & Micro-interactions

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** All pages
- **OUTPUT:** Intersection Observer-based fade-in-up reveals, hover scale effects on cards, spring physics on interactive elements. `prefers-reduced-motion` support.
- **VERIFY:** Animations trigger on scroll, respect reduced motion
- **Priority:** P3

#### Task 5.2: Mobile Responsive Pass

- **Agent:** `frontend-specialist`
- **Skills:** `frontend-design`
- **INPUT:** All pages
- **OUTPUT:** Ensure landing, dashboard, settings all work on mobile. Sidebar collapses to bottom nav on mobile.
- **VERIFY:** Test at 375px, 768px, 1024px breakpoints
- **Priority:** P3

---

## Phase X: Verification

### Automated Tests

```bash
# 1. Build passes
npm run build

# 2. Lint passes
npm run lint

# 3. TypeScript strict mode
npx tsc --noEmit
```

### Manual Verification

1. **Landing Page** — Open `http://localhost:3000`, verify:
   - Map renders with dark tiles
   - Ticker scrolls
   - Value cards display
   - Chatbot widget opens/closes
   - Login CTA works

2. **Auth Flow** — Click "Login":
   - Discord OAuth button present
   - Email/Password form works
   - After login, redirected to `/dashboard`
   - Sign out returns to landing

3. **Dashboard** — At `/dashboard`:
   - Map renders with sensor markers
   - Stats HUD shows data
   - Timeline slider changes map state
   - WHY panel shows causation when marker clicked
   - Threat feed shows alerts

4. **Settings** — At `/dashboard/settings`:
   - Role selection persists
   - Location search works
   - Alert threshold slider saves
   - Notification toggles save

5. **Mobile** — Resize to 375px:
   - Landing page scrollable
   - Dashboard sidebar collapses
   - All interactions work on touch

---

## Implementation Order / Dependencies

```
Task 1.1 (shadcn components)
    ↓
Task 1.2 (Auth helpers) → Task 1.3 (Auth pages) → Task 1.4 (Auth guard)
    ↓
Task 2.1 (CSS enhancements)
    ↓
Task 2.2-2.5 (Landing components) → can run in PARALLEL
    ↓
Task 2.6 (Assemble landing)
    ↓
Task 3.1 (Dashboard layout)
    ↓
Task 3.2-3.5 (Dashboard components) → can run in PARALLEL
    ↓
Task 3.6 (Assemble dashboard)
    ↓
Task 3.7 (History page)
    ↓
Task 4.1 (Preferences schema) → Task 4.2 (Queries) → Task 4.3 (Settings page)
    ↓
Task 5.1-5.2 (Polish) → PARALLEL
    ↓
Phase X (Verification)
```

---

## Design Commitment

🎨 **DESIGN COMMITMENT: NAUTICAL COMMAND CENTER**

- **Topological Choice:** Full-viewport map as hero (NOT split layout). HUD elements are absolute-positioned overlays creating a military ops center feel. No traditional "sections" on the landing page — instead, the map IS the page, with floating panels.
- **Risk Factor:** Overlapping translucent panels over a live map. Information density is high — designed for professionals under pressure.
- **Geometry:** SHARP (0px-2px radius). Monospace typography dominant. Border-based hierarchy.
- **Palette:** Abyssal Blue `oklch(0.15 0.05 250)` + Electric Seafoam `oklch(0.75 0.15 180)` + Crimson Emergency `oklch(0.65 0.25 25)`. No purple.
- **Effects:** Pulse-glow on active threat indicators, animated ticker, spring-physics on interactive elements, grain texture on panels.
- **Cliché Liquidation:** No bento grid, no mesh gradient, no glassmorphism blur (using solid panels with borders instead), no 50/50 split hero.
