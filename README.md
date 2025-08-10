# Sonder Trip – Full‑Stack MVP

This app supports two ways to run matching:
- **Dining‑room kitchen (internal):** Next.js Route at `/api/match` (Vercel only).
- **Catering kitchen (external):** Standalone Express API at `/server` (Docker), hosted on Render/Fly/Railway.

## Use the Catering Kitchen (recommended for scale)
1) Deploy `server/` with Docker:
   ```bash
   cd server
   docker build -t sonder-match-api .
   docker run -p 4000:4000 sonder-match-api
   ```
   Deploy to your cloud of choice and note the public URL, e.g. `https://sonder-match.onrender.com`.

2) Point the web app at it:
   - In `.env.local` (and Vercel env), set:
     ```
     NEXT_PUBLIC_MATCH_API=https://sonder-match.onrender.com
     ```
   - The client auto-detects this and will call `${NEXT_PUBLIC_MATCH_API}/match`.

3) Run the Next.js app:
   ```bash
   pnpm i
   pnpm dev
   ```
   Open http://localhost:3000

## Env quick reference
- Firebase (Auth + Firestore): `NEXT_PUBLIC_FIREBASE_*`
- Supabase: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Mapbox: `NEXT_PUBLIC_MAPBOX_TOKEN`
- **Matching API (external):** `NEXT_PUBLIC_MATCH_API`

## Switching back to internal (optional)
- Remove `NEXT_PUBLIC_MATCH_API` and redeploy → client will use the built-in `/api/match` route.
