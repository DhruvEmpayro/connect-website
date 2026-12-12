# EMPAYRO Connect Website

Premium marketing website for **EMPAYRO Connect**, built with Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint
- `npm run typecheck` — TypeScript checks
- `npm test` — Jest unit tests

## Configuration

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_APP_LOGIN_URL`
- `NEXT_PUBLIC_APP_SIGNUP_URL`
- `NEXT_PUBLIC_EMPAYRO_API_URL` — Empayro Business backend (Contact Us → Sales lead, live Connect pricing)

Connect pricing is loaded from `GET /api/v1/website/plans` (suite "Connect"), with a built-in fallback in `src/config/pricing.ts`.
