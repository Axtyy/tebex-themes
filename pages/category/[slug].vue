<template>
    <div class="category page" :style="styleFor(category)">
        <header class="category__header">
            <NuxtLink to="/" class="category__back">
                <Icon name="arrow-left" size="12px" />
                {{ $t("buttons.back") }}
            </NuxtLink>
            <h1 class="category__title">{{ category?.name }}</h1>
        </header>

        <nav class="tabs" :aria-label="$t('nav.categories')">
            <NuxtLink
                v-for="tab in categoryStore.categories"
                :key="tab.id"
                :to="`/category/${categorySlug(tab)}`"
                :class="[
                    'tabs__item',
                    { 'tabs__item--active': tab.id === category?.id },
                ]"
                :style="styleFor(tab)"
            >
                {{ tab.name }}
            </NuxtLink>
        </nav>

        <p v-if="description" class="category__desc">{{ description }}</p>

        <div class="grid">
            <StorePackageCard
                v-for="pkg in packages"
                :key="pkg.id"
                :pkg="pkg"
            />
        </div>
    </div>
</template>

<script setup lang="ts">
const route = useRoute();
const { t } = useI18n();
const categoryStore = useCategoryStore();
const { styleFor } = useCategoryTheme();

const category = computed(() =>
    categoryStore.bySlug(route.params.slug as string),
);

if (!category.value && categoryStore.loaded) {
    throw createError({
        statusCode: 404,
        statusMessage: t("error.page_not_found"),
    });
}

const packages = computed(() => groupTiers(category.value?.packages ?? []));
const description = computed(() => summarize(category.value?.description, 240));

useSeoMeta({
    title: () => category.value?.name ?? "",
    description: () => description.value,
});
</script>

<style scoped lang="scss">
.category {
    padding-top: 0;
    padding-bottom: 60px;

    &__header {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 112px;
        padding: 20px 30px;
        border-radius: 0 0 10px 10px;
        background: radial-gradient(
                120% 160% at 100% 0%,
                rgba(255, 255, 255, 0.14),
                transparent 55%
            ),
            linear-gradient(90deg, var(--tone-dark), var(--tone));
        box-shadow: 0 5px 0 color-mix(in srgb, var(--tone-dark) 70%, #000);
        color: #fff;
    }

    &__back {
        position: absolute;
        left: 30px;
        top: 50%;
        transform: translateY(-50%);
        display: inline-flex;
        align-items: center;
        gap: 4px;
        height: 36px;
        padding: 0 14px;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.16);
        color: #fff;
        font-size: 0.7rem;
        font-weight: 700;
        text-decoration: none;
        transition: background 0.15s ease;

        &:hover {
            background: rgba(255, 255, 255, 0.26);
        }
    }

    &__title {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: clamp(1.6rem, 4vw, 2.2rem);
        text-transform: uppercase;
        letter-spacing: -0.02em;
        margin: 0;
        color: #fff;
        text-shadow: 0 3px 0 rgba(0, 0, 0, 0.18);
        text-align: center;
    }

    &__desc {
        margin: 18px 0 30px;
        font-size: 0.72rem;
        color: var(--text-dim);
    }
}

.tabs {
    display: flex;
    gap: 10px;
    margin-top: 20px;
    padding: 8px;
    border-radius: 10px;
    background: #efeff3;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }

    &__item {
        flex: 1 0 120px;
        display: grid;
        place-items: center;
        height: 44px;
        padding: 0 14px;
        border-radius: 6px;
        background: #e6e6ec;
        color: #55555f;
        font-size: 0.72rem;
        font-weight: 700;
        text-decoration: none;
        white-space: nowrap;
        box-shadow: 0 3px 0 #d3d3db;
        transition:
            background 0.15s ease,
            color 0.15s ease;

        &:hover {
            background: #dedee6;
            color: var(--text);
        }

        &--active,
        &--active:hover {
            background: var(--tone-dark);
            color: #fff;
            box-shadow: 0 3px 0 color-mix(in srgb, var(--tone-dark) 65%, #000);
        }
    }
}

.grid {
    display: grid;
    gap: 22px 20px;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
}
</style>
