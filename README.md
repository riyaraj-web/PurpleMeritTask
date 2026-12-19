# Creators.app

A responsive creator booking dashboard featuring a phone/email sign-in flow, OTP verification, weekly booking calendar, booking management, and availability settings.

## Requirements

- Node.js 18 or newer
- npm

## Getting started

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## App flows

- Sign in with a phone number or email, then enter a six-digit verification code.
- View bookings in a weekly calendar or list, search and filter them, and navigate between weeks.
- Create, edit, and cancel bookings.
- Configure weekly availability and block unavailable dates.

Sign-in and booking data are demo-only and are held in browser memory; no backend or real OTP delivery is configured.

## Tech stack

- React 18
- Vite 6
- Plain CSS
