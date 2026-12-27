import type { Category, Package } from "~/types";

type ArtRule = { match: string; src: string };

const pick = (text: string, rules: ArtRule[] | undefined) => {
    const lower = text.toLowerCase();
    return (rules ?? []).find((rule) =>
        rule.match
            .toLowerCase()
            .split("|")
            .some((word) => word && lower.includes(word.trim())),
    )?.src;
};

/**
 * Bundled art for a category tile, matched by name/slug using the rules in
 * app.config.ts (categoryArt). Empty when nothing matches.
 */
export const categoryArt = (
    category: Pick<Category, "id" | "name"> & { slug?: string | null },
) => {
    const appConfig = useAppConfig();
    return (
        pick(
            `${category.name} ${category.slug ?? ""}`,
            appConfig.categoryArt,
        ) ?? ""
    );
};

/**
 * Image for a package: the Tebex image if it has one, else a bundled icon
 * matched by name (app.config.ts packageIcons), else its category's art.
 */
export const packageImage = (
    pkg: Pick<Package, "name" | "image"> & {
        category?: Pick<Category, "id" | "name"> | null;
    },
    category?:
        | (Pick<Category, "id" | "name"> & { slug?: string | null })
        | null,
) => {
    if (pkg.image) return pkg.image;
    const appConfig = useAppConfig();
    const icon = pick(pkg.name, appConfig.packageIcons);
    if (icon) return icon;
    const cat = category ?? pkg.category;
    return cat ? categoryArt(cat) : "";
};
