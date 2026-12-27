# Tebex Headless Store

A bright, blocky web store for Minecraft servers, running on the
[Tebex Headless API](https://docs.tebex.io/developers/headless-api/overview).
Your domain and your design, with Tebex handling checkout and payments.

Built with Nuxt 3, Vue 3 and TypeScript. Based on Tebex's official
[Headless Template](https://github.com/tebexio/Headless-Template) (MIT).

## What's in it

- **Top bar:** Home / Store / Discord pills, currency, sign in with your player head, cart counter
- **Hero banner:** "Play now" copy-IP button with live player count, your logo, Discord button with online count
- **Featured package** card with a value badge
- **Category tiles** with a colour per category, wave shape and the category (or package) art
- **Recent purchases** with player heads, and a **community goal** progress bar
- **Category pages** with a coloured header, back button, category tabs and package cards
- **Package popup** with quantity buttons (1x / 3x / 10x / 25x) that show savings
- **Sign-in popup** with Java / Bedrock edition switch
- **Cart drawer** with coupon and creator codes, tax and total, then the Tebex.js checkout popup

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:3000. Every setting is explained in `.env.example`.
The only required one is `NUXT_PUBLIC_API_PUBLIC_KEY`, your Tebex **public token**
(Creator panel > Integrations > API keys).

## Making it look like your store

| What | Where |
| --- | --- |
| Logo, name, IP, Discord | `.env` (`NUXT_PUBLIC_LOGO_URL`, ...). Defaults to the BeeBlocky art in `public/art`. Set the logo to an empty-looking value only if you want the text logo. |
| Brand red | `assets/styles/theme.scss` (`$primary`) and `--brand` in `assets/styles/elements/_theme-vars.scss` |
| Category tile colours | `app.config.ts` > `categoryColors`, or pin one with `categoryColorOverrides` |
| "New bundle" style ribbon on a tile | `app.config.ts` > `categoryRibbons` |
| Category art | `public/art/categories`, matched to categories by name in `app.config.ts` > `categoryArt`. A category image set in Tebex wins. |
| Package icons | Tebex package image first. Without one, `app.config.ts` > `packageIcons` picks an icon from `public/art/icons` by name, then falls back to the category art. |
| Text | `i18n.config.ts` |

### Value badges

Put the value in the package description in Tebex, e.g. `$69.89 value` or
`Value: $15+`. It shows as a green badge on the package card.

### Quantity savings

If you sell bundles as their own packages named like `3x Relic Key`,
`Relic Key x10` or `Relic Key (25x)`, they fold into the `Relic Key` card
and the popup shows how much each one saves. Otherwise the buttons simply
add that quantity at the normal price (set the list with
`NUXT_PUBLIC_QUANTITY_TIERS`).

### Recent purchases and community goal

These show when Tebex has data for them, and hide when it doesn't:

1. Easiest: in Tebex, enable the **Recent Payments**, **Community Goal**
   and (optional) **Featured Package** sidebar modules. The store reads
   them from the public API.
2. Or set `NUXT_TEBEX_PRIVATE_KEY` (your checkout API key). The server then
   reads recent payments and active goals directly. The key stays on the
   server and is never sent to visitors.

Player and Discord counts in the banner come from api.mcsrvstat.us and the
Discord invite in `NUXT_PUBLIC_DISCORD_URL`.

## Deploy

### Cloudflare Pages

1. Create a Pages project from this repo.
2. Framework preset: **Nuxt.js**. Build command `npm run build`, output directory `dist`.
   (Cloudflare sets `CF_PAGES`, which switches the build to the `cloudflare-pages`
   preset. `npm run build:cf` does the same anywhere.)
3. Add the variables from `.env.example` under Settings > Environment variables.
4. Settings > Functions > Compatibility flags: add `nodejs_compat` (also in `wrangler.toml`).
5. Deploy. Redeploy after changing a variable, they are read at build time.

### Vercel

Import the repo, add the same environment variables, deploy. Vercel is detected automatically.

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build (Node, or auto-detected host)
npm run build:cf   # Cloudflare Pages build into dist/
npm run preview:cf # run the Cloudflare build locally with wrangler
npm run lint       # eslint
```

## Credits

Store logic (basket, auth, checkout) comes from Tebex's Headless Template,
licensed MIT. See `LICENSE`.
