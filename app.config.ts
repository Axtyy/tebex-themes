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
