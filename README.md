# Fandy Ahmad Febrian — Portfolio

Personal portfolio website built with Next.js, React, TypeScript, and Three.js.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4
- **3D & Animations:** Three.js, AOS (Animate On Scroll)
- **Icons:** Simple Icons

## Project Structure

```text
├── app/
│   ├── components/     # Reusable UI & 3D lanyard components
│   ├── contact/        # Contact page
│   ├── projects/       # Projects listing and detail pages
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx        # Main landing page
├── lib/
│   └── portfolio-data.ts
└── public/
    └── assets/         # Optimized images for about, certificates, lanyard, and projects
```

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
