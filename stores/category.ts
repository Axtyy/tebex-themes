import type { CategoryWithPackages } from "~/types";

export const useCategoryStore = defineStore("category", () => {
    const basketStore = useBasketStore();

    const categories = ref<CategoryWithPackages[]>([]);
    const loaded = ref(false);

    // Fetch categories (with packages) for the current basket
    const fetchCategories = async () => {
        const data = await getCategories(basketStore.basketId ?? undefined);
        categories.value = (data ?? [])
            .filter((category) => category.packages?.length)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        loaded.value = true;
        return categories.value;
    };

    const bySlug = (slug: string) =>
        categories.value.find((c) => categorySlug(c) === slug) ?? null;

    const findPackage = (id: number) => {
        for (const category of categories.value) {
            const pkg = category.packages.find((p) => p.id === id);
            if (pkg) return { pkg, category };
        }
        return null;
    };

    return {
        categories,
        loaded,
        fetchCategories,
        bySlug,
        findPackage,
    };
});
