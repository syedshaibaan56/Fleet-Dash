# FleetDash frontend

React 18 + TypeScript + Vite + Tailwind, with Leaflet maps. Data is **simulated**; no backend is connected.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on port 5173 |
| `npm run build` | Typecheck, then production build to `dist/` |
| `npm run typecheck` | `tsc` for the app and for `bench/` |
| `npm test` | Node test runner (`test/*.test.ts`) |
| `npm run bench` | Telemetry benchmark (see `docs/PERFORMANCE.md`) |

## Environment variables

See `.env.example`. `VITE_MAP_TILE_URL` (tile provider; the default public OSM server is for development
only) and `VITE_DATA_MODE` (`simulated` by default; `live` is not implemented and shows an error).

## Sign-in (demo, front-end only)

`/login` is the entry point; every other route is behind `RequireAuth`. There is no backend yet, so auth is
**simulated in the browser** (`src/auth/AuthProvider.tsx`): demo account `admin@fleetdash.io` / `fleet123`, or the
"Explore the live demo" button. The session is a flag in localStorage ("Keep me signed in") or sessionStorage.
This does not protect any data. Replace `signIn` with a real API call (token or HttpOnly cookie) before production.

## Pages

`/` dashboard (static mock stats) · `/live` live fleet map · `/geofences` zones and breaches ·
`/alerts` alert feed · `/vehicles` and `/analytics` placeholders.
Add `?simulate=load-error` or `?simulate=ack-error` to exercise alert error states.

## Docs

- `docs/API_CONTRACT.md` proposed REST and Socket.IO contract (awaiting backend approval)
- `docs/ALERTS.md` how mock alerts are isolated from future live events
- `docs/PERFORMANCE.md` telemetry pipeline and benchmark
- `docs/REVIEW.md` final review, what was and was not verified, unfinished items
