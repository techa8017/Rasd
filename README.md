# 360° Media Intelligence – Dashboard Demo
Front-end only (React + TypeScript + Tailwind + Recharts). No backend, no API calls. Data is simulated and fictional.

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # type-check + production build

## Where things are
- `src/data.ts` – the single mock-data file (items, topics, alerts, claims, themes, video). All numbers on every screen are computed from `ITEMS`, so they always match. Storyline: customs-fee volume `CV`, official statement day `OFFICIAL_DAY`.
- `src/App.tsx` – layout (sidebar, top bar, language/theme toggles) and the 7 screens.
- App name: `APP_NAME` in `data.ts`.

## Not included in this version
Timeline slider on Topic Detail, date/source/media-type/stance filter chips (topic + sentiment + search work), per-screen skeletons beyond a short load placeholder.
