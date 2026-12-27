<template>
    <Hero />

    <SetupNotice v-if="!configured" />

    <template v-else-if="categories?.length">
        <CategoryNav :categories="categories" :active="activeId" />

        <div id="store" class="store container">
            <section
                v-for="category in categories"
                :key="category.id"
                :id="titleCase(category.name)"
                :data-category="category.id"
                class="store__section"
            >
                <header class="section-head">
                    <div>
                        <span class="section-head__eyebrow">
                            {{
                                isRankCategory(category)
                                    ? $t("ranks.eyebrow")
                                    : $t("index.category_eyebrow")
                            }}
                        </span>
                        <h2 class="section-head__title">{{ category.name }}</h2>
                    </div>
                    <p v-if="category.description" class="section-head__desc">
                        {{ summarize(category.description, 180) }}
                    </p>
                </header>

                <RankShowcase
                    v-if="isRankCategory(category)"
                    :packages="category.packages"
                />

                <div v-else class="package-grid">
                    <PackageCard
                        v-for="pkg in category.packages"
                        :key="pkg.id"
                        :pkg="pkg"
                    />
                </div>
            </section>
        </div>
    </template>

    <div v-else-if="pending" class="store container store--state">
        <Loader size="48px" />
    </div>

    <div v-else class="store container store--state">
        <p>{{ $t("index.empty") }}</p>
    </div>

    <!-- Holds the login / package modals -->
    <NuxtPage />
</template>

<script lang="ts" setup>
const { t } = useI18n();
const site = useSiteConfig();
const config = useRuntimeConfig().public;
const configured = computed(() => !!config.apiPublicKey);

useSeoMeta({
    title: () => t("titles.home"),
    ogTitle: () => site.value.storeName,
    description: () => site.value.tagline,
    ogDescription: () => site.value.tagline,
    ogImage: () => site.value.heroImage || site.value.logoUrl || undefined,
    twitterCard: "summary_large_image",
});

const { isRankCategory } = useRankCategories();

const categoryStore = useCategoryStore();
const { data: categories, pending } = await useAsyncData(
    "categories",
    async () => {
        if (!configured.value) return [];
        const data = await categoryStore.fetchCategories();
        // Hide empty categories
        return data.filter((category) => category.packages?.length);
    },
);

// Highlight the category currently on screen in the sticky nav
const activeId = ref<number | null>(null);

onMounted(() => {
    if (!categories.value?.length) return;
    activeId.value = categories.value[0].id;

    const observer = new IntersectionObserver(
        (entries) => {
            const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort(
                    (a, b) =>
                        a.boundingClientRect.top - b.boundingClientRect.top,
                );
            if (visible.length) {
                activeId.value = Number(
                    (visible[0].target as HTMLElement).dataset.category,
                );
            }
        },
        { rootMargin: "-140px 0px -55% 0px" },
    );

    document
        .querySelectorAll<HTMLElement>("[data-category]")
        .forEach((el) => observer.observe(el));

    onBeforeUnmount(() => observer.disconnect());
});
</script>

<style scoped lang="scss">
@use "~/assets/styles/tools";

.store {
    padding: 40px 20px 80px;

    &--state {
        display: grid;
        place-items: center;
        min-height: 240px;
        color: var(--text-dim);
    }

    &__section {
        padding-top: 28px;

        & + & {
            margin-top: 48px;
        }
    }
}

.section-head {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 10px 32px;
    margin-bottom: 26px;

    &__eyebrow {
        display: block;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        color: var(--accent);
        margin-bottom: 6px;
    }

    &__title {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: clamp(1.8rem, 4vw, 2.5rem);
        line-height: 1.05;
        text-transform: uppercase;
        margin: 0;
    }

    &__desc {
        max-width: 460px;
        margin: 0;
        color: var(--text-dim);
        line-height: 1.5;
    }
}

.package-grid {
    display: grid;
    gap: 16px;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
}
</style>
