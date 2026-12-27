// https://nuxt.com/docs/guide/directory-structure/app-config
// Store specific values (name, IP, Discord, API token) live in .env, see
// .env.example. This file holds look and behaviour options.
export default defineAppConfig({
    // Reveal the basket drawer when an item is added?
    showCartOnAdd: true,
    // Show confetti after checkout?
    confetti: true,
    // Game type name to display on the store
    gameTypeName: "Minecraft",

    // Category tile colours, used in category order and repeated if you have
    // more categories than colours. [dark, light]
    categoryColors: [
        ["#1a5c45", "#2a9468"],
        ["#6b2742", "#a83c5f"],
        ["#4c2b6c", "#7d48a9"],
        ["#83561c", "#cf963a"],
        ["#175e6c", "#2799a6"],
        ["#86362a", "#cf703f"],
        ["#23407a", "#3b6fd0"],
    ],
    // Pin a colour to a category, by category id or slug, e.g. { ranks: ["#6b2742", "#a83c5f"] }
    categoryColorOverrides: {} as Record<string, [string, string]>,
    // Corner ribbon on a home tile, by category id or slug, e.g. { bundles: "New bundle" }
    categoryRibbons: {} as Record<string, string>,

    // Bundled category art in public/art/categories. A rule matches when any
    // "|"-separated word appears in the category name or slug. First match
    // wins. A category image set in Tebex is always used before these.
    categoryArt: [
        { match: "key|crate", src: "/art/categories/crate-keys.webp" },
        { match: "rank|vip", src: "/art/categories/ranks.webp" },
        { match: "bundle|pack", src: "/art/categories/bundles.webp" },
        {
            match: "coin|currency|gem|token|gold|money",
            src: "/art/categories/currency.webp",
        },
        {
            match: "boost|potion|xp|multiplier",
            src: "/art/categories/boosters.webp",
        },
        {
            match: "limited|weapon|sword|cosmetic|exclusive",
            src: "/art/categories/limiteds.webp",
        },
    ] as { match: string; src: string }[],

    // Fallback icons for packages that have no image in Tebex, matched on
    // the package name. Without a match the category art is used.
    packageIcons: [
        {
            match: "legendary|golden|gold key|epic|mythic|rare key",
            src: "/art/icons/key-legendary.webp",
        },
        { match: "key", src: "/art/icons/key-common.webp" },
        { match: "coin|gem|token", src: "/art/icons/coins.webp" },
        {
            match: "boost|xp|potion|multiplier",
            src: "/art/icons/xp-booster.webp",
        },
    ] as { match: string; src: string }[],

    // Tebex.js settings see https://docs.tebex.io/developers/tebex.js/integration#config
    tebexJsConfig: {
        theme: "light",
        colors: [
            {
                name: "primary",
                color: "#D6264D",
            },
            {
                name: "secondary",
                color: "#1B1B21",
            },
        ],
    },
});
