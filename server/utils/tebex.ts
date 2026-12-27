import type { H3Event } from "h3";

/** Base URL for public-token scoped Headless API calls. */
export const tebexAccountUrl = (event: H3Event) => {
    const config = useRuntimeConfig(event);
    const token = config.public.apiPublicKey as string;
    const base = (config.public.apiBaseUrl as string).replace(/\/$/, "");
    return token ? `${base}/api/accounts/${token}` : null;
};

/** Basic auth header for the endpoints that need the checkout API key. */
export const tebexAuthHeader = (event: H3Event) => {
    const config = useRuntimeConfig(event);
    const token = config.public.apiPublicKey as string;
    const key = config.tebexPrivateKey as string;
    if (!token || !key) return null;
    return `Basic ${btoa(`${token}:${key}`)}`;
};

/** Fetch that never throws: a missing module should hide a section, not break the page. */
export const safeFetch = async <T>(
    url: string,
    options: Parameters<typeof $fetch>[1] = {},
) => {
    try {
        return await $fetch<T>(url, { timeout: 6000, ...options } as any);
    } catch {
        return null;
    }
};
