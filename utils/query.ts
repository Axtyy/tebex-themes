import type { LocationQuery } from "vue-router";

/** Copy of a route query without the given keys. */
export const omitQuery = (query: LocationQuery, ...keys: string[]) =>
    Object.fromEntries(
        Object.entries(query).filter(([key]) => !keys.includes(key)),
    );
