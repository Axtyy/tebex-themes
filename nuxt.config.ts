const env = process.env;

export default defineNuxtConfig({
    experimental: {
        configSchema: true,
    },
    devtools: { enabled: true },
    modules: [
        "@nuxtjs/google-fonts",
        "nuxt-svgo",
        "@vueuse/nuxt",
        "@pinia/nuxt",
        "@nuxtjs/i18n",
        "@nuxt/image",
    ],
    googleFonts: {
        families: {
            Montserrat: [500, 600, 700, 800, 900],
            "Lilita One": true,
        },
        display: "swap",
    },
    // Values are read from env at build time (so Cloudflare Pages / Vercel
    // build vars work), and can still be overridden at runtime where the host
    // supports it. runtimeConfig.public.fooBar <-> NUXT_PUBLIC_FOO_BAR.
    runtimeConfig: {
        // Server only. Tebex "Checkout API key" (Creator panel > Integrations >
        // API keys). Optional: unlocks recent purchases + community goals even
        // when they are not set up as sidebar modules. Never sent to browsers.
        tebexPrivateKey: env.NUXT_TEBEX_PRIVATE_KEY || "",

        public: {
            // Tebex public token. Public by design.
            apiPublicKey: env.NUXT_PUBLIC_API_PUBLIC_KEY || "",
            apiBaseUrl:
                env.NUXT_PUBLIC_API_BASE_URL || "https://headless.tebex.io",

            // Branding. Defaults to the bundled BeeBlocky art in public/art.
            storeName: env.NUXT_PUBLIC_STORE_NAME || "BeeBlocky",
            logoUrl: env.NUXT_PUBLIC_LOGO_URL || "/art/logo.webp",
            // Small square mascot/icon for the sign-in popup
            markUrl: env.NUXT_PUBLIC_MARK_URL || "/art/bee.webp",
            serverIp: env.NUXT_PUBLIC_SERVER_IP || "play.beeblocky.com",
            discordUrl: env.NUXT_PUBLIC_DISCORD_URL || "",
            communityTagline:
                env.NUXT_PUBLIC_COMMUNITY_TAGLINE ||
                "Thanks for supporting the adventure.",

            // Package id shown in the "Featured package" card. Empty = use the
            // Featured Package sidebar module from Tebex, if you set one up.
            featuredPackageId: env.NUXT_PUBLIC_FEATURED_PACKAGE_ID || "",

            // Bedrock players: the prefix your Geyser/Floodgate setup adds to
            // Bedrock names (Tebex needs it to match the in-game name).
            bedrockPrefix: env.NUXT_PUBLIC_BEDROCK_PREFIX ?? ".",

            // Quantity buttons shown in the package popup
            quantityTiers: env.NUXT_PUBLIC_QUANTITY_TIERS || "1,3,10,25",
        },
    },
    imports: {
        dirs: ["services"],
    },
    nitro: {
        // Cloudflare Pages sets CF_PAGES=1 during builds. NITRO_PRESET still wins.
        preset:
            env.NITRO_PRESET || (env.CF_PAGES ? "cloudflare-pages" : undefined),
        esbuild: {
            options: {
                target: "esnext",
            },
        },
    },
    app: {
        head: {
            htmlAttrs: { lang: "en" },
            meta: [{ name: "theme-color", content: "#d6264d" }],
            link: [{ rel: "icon", type: "image/png", href: "/favicon.png" }],
            script: [{ src: "https://js.tebex.io/v/1.0.0.js", async: true }],
        },
    },
    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: '@use "~/assets/styles/theme.scss" as *;',
                },
            },
        },
    },
});
