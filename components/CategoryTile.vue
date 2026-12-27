<template>
    <NuxtLink
        :to="`/category/${categorySlug(category)}`"
        class="tile"
        :style="{ '--dark': theme.dark, '--light': theme.light }"
    >
        <svg
            class="tile__wave"
            viewBox="0 0 300 200"
            preserveAspectRatio="none"
            aria-hidden="true"
        >
            <path
                d="M70 0 C 0 40, 10 80, 60 110 C 110 140, 30 180, 50 200 L300 200 L300 0 Z"
            />
        </svg>

        <span v-if="ribbon" class="tile__ribbon">{{ ribbon }}</span>

        <span class="tile__text">
            <strong>{{ category.name }}</strong>
            <small>{{ $t("home.click_to_view") }}</small>
        </span>

        <span class="tile__art">
            <img v-if="art" :src="art" :alt="category.name" loading="lazy" />
            <span v-else class="tile__placeholder">{{
                category.name.charAt(0)
            }}</span>
        </span>
    </NuxtLink>
</template>

<script setup lang="ts">
import type { CategoryWithPackages } from "~/types";

const props = defineProps<{ category: CategoryWithPackages }>();

const { themeFor, ribbonFor } = useCategoryTheme();
const theme = computed(() => themeFor(props.category));
const ribbon = computed(() => ribbonFor(props.category));

// Tebex category image first, then bundled art, then the first package image
const art = computed(
    () =>
        props.category.image_url ||
        categoryArt(props.category) ||
        props.category.packages.find((p) => p.image)?.image ||
        "",
);
</script>

<style lang="scss" scoped>
.tile {
    position: relative;
    display: flex;
    align-items: center;
    height: 210px;
    padding: 0 28px;
    border-radius: 8px;
    overflow: hidden;
    text-decoration: none;
    color: #fff;
    background: var(--dark);
    box-shadow: 0 4px 0 color-mix(in srgb, var(--dark) 70%, #000);
    transition:
        transform 0.15s ease,
        box-shadow 0.15s ease;

    &:hover {
        transform: translateY(-3px);
        box-shadow: 0 7px 0 color-mix(in srgb, var(--dark) 70%, #000);

        .tile__art img {
            transform: scale(1.06) rotate(-3deg);
        }
    }

    &:active {
        transform: translateY(1px);
        box-shadow: 0 2px 0 color-mix(in srgb, var(--dark) 70%, #000);
    }

    &__wave {
        position: absolute;
        top: 0;
        right: 0;
        width: 56%;
        height: 100%;

        path {
            fill: var(--light);
        }
    }

    &__text {
        position: relative;
        z-index: 1;
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-width: 48%;

        strong {
            font-family: var(--font-display);
            font-weight: 900;
            font-size: clamp(1.4rem, 3vw, 1.95rem);
            line-height: 1;
            text-transform: uppercase;
            letter-spacing: -0.02em;
            text-shadow: 0 3px 0 rgba(0, 0, 0, 0.18);
        }

        small {
            font-size: 0.72rem;
            font-weight: 700;
            opacity: 0.95;
        }
    }

    &__art {
        position: absolute;
        right: 6%;
        top: 50%;
        transform: translateY(-50%);
        z-index: 1;
        display: grid;
        place-items: center;
        width: 38%;
        height: 86%;

        img {
            position: absolute;
            inset: 0;
            height: 100%;
            width: 100%;
            object-fit: contain;
            filter: drop-shadow(0 10px 10px rgba(0, 0, 0, 0.3));
            transition: transform 0.25s ease;
        }
    }

    &__placeholder {
        font-family: var(--font-logo);
        font-size: 6rem;
        line-height: 1;
        color: rgba(255, 255, 255, 0.35);
        text-shadow: 0 6px 0 rgba(0, 0, 0, 0.15);
    }

    &__ribbon {
        position: absolute;
        top: 22px;
        right: -46px;
        z-index: 2;
        width: 180px;
        padding: 5px 0;
        transform: rotate(40deg);
        background: var(--brand);
        color: #fff;
        text-align: center;
        font-size: 0.55rem;
        font-weight: 900;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        box-shadow: 0 2px 0 var(--brand-dark);
    }
}
</style>
