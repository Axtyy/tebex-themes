<template>
    <header class="topbar">
        <div class="topbar__inner page">
            <nav class="topbar__nav">
                <NuxtLink
                    to="/"
                    :class="['pill', { 'pill--active': route.path === '/' }]"
                >
                    <Icon name="home" size="13px" />
                    <span>{{ $t("nav.home") }}</span>
                </NuxtLink>
                <NuxtLink
                    :to="storeLink"
                    :class="[
                        'pill',
                        { 'pill--active': route.path.startsWith('/category') },
                    ]"
                >
                    <Icon name="store" size="13px" />
                    <span>{{ $t("nav.store") }}</span>
                </NuxtLink>
                <a
                    v-if="site.discordUrl"
                    :href="site.discordUrl"
                    target="_blank"
                    rel="noopener"
                    class="pill"
                >
                    <Icon name="discord" size="13px" />
                    <span>{{ $t("nav.discord") }}</span>
                </a>
            </nav>

            <div class="topbar__right">
                <label class="pill pill--select">
                    <span class="sr-only">{{ $t("nav.currency") }}</span>
                    <select
                        :value="site.currency"
                        :title="$t('nav.currency_hint')"
                    >
                        <option :value="site.currency">
                            {{ site.currency }}
                        </option>
                    </select>
                    <Icon name="chevron-down" size="16px" />
                </label>

                <ClientOnly>
                    <NuxtLink
                        :to="authStore.loginRoute"
                        class="pill pill--user"
                    >
                        <img
                            @error="onHeadError"
                            :src="headUrl(authStore.user?.username)"
                            alt=""
                            width="20"
                            height="20"
                        />
                        <span class="topbar__username">
                            {{
                                authStore.isAuthenticated
                                    ? authStore.user.username
                                    : $t("buttons.login")
                            }}
                        </span>
                    </NuxtLink>
                    <template #fallback>
                        <span class="pill pill--user">
                            <img
                                @error="onHeadError"
                                :src="headUrl()"
                                alt=""
                                width="20"
                                height="20"
                            />
                            <span class="topbar__username">{{
                                $t("buttons.login")
                            }}</span>
                        </span>
                    </template>
                </ClientOnly>

                <button
                    type="button"
                    class="pill pill--cart"
                    @click="uiStore.toggleItem('cart-sidebar')"
                >
                    <span>{{ $t("cart.title") }}</span>
                    <span class="pill__count">
                        <ClientOnly fallback="0">{{ count }}</ClientOnly>
                    </span>
                </button>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
const uiStore = useUIStore();
const authStore = useAuthStore();
const basketStore = useBasketStore();
const categoryStore = useCategoryStore();
const site = useSiteConfig();
const route = useRoute();

const storeLink = computed(() => {
    const first = categoryStore.categories[0];
    return first ? `/category/${categorySlug(first)}` : "/";
});

const count = computed(() =>
    (basketStore.basket?.packages ?? []).reduce(
        (total, item) => total + (item.in_basket?.quantity ?? 1),
        0,
    ),
);
</script>

<style lang="scss" scoped>
@use "sass:map";
@use "~/assets/styles/settings" as *;
@use "~/assets/styles/tools";

.topbar {
    position: relative;
    z-index: map.get($z-index, "header");
    width: 100%;
    background: #e2e2e8;
    border-top: 12px solid #2e2e35;
    border-bottom: 1px solid #d5d5dd;

    &__inner {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        min-height: 88px;
        padding-top: 12px;
        padding-bottom: 12px;
    }

    &__nav,
    &__right {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    &__username {
        max-width: 110px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
}

.pill {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 36px;
    padding: 0 13px;
    border: 0;
    border-radius: 5px;
    background: #f7f7fa;
    color: #4a4a55;
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 0.62rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    box-shadow: 0 3px 0 #cfcfd8;
    transition:
        transform 0.12s ease,
        box-shadow 0.12s ease,
        background 0.12s ease;

    &:hover {
        background: #fff;
    }

    &:active {
        transform: translateY(2px);
        box-shadow: 0 1px 0 #cfcfd8;
    }

    &--active {
        background: var(--brand);
        color: #fff;
        box-shadow: 0 3px 0 var(--brand-dark);

        &:hover {
            background: var(--brand);
        }
    }

    &--select {
        padding: 0 8px 0 12px;
        gap: 2px;
        cursor: default;

        select {
            appearance: none;
            border: 0;
            background: transparent;
            font: inherit;
            color: inherit;
            cursor: pointer;
            outline: none;
        }
    }

    &--user {
        text-transform: none;
        letter-spacing: 0;
        font-size: 0.72rem;
        padding-left: 7px;

        img {
            width: 20px;
            height: 20px;
            border-radius: 3px;
            image-rendering: pixelated;
        }
    }

    &--cart {
        background: var(--brand-soft);
        color: var(--brand);
        text-transform: none;
        letter-spacing: 0;
        font-size: 0.72rem;
        box-shadow: 0 3px 0 #f2c3cf;
        border: 1px solid #f6cdd7;
    }

    &__count {
        display: grid;
        place-items: center;
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        border-radius: 4px;
        background: var(--brand);
        color: #fff;
        font-size: 0.62rem;
        font-weight: 800;
    }

    @media (max-width: 599px) {
        span:not(.pill__count):not(.topbar__username) {
            display: none;
        }

        &--cart span:first-child {
            display: none;
        }
    }
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
}
</style>
