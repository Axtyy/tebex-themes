<template>
    <header :class="['site-header', { 'site-header--scrolled': scrolled }]">
        <div class="site-header__inner container">
            <div class="site-header__left">
                <button
                    class="site-header__menu d-md-none"
                    type="button"
                    :aria-label="$t('buttons.menu')"
                    @click="uiStore.toggleItem('menu-sidebar')"
                >
                    <Icon name="menu" size="22px" />
                </button>

                <NuxtLink to="/" class="brand" @click="scrollToTop">
                    <img
                        v-if="site.logoUrl"
                        :src="site.logoUrl"
                        :alt="site.storeName"
                        class="brand__logo"
                    />
                    <span v-else class="brand__mark" aria-hidden="true"></span>
                    <span class="brand__name">{{ site.storeName }}</span>
                    <span class="brand__tag">{{ $t("header.store") }}</span>
                </NuxtLink>

                <nav class="site-header__nav d-none d-md-flex">
                    <a href="#store" class="nav-link">{{
                        $t("header.packages")
                    }}</a>
                    <a
                        v-if="site.mainSiteUrl"
                        :href="site.mainSiteUrl"
                        class="nav-link"
                    >
                        {{ $t("buttons.home") }}
                    </a>
                    <a
                        v-if="site.discordUrl"
                        :href="site.discordUrl"
                        target="_blank"
                        rel="noopener"
                        class="nav-link"
                    >
                        Discord
                    </a>
                </nav>
            </div>

            <div class="site-header__right">
                <ClientOnly>
                    <NuxtLink
                        :to="authStore.loginRoute"
                        class="account-btn"
                        :title="
                            authStore.isAuthenticated
                                ? $t('buttons.logout')
                                : $t('buttons.login')
                        "
                    >
                        <span class="account-btn__avatar">
                            <Avatar :user="authStore.user" />
                        </span>
                        <span class="account-btn__label d-none d-sm-inline">
                            {{
                                authStore.isAuthenticated
                                    ? authStore.user.username
                                    : $t("buttons.login")
                            }}
                        </span>
                    </NuxtLink>
                </ClientOnly>

                <button
                    type="button"
                    class="basket-btn"
                    @click="uiStore.toggleItem('cart-sidebar')"
                    :aria-label="$t('cart.title')"
                >
                    <Icon name="cart" size="20px" />
                    <span class="d-none d-sm-inline">{{
                        $t("cart.title")
                    }}</span>
                    <ClientOnly>
                        <span v-if="count > 0" class="basket-btn__count">
                            {{ count }}
                        </span>
                    </ClientOnly>
                </button>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
const uiStore = useUIStore();
const authStore = useAuthStore();
const basketStore = useBasketStore();
const site = useSiteConfig();

const count = computed(() =>
    (basketStore.basket?.packages ?? []).reduce(
        (total, item) => total + (item.in_basket?.quantity ?? 1),
        0,
    ),
);

const { y } = useWindowScroll();
const scrolled = computed(() => y.value > 12);

const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
</script>

<style lang="scss" scoped>
@use "sass:map";
@use "~/assets/styles/settings" as *;

.site-header {
    position: sticky;
    top: 0;
    width: 100%;
    z-index: map.get($z-index, "header");
    height: var(--header-h);
    transition:
        background-color 0.25s ease,
        border-color 0.25s ease,
        backdrop-filter 0.25s ease;
    border-bottom: 1px solid transparent;

    &--scrolled {
        background: rgba(9, 11, 16, 0.82);
        backdrop-filter: blur(14px);
        border-bottom-color: var(--line);
    }

    &__inner {
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding-inline: 20px;
    }

    &__left,
    &__right {
        display: flex;
        align-items: center;
        gap: 14px;
    }

    &__menu {
        display: grid;
        place-items: center;
        width: 40px;
        height: 40px;
        border-radius: 10px;
        border: 1px solid var(--line);
        background: var(--panel);
        color: var(--white);
        cursor: pointer;
    }

    &__nav {
        gap: 4px;
        margin-left: 18px;
    }
}

.brand {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--white);

    &__logo {
        height: 36px;
        width: auto;
    }

    &__mark {
        width: 30px;
        height: 30px;
        border-radius: 7px;
        background: linear-gradient(
                135deg,
                rgba(255, 255, 255, 0.35),
                transparent 50%
            ),
            var(--accent);
        box-shadow:
            inset 0 -4px 0 rgba(0, 0, 0, 0.25),
            0 6px 18px -4px rgba(255, 178, 30, 0.6);
        transform: rotate(-6deg);
    }

    &__name {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: 1.2rem;
        letter-spacing: 0.01em;
        text-transform: uppercase;
    }

    &__tag {
        font-size: 0.7rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--accent);
        border: 1px solid rgba(255, 178, 30, 0.35);
        padding: 3px 7px;
        border-radius: 6px;
    }
}

.nav-link {
    color: var(--text-soft);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.92rem;
    padding: 8px 12px;
    border-radius: 8px;
    transition:
        color 0.15s ease,
        background 0.15s ease;

    &:hover {
        color: var(--white);
        background: var(--panel);
    }
}

.account-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    height: 42px;
    padding: 0 14px 0 5px;
    border-radius: 10px;
    background: var(--panel);
    border: 1px solid var(--line);
    color: var(--white);
    text-decoration: none;
    font-weight: 600;
    font-size: 0.9rem;
    transition: border-color 0.15s ease;

    &:hover {
        border-color: var(--line-strong);
    }

    &__avatar {
        display: grid;
        place-items: center;
        width: 32px;
        height: 32px;
        border-radius: 7px;
        overflow: hidden;
        background: var(--panel-2);

        :deep(img) {
            width: 100%;
            height: 100%;
            image-rendering: pixelated;
        }
    }

    &__label {
        max-width: 140px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
}

.basket-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 42px;
    padding: 0 16px;
    border: 0;
    border-radius: 10px;
    background: var(--accent);
    color: var(--accent-ink);
    font-weight: 800;
    font-size: 0.9rem;
    cursor: pointer;
    box-shadow:
        inset 0 -3px 0 rgba(0, 0, 0, 0.18),
        0 10px 24px -10px rgba(255, 178, 30, 0.7);
    transition: transform 0.15s ease;

    &:hover {
        transform: translateY(-1px);
    }

    &__count {
        position: absolute;
        top: -7px;
        right: -7px;
        min-width: 22px;
        height: 22px;
        padding: 0 6px;
        display: grid;
        place-items: center;
        border-radius: 999px;
        background: var(--white);
        color: #111;
        font-size: 0.75rem;
        font-weight: 800;
        border: 2px solid var(--bg);
    }
}
</style>
