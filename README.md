# Forge — Smart Timetable

> **Speak. Scan. Forge Your Day.**

Forge is an intelligent, personalized AI Smart Timetable app and responsive website that turns chaotic schedules into a stable, life-aligned daily/weekly/monthly rhythm.

## Features

- 📅 **Interactive Calendar** — weekly grid with color-coded events, day selector, drag navigation
- 🏠 **Home Dashboard** — energy meter, today's events, quick stats, AI generate card
- 🎙️ **Voice Input** — record or upload voice notes, simulated transcription
- 📷 **Document Scanner** — drag-and-drop upload for images, PDFs, XLSX, DOCX
- ✏️ **Manual Entry** — full event form with recurrence, day checkboxes, all-day toggle
- 🎯 **Priority Setup** — drag-to-reorder subjects with priority slider (1–10)
- ⚡ **AI Timetable Generator** — 3 optimized weekly versions (Balanced Energy, Intense Focus, Deep Work)
- 📆 **Day Detail View** — chronological timeline with auto-inserted buffers
- ⚙️ **Settings** — dark/light mode, accent color, Do Not Disturb, export (PDF/XLSX/Word)

## Tech Stack

- Pure HTML5 + CSS3 (CSS custom properties, animations)
- Vanilla JavaScript (no dependencies)
- Mobile-first, fully responsive
- Dark mode by default (toggleable)
- AI Scheduler Endpoint placeholder: `/api/ai/generate-timetable` (Dify / Langflow)

## Getting Started

Open `index.html` in any modern browser — no build step required.

```bash
# Or serve locally:
npx serve .
# Then visit http://localhost:3000
```

## Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| Primary | `#0A84FF` | Buttons, highlights, calendar |
| Accent | `#34C759` | Success, low priority |
| Warning | `#FF9F0A` | Meals, medium priority |
| Danger | `#FF375F` | High priority, current time |
| Background (dark) | `#1C1C1E` | Main background |
| Background (light) | `#F8F9FA` | Light mode |

## Screens

1. **Onboarding / Splash** — Logo, tagline, quick start buttons
2. **Home Dashboard** — Today overview, energy meter, stats, generate card
3. **Main Calendar View** — Weekly grid, day selector, mode toggle (Baseline ↔ AI)
4. **Input Methods** — Voice recorder, document upload, manual form
5. **Priority Setup** — Drag-to-reorder with sliders and score
6. **AI Scheduler Result** — 3 version cards with stats, rationale, preview calendar
7. **Single Day View** — Timeline with auto-inserted buffers and travel
8. **Settings** — Theme, accent, focus mode, export options
