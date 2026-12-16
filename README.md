# TEDx KKW — Ideas Worth Spreading

Official university event website for **TEDx KKW**, built with a minimalist editorial black-and-white aesthetic and TEDx red (`#E62B1E`) accents.

**Live Site:** https://tedxkkw.vercel.app  
**Repository:** https://github.com/kunalgite123/TEDXKKW

---

## Overview

**TEDx KKW** is an independently organized university TED event at **KKW Campus Auditorium, Nashik** (`February 20, 2027`). This web application showcases the event's speakers, full-day schedule, live countdown, sponsors, visual archive, and seat registration flow in a responsive, accessible single-page experience.

## Key Features

- **Responsive Editorial Navbar:** Active-section scroll highlighting, smooth anchor navigation, registration trigger, and accessible mobile drawer.
- **Hero & About Sections:** Bold editorial typography (`IDEAS WORTH SPREADING.`), event date/venue metadata, and concise overview metrics (`06 Speakers`, `18 Minutes Per Talk`, `500 Auditorium Seats`).
- **Speakers Lineup:** 6 speaker cards with custom monochrome studio portraits, hover transitions, and an interactive speaker bio modal.
- **Interactive Event Schedule:** Filterable timeline (`All`, `Morning`, `Afternoon`) covering check-in, keynotes, makers salon, and closing dialogue.
- **Live Countdown Timer:** Real-time countdown (`Days`, `Hours`, `Minutes`, `Seconds`) to event doors opening.
- **Sponsors & Partners:** Structured partner tiers with crisp geometric SVG marks.
- **Photo Gallery & Lightbox:** Asymmetric responsive photo grid with keyboard-navigable lightbox (`Escape`, `ArrowLeft`, `ArrowRight`).
- **Pass Registration Modal:** Interactive pass-tier selection, form validation, and instant E-Pass preview.

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Fonts:** Space Grotesk, Instrument Serif, DM Sans, JetBrains Mono
- **Deployment:** Vercel

## Project Structure

```text
src/
├── assets/images/        # Hero, speaker portraits, and gallery photography
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Speakers.jsx
│   ├── Schedule.jsx
│   ├── Countdown.jsx
│   ├── Sponsors.jsx
│   ├── Gallery.jsx
│   ├── Footer.jsx
│   ├── RegistrationModal.jsx
│   └── Reveal.jsx
├── data/
│   └── eventData.js      # Centralized event metadata, speakers, schedule, sponsors, gallery
├── App.jsx
├── main.jsx
└── index.css
```

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

*This independent TEDx event is operated under license from TED.*
