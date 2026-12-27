<template>
    <div class="home page">
        <Hero />

        <SetupNotice v-if="!configured" />

        <template v-else>
            <FeaturedPackage
                v-if="featured"
                :pkg="featured.pkg"
                :category="featured.category"
            />

            <div v-if="categoryStore.categories.length" class="tiles">
                <CategoryTile
                    v-for="category in categoryStore.categories"
                    :key="category.id"
                    :category="category"
                />
            </div>
            <p v-else class="home__empty">{{ $t("home.empty") }}</p>

            <CommunitySection />
        </template>
    </div>
</template>

<script lang="ts" setup>
const { t } = useI18n();
const site = useSiteConfig();
const config = useRuntimeConfig().public;
const configured = computed(() => !!config.apiPublicKey);
const categoryStore = useCategoryStore();

useSeoMeta({
    title: () => t("titles.home"),
    ogTitle: () => site.value.storeName,
    ogImage: () => site.value.logoUrl || undefined,
});

const { data: community } = await useFetch<{
    featuredPackageId: number | null;
}>("/api/store/community", { key: "community" });

// Featured package: env setting, else Tebex's Featured Package module
const featured = computed(() => {
    const id =
        site.value.featuredPackageId ?? community.value?.featuredPackageId;
    return id ? categoryStore.findPackage(id) : null;
});
</script>

<style scoped lang="scss">
.home {
    display: flex;
    flex-direction: column;
    gap: 28px;
    padding-top: 28px;
    padding-bottom: 60px;

    &__empty {
        text-align: center;
        color: var(--text-dim);
        padding: 40px 0;
    }
}

.tiles {
    display: grid;
    gap: 18px;
    grid-template-columns: 1fr;

    @media (min-width: 700px) {
        grid-template-columns: 1fr 1fr;
    }
}
</style>
