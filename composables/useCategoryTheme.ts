import type { Category } from "~/types";

/** Tile colours for a category: [dark, light], from app.config.ts. */
export const useCategoryTheme = () => {
    const appConfig = useAppConfig();
    const categoryStore = useCategoryStore();

    const themeFor = (category?: Pick<Category, "id" | "name"> | null) => {
        const palette = appConfig.categoryColors?.length
            ? appConfig.categoryColors
            : [["#a8173a", "#d6264d"] as [string, string]];

        if (!category) return { dark: palette[0][0], light: palette[0][1] };

        const overrides = appConfig.categoryColorOverrides ?? {};
        const override =
            overrides[String(category.id)] ?? overrides[categorySlug(category)];
        if (override) return { dark: override[0], light: override[1] };

        const index = Math.max(
            0,
            categoryStore.categories.findIndex((c) => c.id === category.id),
        );
        const [dark, light] = palette[index % palette.length];
        return { dark, light };
    };

    const ribbonFor = (category: Pick<Category, "id" | "name">) => {
        const ribbons = appConfig.categoryRibbons ?? {};
        return (
            ribbons[String(category.id)] ??
            ribbons[categorySlug(category)] ??
            ""
        );
    };

    /** CSS variables for a coloured element */
    const styleFor = (category?: Pick<Category, "id" | "name"> | null) => {
        const { dark, light } = themeFor(category);
        return {
            "--tone": light,
            "--tone-dark": dark,
        } as Record<string, string>;
    };

    return { themeFor, ribbonFor, styleFor };
};
