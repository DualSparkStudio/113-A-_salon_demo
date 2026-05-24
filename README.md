# Lumière Salon — Luxury Beauty Website

A premium, fully responsive salon website built with React, Vite, Tailwind CSS, Framer Motion, and React Router.

## Features

- **Core sections:** Hero, Services, About, Gallery, Testimonials, Offer Banner, Booking, Footer
- **Luxury UI:** Dark theme, gold/cream accents, glassmorphism, cinematic layouts
- **Animations:** Framer Motion scroll reveals, parallax hero, stagger effects, hover interactions
- **Enhanced features:**
  - AI stylist recommendation quiz
  - Before/After transformation slider
  - Membership plans
  - Luxury product boutique
  - Instagram reels grid
  - Branches map with directions
  - AI chatbot concierge
- **UX extras:** Scroll progress bar, WhatsApp button, sticky mobile booking CTA, lazy-loaded images, skeleton loaders

## Tech Stack

- React 19 + Vite 8
- Tailwind CSS 4
- Framer Motion
- React Router
- Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── features/     # AI, slider, membership, products, etc.
│   ├── layout/       # Navbar, Footer, scroll progress, FABs
│   ├── sections/     # Hero, Services, About, Gallery, etc.
│   └── ui/           # Button, LazyImage, SectionHeading, etc.
├── data/             # Site content & configuration
├── hooks/            # useScrollPosition, useInView
├── pages/            # Home page
├── App.jsx
└── main.jsx
```
