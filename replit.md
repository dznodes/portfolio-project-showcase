# Joseph Dwyer — Portfolio Project Showcase

Personal portfolio website for Joseph Dwyer (`josephdwyer.me`) featuring selected web applications, V1 prototypes, essays from The Newsletter, and the interactive AI Site Selection Studio hosted live as a featured project.

## Run & Operate

- `pnpm --filter @workspace/portfolio run dev` — run the portfolio web app (managed via Replit workflow `artifacts/portfolio: web`)
- `pnpm --filter @workspace/portfolio run typecheck` — typecheck the portfolio app
- `pnpm run typecheck` — full typecheck across all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React, Vite, Tailwind CSS, Framer Motion, Wouter
- Hosted Interactive Project: Pool Hall Site Map (Leaflet, custom GeoJSON counties/roads, St. Augustine ZIP demographic dataset)

## Where things live

- `artifacts/portfolio/src/pages/home.tsx` — Portfolio homepage (Hero, About + UX Margin Log, Featured Projects including AI Site Selection Studio, The Newsletter, Contact)
- `artifacts/portfolio/src/pages/pool-hall-map.tsx` — Dedicated interactive viewer route (`/projects/pool-hall-site-map`) with back navigation and fullscreen launch
- `artifacts/portfolio/public/projects/pool-hall-site-map/` — Self-contained Pool Hall Site Map web files (`index.html`, `style.css`, `app.js`, `data.js`)
- `artifacts/portfolio/public/images/` — Portrait and project thumbnails

## Product

- Showcases 7 live web products: Ospri, Pool Hall Site Map, PagePlayer, PolicyNuts, WebRingo, IP Color Mapper, and BookLens
- Hosts the interactive Pool Hall Site Map live at `/projects/pool-hall-site-map` and standalone at `/projects/pool-hall-site-map/index.html`
