import type { Category } from "~/types";

/** URL slug for a category: Tebex slug if set, otherwise from the name. */
export const categorySlug = (
    category: Pick<Category, "id" | "name"> & { slug?: string | null },
) =>
    category.slug ||
    category.name
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") ||
    String(category.id);
