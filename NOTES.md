# Reconcile — Prototype Notes

**Built:** May 2026  
**Builder:** Cody (subagent)  
**Status:** Prototype / proof of concept

---

## What Was Built

A mobile-first web prototype for a Catholic confession companion app called **Reconcile**.

### Screens

1. **Home** — Displays time elapsed since last confession in large type (gold serif). Single CTA: "I just went to confession" (tap to record, with a confirm step to avoid accidental taps). Secondary CTA to "Prepare for confession". Shows a scrolling history of past confessions below.

2. **Examination of Conscience** — Two modes toggled by a segmented control:
   - **Quick** — 4 categories (Toward God, Toward others, Chastity, Interior life), accordion expand/collapse
   - **Ten Commandments** — All 10 commandments with 3-5 specific questions each, accordion expand

3. **Act of Contrition** — Three versions (Traditional, Contemporary, Brief) toggled by pill buttons. Full prayer text in large serif type. Brief note on context.

4. **Settings** — Reminder interval selector (Weekly / Every 2 weeks / Monthly / Custom days). Data panel showing confession count, local-only storage. Clear all data with double-tap confirmation.

### Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS (config used for color system reference; styling done via inline styles for maximum design control)
- Google Fonts: Lora (serif headings) + Inter (body)
- lucide-react for icons
- localStorage for all persistence — no backend

### Design

- Deep navy dark mode (`#080d1a` base)
- Gold accent (`#c9a96e`) for key elements
- Lora serif for headings and prayer text; Inter for UI
- Bottom navigation bar (Home / Examine / Contrition / Settings)
- Small cross motifs, no clip art, no stained glass
- Premium feel — think Calm/Headspace aesthetic applied to Catholic context

---

## How to Run

```bash
cd /home/phil/.openclaw/workspace/projects/confession-app
PORT=3001 npm run dev
```

App runs at: **http://localhost:3001**

View on phone: open the Network URL shown in the terminal (e.g. `http://192.168.1.x:3001`) on your phone while on the same WiFi.

---

## What's Missing for a Real Mobile App

### Critical for v1
- **Push notifications** — this prototype has the reminder interval UI but no actual notification delivery. Requires either:
  - Native iOS app (Swift/React Native) with APNs
  - Or a PWA with Web Push API (works on Android, limited on iOS)
- **iOS installability** — needs `manifest.json`, splash screens, and home-screen icon to be a proper PWA
- **Haptic feedback** — the "I just went to confession" tap should trigger a haptic response on mobile

### Nice to Have
- **Notes per confession** — the storage layer already supports optional notes, just not exposed in the UI
- **Find confession near me** — needs a data source for parish schedules; no clean API exists (hardest feature)
- **Vocation-based examination** — married / single / parent variants (research noted this as differentiator vs. competitors)
- **Offline-first** — service worker for full offline support
- **App Store submission** — requires Apple developer account ($99/yr), icon set, screenshots, metadata

### Design Polish
- Animated number counting on the "days since" display
- Transition animations between screens
- Loading states

### Business
- Monetization model not yet decided (free / one-time / subscription)
- App name "Reconcile" is a placeholder — needs trademark check
- Privacy policy required for App Store

---

## Repo

https://github.com/driftwood1324/confession-app
