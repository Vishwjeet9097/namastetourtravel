# King Travel Landing Page

A responsive React, Tailwind CSS, Framer Motion, and Three.js landing page for **King Travel**.

## Setup & Development

```bash
npm install
npm run dev
```

Open the local dev URL (port `3000`) to preview the site.

## Production Build

```bash
npm run build
npm run preview
```

## Customizing Copy & Images

- **Tours & Photography**: Edit `src/data/tours.ts` (titles, prices, durations, departures, itineraries, coordinates, and image paths). Generated images live in `src/assets/images/`.
- **Services**: Edit `src/data/services.ts` for the 6 service cards.
- **Navigation & Contact Info**: Edit `src/data/navLinks.ts` for TopBar address, hours, hotline, and dropdown items.
- **Footer Links**: Edit `src/data/footerLinks.ts`.
- **Stats**: Edit `src/data/stats.ts`.
- **Design Tokens**: Edit the `@theme` block inside `src/index.css`.

## Interactive 3D Destination Globe

The **Explore Our Destinations in 3D** section (`src/components/sections/InteractiveGlobe3D.tsx`) runs a procedural Three.js scene (`src/three/`) with composite 3D airplane, cruise ship, lighthouse hub, and destination beacon models flying along great-circle arcs departing Ho Chi Minh City. Press `H` to collapse/show the bottom dock or click **Fullscreen 3D View** for an immersive explorer.

## Deployment (Vercel / Netlify)

- **Vercel**: Connect the repository, framework preset `Vite`, build command `npm run build`, output directory `dist`.
- **Netlify**: Set build command to `npm run build` and publish directory to `dist`.
