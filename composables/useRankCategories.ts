import type { CategoryWithPackages } from "~/types";

/** Tells which categories should render as rank cards. */
export const useRankCategories = () => {
    const site = useSiteConfig();

    const isRankCategory = (category: CategoryWithPackages) => {
        const ids = site.value.rankCategoryIds;
        if (ids.length) return ids.includes(category.id);
        return /rank/i.test(category.name);
    };

    return { isRankCategory };
};
