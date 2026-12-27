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
            Inter: [400, 500, 600, 700],
            Rubik: [600, 700, 800, 900],
        },
        display: "swap",
    },
    // Every value here can be set with an env variable at build or run time.
    // runtimeConfig.public.foo <-> NUXT_PUBLIC_FOO. See .env.example.
    runtimeConfig: {
        public: {
            // Tebex public token (Creator panel > Integrations > API keys).
            // Public by design, safe to ship to the browser.
            apiPublicKey: "",
            apiBaseUrl: "https://headless.tebex.io",

            // Branding. Empty values fall back to your Tebex webstore name/logo.
            storeName: "",
            logoUrl: "",
            tagline: "Ranks, keys and perks for the whole network",
            serverIp: "play.yourserver.net",
            discordUrl: "",
            mainSiteUrl: "",
            heroImage: "",

            // Comma separated category ids shown as rank cards with a perks
            // comparison. If empty, any category with "rank" in its name is used.
            rankCategoryIds: "",
            // Package id that gets the "Most popular" badge (optional).
            featuredPackageId: "",
        },
    },
    imports: {
        dirs: ["services"],
    },
    nitro: {
        esbuild: {
            options: {
                target: "esnext",
            },
        },
    },
    app: {
        head: {
            htmlAttrs: { lang: "en" },
            meta: [{ name: "theme-color", content: "#090b10" }],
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
