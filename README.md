# Dramakid

Rebuild of the [Drama Kids](https://dramakids.com/) website in Next.js. The layout and visual design follow the Acadify Webflow template; the content comes from the current dramakids.com pages.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript
- Tailwind CSS v4, Parkinsans from Google Fonts

## Structure

- `src/app` holds one folder per page: home, our-story, programs (plus a page per program), camps, testimonials, find-a-class and contact.
- `src/components` holds the shared header, footer, hero, cards and forms.
- `src/lib/content.ts` holds all site copy, programs, testimonials and image URLs.

## Before launch

- Photos are loaded from the current dramakids.com media library (`images.remotePatterns` in `next.config.ts`). Move them into `public/` when the domain switches over.
- The contact and newsletter forms don't send anything yet (look for the `TODO` comments).
- Find a Class links to the current site's location map until the location data is exported.
- The phone, email and mailing address aren't on the current site, so they're left out until Drama Kids confirms them.
