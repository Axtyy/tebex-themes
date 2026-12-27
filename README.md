# Tebex Headless Store

A dark, network-style web store for Minecraft servers, running on the
[Tebex Headless API](https://docs.tebex.io/developers/headless-api/overview).
Your domain and your design, with Tebex handling checkout and payments.

Built with Nuxt 3, Vue 3 and TypeScript. Based on Tebex's official
[Headless Template](https://github.com/tebexio/Headless-Template) (MIT).

## What's in it

- Hero banner with your store name, tagline, one-click "copy server IP" and Discord button
- Sticky category bar that follows you down the page
- Rank cards (cheapest to most expensive, each with its own colour) and an
  expandable perks comparison table
- Package cards with sale badges, add to basket and gift buttons
- Package detail modal with quantity picker
- Basket drawer with coupon and creator code fields, subtotal, tax and total
- Username login for Minecraft stores, redirect login for other platforms
- Tebex.js checkout popup, so buyers never leave your site
- Fully responsive, with a mobile category menu

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Required | What it does |
| --- | --- | --- |
| `NUXT_PUBLIC_API_PUBLIC_KEY` | yes | Your Tebex **public token**. Creator panel > Integrations > API keys. |
| `NUXT_PUBLIC_STORE_NAME` | no | Store name. Empty = name from your Tebex webstore. |
| `NUXT_PUBLIC_LOGO_URL` | no | Logo in the header. Empty = Tebex webstore logo, or a simple mark. |
| `NUXT_PUBLIC_TAGLINE` | no | Line under the hero title. |
| `NUXT_PUBLIC_SERVER_IP` | no | IP shown on the copy buttons. |
| `NUXT_PUBLIC_DISCORD_URL` | no | Discord invite. Buttons hide when empty. |
| `NUXT_PUBLIC_MAIN_SITE_URL` | no | Link back to your main site. |
| `NUXT_PUBLIC_HERO_IMAGE` | no | Background image for the hero. |
| `NUXT_PUBLIC_RANK_CATEGORY_IDS` | no | Comma separated category ids to show as rank cards. Empty = any category with "rank" in its name. |
| `NUXT_PUBLIC_FEATURED_PACKAGE_ID` | no | Package id that gets the "Most popular" badge. |

Only the public token is needed. Never put your Tebex **private** key in this
project: anything in a storefront can end up in the browser.

### Rank perks

Rank cards and the comparison table read perks from each package's
description in Tebex. Write the description as a bullet list:

- Green chat prefix
- /hat command
- 5 homes

Perks with the same text on several ranks line up in one row of the table,
so keep shared perks worded the same way on every rank.

### Look and feel

- Colours: `assets/styles/theme.scss` (`$primary` is the gold accent)
- Rank colours, checkout popup colours, confetti: `app.config.ts`
- Text: `i18n.config.ts`
- Favicon: `public/favicon.svg`

## Deploy

### Vercel

1. Import the repo in Vercel. It detects Nuxt on its own.
2. Add the environment variables above under Project > Settings > Environment Variables.
3. Deploy.

### Cloudflare Pages / Netlify

Works the same way. Build command `npm run build`. Set the same
environment variables in the dashboard. The `.env` file is only read
locally, see the [Nuxt docs](https://nuxt.com/docs/guide/directory-structure/env#production).

## Scripts

```bash
npm run dev       # dev server
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # eslint
```

## Credits

Store logic (basket, auth, checkout) comes from Tebex's Headless Template,
licensed MIT. See `LICENSE`.
