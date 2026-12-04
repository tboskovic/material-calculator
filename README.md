# Material Calculator

A small web app for working out how much material a job needs. Describe once what goes into a **single piece** (one m² of wall, one box, one m³ of concrete), then enter how many pieces you are making and the calculator scales every item for you.

No account, no sign-in, no backend. Everything is stored in the browser on your device.

## Features

- **Schemas:** save a named list of materials with the amount and unit needed for one piece.
- **Calculator:** pick a schema, set the number of pieces and see the total for every item.
- **Copy list:** copy the calculated list as plain text, ready to paste into a message or order.
- **Share by link:** the whole schema is encoded in the link itself, so it never reaches a server. Opening it on another device shows the *New schema* screen pre-filled, ready to save.
- **Serbian and English:** numbers and dates follow the selected language.
- **Light and dark theme:** follows the system setting until you pick one yourself.
- **Mobile first:** bottom navigation and bottom sheets on phones, a regular layout and modals on desktop.
- **Installable app (PWA):** install it from the browser with the *Install app* button (Android/Chrome) to get its own icon and a full-screen window. It works offline and updates itself when a new version is deployed.

## Tech stack

- [React 19](https://react.dev) with TypeScript
- [Vite](https://vite.dev) for dev server and build
- [Tailwind CSS 4](https://tailwindcss.com) for styling
- [React Router](https://reactrouter.com) for routing
- `localStorage` for data, read through `useSyncExternalStore` so open pages and other tabs stay in sync
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app) for the manifest, service worker and offline support

## Getting started

```bash
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## PWA

The service worker only runs in the production build, so test the PWA with:

```bash
npm run build
npm run preview
```

Installing only works over HTTPS (or on `localhost`).

