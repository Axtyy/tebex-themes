<template>
    <section class="hero">
        <div class="hero__bg" aria-hidden="true">
            <img v-if="site.heroImage" :src="site.heroImage" alt="" />
            <div class="hero__grid"></div>
            <div class="hero__glow"></div>
        </div>

        <div class="hero__inner container">
            <div class="hero__copy">
                <span class="hero__eyebrow">
                    <span class="hero__dot"></span>
                    {{ $t("index.hero.eyebrow") }}
                </span>
                <h1 class="hero__title">
                    {{ site.storeName }}
                    <span>{{ $t("index.hero.title_suffix") }}</span>
                </h1>
                <p class="hero__subtitle">{{ site.tagline }}</p>

                <div class="hero__actions">
                    <ServerIp v-if="site.serverIp" :ip="site.serverIp" />
                    <a
                        v-if="site.discordUrl"
                        :href="site.discordUrl"
                        target="_blank"
                        rel="noopener"
                        class="hero__discord"
                    >
                        <Icon name="discord" size="20px" />
                        {{ $t("footer.join_our_discord") }}
                    </a>
                </div>
            </div>

            <div class="hero__perks d-none d-md-flex">
                <div class="perk-chip">
                    <Icon name="check" size="18px" />
                    {{ $t("index.hero.instant") }}
                </div>
                <div class="perk-chip">
                    <Icon name="gift" size="18px" />
                    {{ $t("index.hero.gift") }}
                </div>
                <div class="perk-chip">
                    <Icon name="crown" size="18px" />
                    {{ $t("index.hero.support") }}
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const site = useSiteConfig();
</script>

<style lang="scss" scoped>
@use "~/assets/styles/tools";

.hero {
    position: relative;
    width: 100%;
    margin-top: calc(var(--header-h) * -1);
    padding: calc(var(--header-h) + 72px) 0 72px;
    overflow: hidden;
    border-bottom: 1px solid var(--line);

    @include tools.media-breakpoint-up("md") {
        padding: calc(var(--header-h) + 110px) 0 100px;
    }

    &__bg {
        position: absolute;
        inset: 0;
        z-index: 0;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: 0.35;
        }

        &::after {
            content: "";
            position: absolute;
            inset: 0;
            background: linear-gradient(
                    90deg,
                    var(--bg) 0%,
                    rgba(9, 11, 16, 0.7) 45%,
                    rgba(9, 11, 16, 0.2) 100%
                ),
                linear-gradient(0deg, var(--bg) 0%, transparent 40%);
        }
    }

    &__grid {
        position: absolute;
        inset: 0;
        background-image: linear-gradient(
                rgba(255, 255, 255, 0.035) 1px,
                transparent 1px
            ),
            linear-gradient(
                90deg,
                rgba(255, 255, 255, 0.035) 1px,
                transparent 1px
            );
        background-size: 48px 48px;
        mask-image: radial-gradient(
            ellipse 70% 80% at 70% 40%,
            #000 30%,
            transparent 75%
        );
    }

    &__glow {
        position: absolute;
        width: 720px;
        height: 720px;
        right: -160px;
        top: -260px;
        background: radial-gradient(
            circle,
            rgba(255, 178, 30, 0.22),
            transparent 62%
        );
        filter: blur(10px);
    }

    &__inner {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        gap: 40px;
        padding-inline: 20px;
    }

    &__copy {
        max-width: 640px;
        animation: rise 0.6s ease both;
    }

    &__eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--text-soft);
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid var(--line);
        padding: 7px 12px;
        border-radius: 999px;
        margin-bottom: 22px;
    }

    &__dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--success);
        box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.2);
    }

    &__title {
        font-family: var(--font-display);
        font-weight: 900;
        text-transform: uppercase;
        font-size: clamp(2.6rem, 7vw, 5rem);
        line-height: 0.95;
        letter-spacing: -0.01em;
        margin: 0 0 18px;

        span {
            display: block;
            color: var(--accent);
            text-shadow: 0 10px 40px rgba(255, 178, 30, 0.35);
        }
    }

    &__subtitle {
        font-size: 1.1rem;
        color: var(--text-soft);
        margin: 0 0 32px;
        max-width: 480px;
        line-height: 1.55;
    }

    &__actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
    }

    &__discord {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        height: 56px;
        padding: 0 22px;
        border-radius: 12px;
        background: #5865f2;
        color: #fff;
        font-weight: 700;
        text-decoration: none;
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.2);
        transition: transform 0.15s ease;

        &:hover {
            transform: translateY(-1px);
        }
    }

    &__perks {
        flex-direction: column;
        gap: 10px;
        animation: rise 0.6s 0.1s ease both;
    }
}

.perk-chip {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    border-radius: 12px;
    background: rgba(20, 24, 34, 0.75);
    border: 1px solid var(--line);
    backdrop-filter: blur(8px);
    font-weight: 600;
    font-size: 0.9rem;
    color: var(--text);

    svg {
        color: var(--accent);
    }
}

@keyframes rise {
    from {
        opacity: 0;
        transform: translateY(14px);
    }
    to {
        opacity: 1;
        transform: none;
    }
}
</style>
