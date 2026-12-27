import type { Package } from "~/types";

/** Add-to-basket, gift and details handlers shared by every package view. */
export const usePackageActions = (
    pkg: MaybeRefOrGetter<Package | null | undefined>,
) => {
    const basketStore = useBasketStore();
    const router = useRouter();

    const adding = ref(false);
    const id = computed(() => toValue(pkg)?.id ?? 0);

    const inBasket = computed(() => basketStore.packages.has(id.value));
    const loading = computed(
        () => adding.value || basketStore.packagesLoading.has(id.value),
    );

    const add = async (quantity = 1, packageId = id.value) => {
        if (adding.value || !packageId) return false;
        adding.value = true;
        try {
            const basket = await basketStore.addPackageToBasket(
                packageId,
                quantity,
            );
            return !!basket;
        } finally {
            adding.value = false;
        }
    };

    const open = (view?: "gift" | "variables") =>
        router.push({
            query: {
                ...router.currentRoute.value.query,
                package: String(id.value),
                ...(view ? { view } : { view: undefined }),
            },
        });

    const details = () => open();
    const gift = () => {
        if (toValue(pkg)?.disable_gifting) return;
        open("gift");
    };

    return { add, gift, details, loading, inBasket };
};
