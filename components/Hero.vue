<template>
    <section class="hero">
        <button
            v-if="site.serverIp"
            type="button"
            class="hero__side hero__side--left"
            @click="copy(site.serverIp)"
            :aria-label="$t('buttons.copy_ip')"
        >
            <span class="hero__text hero__text--right">
                <strong>{{
                    copied ? $t("buttons.copied") : $t("hero.play_now")
                }}</strong>
                <small>{{ $t("hero.copy_ip") }}</small>
            </span>
            <span class="hero__icon hero__icon--play">
                <Icon :name="copied ? 'check' : 'copy'" size="20px" />
                <span class="hero__badge">
                    <ClientOnly fallback="—">{{
                        format(status?.players)
                    }}</ClientOnly>
                </span>
            </span>
        </button>
        <span v-else class="hero__side"></span>

        <NuxtLink to="/" class="hero__logo">
            <img
                v-if="site.logoUrl"
                :src="site.logoUrl"
                :alt="site.storeName"
            />
            <span v-else class="wordmark" :data-text="site.storeName">
                {{ site.storeName }}
            </span>
        </NuxtLink>

        <a
            v-if="site.discordUrl"
            :href="site.discordUrl"
            target="_blank"
            rel="noopener"
            class="hero__side hero__side--right"
        >
            <span class="hero__icon hero__icon--discord">
                <Icon name="discord" size="20px" />
                <span class="hero__badge">
                    <ClientOnly fallback="—">{{
                        format(status?.discord)
                    }}</ClientOnly>
                </span>
            </span>
            <span class="hero__text">
                <strong>{{ $t("hero.discord") }}</strong>
                <small>{{ $t("hero.join_now") }}</small>
            </span>
        </a>
        <span v-else class="hero__side"></span>
    </section>
</template>

<script setup lang="ts">
const site = useSiteConfig();

const { copy, copied } = useClipboard({ legacy: true, copiedDuring: 1800 });

const { data: status } = useLazyFetch<{
    players: number | null;
    discord: number | null;
}>("/api/store/status", { server: false });

const format = (n?: number | null) =>
    n == null
        ? "—"
        : new Intl.NumberFormat("en", { notation: "compact" }).format(n);
</script>

<style lang="scss" scoped>
@use "~/assets/styles/tools";

.hero {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 16px;
    min-height: 150px;
    padding: 20px 28px;
    border-radius: var(--radius);
    background: radial-gradient(
            120% 140% at 100% 0%,
            rgba(255, 255, 255, 0.14),
            transparent 55%
        ),
        linear-gradient(90deg, #b51e43 0%, #d82c54 50%, #ec5873 100%);
    box-shadow: 0 5px 0 #8e1533;
    color: #fff;

    @media (max-width: 759px) {
        grid-template-columns: 1fr 1fr;
        padding: 20px 14px;

        .hero__text strong {
            font-size: 0.95rem;
            white-space: nowrap;
        }

        .hero__side {
            gap: 10px;
        }

        .hero__logo {
            grid-column: 1 / -1;
            grid-row: 1;
        }
    }

    &__side {
        display: flex;
        align-items: center;
        gap: 14px;
        border: 0;
        background: none;
        color: inherit;
        text-decoration: none;
        cursor: pointer;
        font: inherit;

        &--left {
            justify-content: flex-end;
            justify-self: center;
        }

        &--right {
            justify-self: center;
        }

        &:hover .hero__icon {
            transform: translateY(-2px) rotate(-4deg);
        }
    }

    &__text {
        display: flex;
        flex-direction: column;
        line-height: 1.1;

        &--right {
            align-items: flex-end;
            text-align: right;
        }

        strong {
            font-family: var(--font-display);
            font-weight: 900;
            font-size: 1.25rem;
            text-transform: uppercase;
            letter-spacing: -0.01em;
            text-shadow: 0 2px 0 rgba(0, 0, 0, 0.15);
        }

        small {
            font-size: 0.68rem;
            font-weight: 700;
            opacity: 0.9;
        }
    }

    &__icon {
        position: relative;
        display: grid;
        place-items: center;
        width: 50px;
        height: 50px;
        border-radius: 10px;
        transition: transform 0.15s ease;

        &--play {
            background: #f0607a;
            box-shadow:
                inset 0 0 0 2px rgba(255, 255, 255, 0.25),
                0 4px 0 #a51a3c;
        }

        &--discord {
            background: var(--discord);
            box-shadow:
                inset 0 0 0 2px rgba(255, 255, 255, 0.25),
                0 4px 0 #1b6fae;
        }
    }

    &__badge {
        position: absolute;
        top: -9px;
        right: -12px;
        min-width: 26px;
        height: 18px;
        padding: 0 6px;
        display: grid;
        place-items: center;
        border-radius: 999px;
        background: #fff;
        color: #2c2c34;
        font-size: 0.58rem;
        font-weight: 800;
        box-shadow: 0 2px 0 rgba(0, 0, 0, 0.15);
    }

    &__logo {
        display: flex;
        justify-content: center;
        text-decoration: none;
        padding: 0 12px;

        img {
            max-height: 100px;
            max-width: min(400px, 100%);
            object-fit: contain;
            filter: drop-shadow(0 6px 0 rgba(0, 0, 0, 0.18));
        }
    }
}

// Text logo used when no logo image is configured
.wordmark {
    position: relative;
    font-family: var(--font-logo);
    font-size: clamp(2.4rem, 6vw, 4rem);
    line-height: 1;
    text-transform: uppercase;
    color: #ff5f78;
    -webkit-text-stroke: 2px #7d0f2b;
    paint-order: stroke fill;
    text-shadow:
        0 2px 0 #c41d45,
        0 4px 0 #9e1636,
        0 6px 0 #7d0f2b,
        0 10px 14px rgba(0, 0, 0, 0.25);
    letter-spacing: 0.01em;
    white-space: nowrap;

    &::after {
        // light top half for a chunky, lit look
        content: attr(data-text);
        position: absolute;
        inset: 0;
        color: #ffd3da;
        -webkit-text-stroke: 0;
        text-shadow: none;
        clip-path: inset(0 0 55% 0);
        opacity: 0.55;
        pointer-events: none;
    }
}
</style>
