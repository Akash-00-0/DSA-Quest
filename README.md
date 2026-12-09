## Adventure map graphics

The home page and the map share one lazy-loaded Three.js WebGL ocean
(`components/WeatherScene.tsx`) behind the learning controls. On the map,
scrolling sails the camera forward past islands, and each five-world zone
changes cloud cover, wind, rain, and storm lightning. The home page shows the
zone (difficulty) of the player's furthest unlocked world, with matching
weather, headline, and accent colour. On the map, each world is a 3D island in
the ocean with a flag in its colour, and its sign is pinned to the island's
shore; locked worlds are greyed out. The home page uses SVG islands
(`components/IslandArt.tsx`). The ocean, islands, palms, clouds, and sky are
generated locally; no external model or image service is needed.

Lighting follows the visitor's device clock and updates every minute: dawn
06:00-08:00, day 08:00-17:00, dusk 17:00-19:00, and night 19:00-06:00.
Reduced-motion preferences disable continuous motion and lightning. Smaller
screens use fewer rain particles and a lower pixel ratio. When WebGL is
unavailable or its context is lost, the map remains usable with a static
time-of-day background and an explanatory notice.

<<<<<<< HEAD
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
=======
# DSA-Quest
>>>>>>> 2785a3207e56db79603a6879e448a2798293d2c2
