// https://nuxt.com/docs/guide/directory-structure/app-config
// Store specific values (name, IP, Discord, API token) live in .env, see
// .env.example. This file holds behaviour toggles only.
export default defineAppConfig({
    // Require the user to login before they add items?
    auth: true,
    // Use external auth methods, e.g. CFX, Steam (Set to false for minecraft stores)
    authExternal: true,
    // Reveal the basket drawer when an item is added?
    showCartOnAdd: true,
    // Show confetti after checkout?
    confetti: true,
    // Game type name to display on the store
    gameTypeName: "Minecraft",
    // Accent colours for rank cards, cheapest rank first. Cycles if you
    // have more ranks than colours.
    rankColors: [
        "#9ca3af",
        "#4ade80",
        "#38bdf8",
        "#c084fc",
        "#ffb21e",
        "#f43f5e",
    ],
    // Tebex.js settings see https://docs.tebex.io/developers/tebex.js/integration#config
    tebexJsConfig: {
        theme: "dark",
        colors: [
            {
                name: "primary",
                color: "#FFB21E",
            },
            {
                name: "secondary",
                color: "#1C2130",
            },
        ],
    },
});
