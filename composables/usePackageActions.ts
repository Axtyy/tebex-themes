import type { Package } from "~/types";

/** Add-to-basket and gift handlers shared by package and rank cards. */
export const usePackageActions = (pkg: MaybeRefOrGetter<Package>) => {
    const basketStore = useBasketStore();
    const router = useRouter();

    const adding = ref(false);

    const inBasket = computed(() => basketStore.packages.has(toValue(pkg).id));
    const loading = computed(
        () => adding.value || basketStore.packagesLoading.has(toValue(pkg).id),
    );

    const add = async (quantity = 1) => {
        if (adding.value) return;
        adding.value = true;
        try {
            await basketStore.addPackageToBasket(toValue(pkg).id, quantity);
        } finally {
            adding.value = false;
        }
    };

    const gift = () => {
        if (toValue(pkg).disable_gifting) return;
        router.push(`/package/${toValue(pkg).id}/gift`);
    };

    const details = () => router.push(`/package/${toValue(pkg).id}`);

    return { add, gift, details, loading, inBasket };
};
