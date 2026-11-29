# TravelTrucks

TravelTrucks is a camper-rental web app built with Next.js and TypeScript. Browse the catalog, filter available campers, view detailed listings, and send booking requests.

## Features

- Home page with a direct link to the camper catalog.
- API-backed filters for location, camper form, engine, and transmission.
- Infinite catalog pagination that loads four campers at a time.
- Camper detail pages with specifications, reviews, and a photo gallery.
- Booking requests submitted to the Campers API.
- Responsive layouts and loading, empty, success, and error states.

## Tech stack

- Next.js App Router
- TypeScript and React
- TanStack Query
- React Icons
- Campers API: <https://campers-api.goit.study>

## Requirements

- Node.js 20.9 or newer
- npm

## Install and run

```bash
npm install
npm run dev
```

Open <http://localhost:3000> in your browser.

## Validation

```bash
npm run lint
npx tsc --noEmit
npm run build
```

To run the production build locally:

```bash
npm run start
```

## Deployment

Deploy the project as a Next.js app on [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/). The app uses the public Campers API and does not require API keys or environment variables.

## Author

[proteck72](https://github.com/proteck72)
