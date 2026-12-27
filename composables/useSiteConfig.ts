/**
 * Branding + store settings, merged from runtime config (.env) and the
 * Tebex webstore itself. Env values win, Tebex values are the fallback.
 */
export const useSiteConfig = () => {
    const config = useRuntimeConfig().public;
    const webstoreStore = useWebstoreStore();

    return computed(() => {
        const webstore = webstoreStore.webstore;

        const tiers = String(config.quantityTiers ?? "")
            .split(",")
            .map((n) => parseInt(n.trim(), 10))
            .filter((n) => n > 0);

        return {
            storeName:
                (config.storeName as string) || webstore?.name || "Store",
            logoUrl: (config.logoUrl as string) || webstore?.logo || "",
            markUrl: (config.markUrl as string) || "",
            serverIp: config.serverIp as string,
            discordUrl: config.discordUrl as string,
            communityTagline: config.communityTagline as string,
            currency: webstore?.currency ?? "USD",
            storeId: webstore?.id,
            isMinecraft: !!webstore?.platform_type?.includes("Minecraft"),
            featuredPackageId: Number(config.featuredPackageId) || null,
            bedrockPrefix: String(config.bedrockPrefix ?? ""),
            quantityTiers: tiers.length ? tiers : [1],
        };
    });
};

/**
 * Key used to namespace local storage. Uses the public token so it stays the
 * same even if you rename the store.
 */
export const useStorageNamespace = () => {
    const config = useRuntimeConfig().public;
    return `@tebex-store/${String(config.apiPublicKey || "default").slice(0, 12)}`;
};
