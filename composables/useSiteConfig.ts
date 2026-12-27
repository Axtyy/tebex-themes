/**
 * Branding + store settings, merged from runtime config (.env) and the
 * Tebex webstore itself. Env values win, Tebex values are the fallback.
 */
export const useSiteConfig = () => {
    const config = useRuntimeConfig().public;
    const webstoreStore = useWebstoreStore();

    return computed(() => {
        const webstore = webstoreStore.webstore;

        const rankCategoryIds = String(config.rankCategoryIds ?? "")
            .split(",")
            .map((id) => Number(id.trim()))
            .filter((id) => !Number.isNaN(id) && id > 0);

        return {
            storeName:
                (config.storeName as string) || webstore?.name || "Store",
            logoUrl: (config.logoUrl as string) || webstore?.logo || "",
            tagline: config.tagline as string,
            serverIp: config.serverIp as string,
            discordUrl: config.discordUrl as string,
            mainSiteUrl: config.mainSiteUrl as string,
            heroImage: config.heroImage as string,
            storeId: webstore?.id,
            rankCategoryIds,
            featuredPackageId: Number(config.featuredPackageId) || null,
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
