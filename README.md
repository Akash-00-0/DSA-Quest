# DSA-Quest

## Learning

Open any topic to keep personal notes and access the practice section. All 20
worlds have study material, Java examples or clearly labelled illustrations, and
original exercises. Selected topics link to relevant free LeetCode problems;
harder links may require concepts from later lessons.
Notes save automatically in this browser on this device and can be lost when
browser data is cleared. The Practice tab explains how to work locally until
an in-app Java editor and compiler are available. Mark topics complete
manually to earn XP and unlock each world's challenge.

After signing in, open **Account** from the home page to find **Reset progress**.
It asks for confirmation, then resets XP and unlocked and completed content in
this browser while keeping personal notes.

## Accounts

Apply the SQL migration in `supabase/migrations` to your Supabase project before
using accounts. It creates profiles when users sign up; the app never writes
passwords to a custom table. Copy `.env.example` to `.env.local` and fill in
the project URL and publishable key from Supabase's Connect dialog. A legacy
`NEXT_PUBLIC_SUPABASE_ANON_KEY` may be used instead of the publishable key.
Never put a service-role or secret key in these public variables. Restart the
development server after changing environment variables.

Enable email authentication and Google in Supabase. Under Authentication > URL
Configuration, allow `http://localhost:3000/auth/callback` and
`http://localhost:3000/auth/callback?next=home` and
`http://localhost:3000/auth/callback?next=/reset-password` for local use.
Add the corresponding HTTPS URLs for deployed environments and set the Site
URL to the production origin. Configure Google with the Supabase provider
callback URL (not the app's callback) as its OAuth redirect URI.
Google sign-in returns to the home page after the callback completes. If Vercel
prompts for its own login, check Deployment Protection and use the public
production domain rather than a protected preview deployment.

Email confirmations and password recovery use a PKCE link: request and open
the link in the same browser and device. Supabase's default email service is
restricted to project-team addresses and is rate-limited; configure custom SMTP
to send to other users. If email confirmation is enabled, signup will ask users
to confirm before signing in. Supabase may deliberately conceal whether an
email is already registered.

The Account link on the home page opens the protected account page or sign-in.
When signed in, it shows your first name and profile picture if available. The
account page shows this browser's progress and links to the email-based password
reset flow; it does not change your Google account password.
At this stage, accounts do **not** sync progress or notes: those still belong
to this browser, remain available to guests, and are not private from other
people using the same browser. Account-specific storage and an opt-in import
are planned for a later stage.

For Vercel, add `NEXT_PUBLIC_SUPABASE_URL` and
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` in Project Settings > Environment
Variables for each applicable environment, and redeploy after changes.

## Google consent screen

The application has a privacy policy at `/privacy` and draft terms at `/terms`;
review their accuracy and obtain appropriate legal review before publishing or
submitting them to Google. Update the policy whenever data handling changes. The homepage
already exists and links to both pages. After deploying and verifying the pages
are publicly accessible, enter these URLs in the Google Auth Platform:

- Homepage: `https://dsa-quest-sigma.vercel.app/`
- Privacy policy: `https://dsa-quest-sigma.vercel.app/privacy`
- Terms of service: `https://dsa-quest-sigma.vercel.app/terms`

The consent-screen logo is `public/dsa-quest-google-logo.png`, a 120 x 120 PNG
under 1 MB. Google may require a domain you own and can verify; a Vercel
subdomain does not by itself establish ownership of `vercel.app`. Follow
Google's current verification requirements and use a verified custom domain
if needed. These files do not deploy the site or complete Google's review.

## World organization

Each `components/worlds/world-01` through `world-20` folder contains that
world's `LessonView.tsx` layout and `lessons.ts` study content. Edit a world's
layout independently when its design changes. The lesson tab content, notes
handling and default styles are shared in `components/worlds`; changes there
affect every world. `WorldLessonView.tsx` selects the correct world layout,
while `data/curriculum.ts` defines the map's world and topic list.

For further reading on selected data structures, see Princeton's
[trie guide](https://algs4.cs.princeton.edu/52trie/) and CP-Algorithms'
guides to [segment trees](https://cp-algorithms.com/data_structures/segment_tree.html),
[sparse tables](https://cp-algorithms.com/data_structures/sparse-table.html)
and [square-root decomposition](https://cp-algorithms.com/data_structures/sqrt_decomposition.html).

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
