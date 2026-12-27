<template>
    <Sidebar v-model="isActive" position="left" class="menu">
        <template #header>
            <div class="menu__head">
                <h4 class="menu__title">{{ $t("sidebar.menu") }}</h4>
                <button
                    type="button"
                    class="btn-icon"
                    :aria-label="$t('buttons.close')"
                    @click="uiStore.toggleItem('menu-sidebar')"
                >
                    <Icon name="close" size="18px" />
                </button>
            </div>
        </template>

        <div class="menu__list">
            <NuxtLink
                v-for="category in categories"
                :key="category.id"
                :to="{ hash: `#${titleCase(category.name)}` }"
                class="menu__item"
                @click="uiStore.toggleItem('menu-sidebar', false)"
            >
                <img
                    v-if="category.packages[0]?.image"
                    :src="category.packages[0].image"
                    alt=""
                    loading="lazy"
                />
                <span>{{ category.name }}</span>
                <Icon name="arrow-right" size="16px" />
            </NuxtLink>

            <div class="menu__links">
                <a
                    v-if="site.mainSiteUrl"
                    :href="site.mainSiteUrl"
                    class="menu__link"
                >
                    <Icon name="globe" size="18px" /> {{ $t("footer.website") }}
                </a>
                <a
                    v-if="site.discordUrl"
                    :href="site.discordUrl"
                    target="_blank"
                    rel="noopener"
                    class="menu__link"
                >
                    <Icon name="discord" size="18px" /> Discord
                </a>
                <ServerIp v-if="site.serverIp" :ip="site.serverIp" compact />
            </div>
        </div>
    </Sidebar>
</template>

<script setup lang="ts">
const uiStore = useUIStore();
const site = useSiteConfig();
const categoryStore = useCategoryStore();

const categories = computed(() =>
    categoryStore.categories.filter((category) => category.packages?.length),
);

const isActive = computed({
    get() {
        return uiStore.isItemActive("menu-sidebar");
    },
    set(value) {
        uiStore.toggleItem("menu-sidebar", value);
    },
});
</script>

<style lang="scss" scoped>
.menu {
    &__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
    }

    &__title {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: 1.5rem;
        text-transform: uppercase;
        margin: 0;
    }

    &__list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        width: 100%;
        padding: 0 24px;
    }

    &__item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 14px 10px 10px;
        border-radius: 12px;
        background: var(--panel);
        border: 1px solid var(--line);
        color: var(--white);
        text-decoration: none;
        font-weight: 700;

        img {
            width: 40px;
            height: 40px;
            object-fit: contain;
            border-radius: 8px;
            background: var(--panel-2);
            padding: 3px;
        }

        span {
            flex: 1;
        }

        svg {
            color: var(--muted);
        }
    }

    &__links {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin-top: 16px;
        padding-top: 16px;
        border-top: 1px solid var(--line);
    }

    &__link {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 4px;
        color: var(--text-soft);
        text-decoration: none;
        font-weight: 600;
    }
}
</style>
