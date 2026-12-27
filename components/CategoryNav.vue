<template>
    <nav class="category-nav" :aria-label="$t('index.categories')">
        <div class="category-nav__inner container">
            <div class="category-nav__track" ref="track">
                <a
                    v-for="category in categories"
                    :key="category.id"
                    :href="`#${slug(category)}`"
                    :class="[
                        'category-nav__pill',
                        {
                            'category-nav__pill--active':
                                active === category.id,
                        },
                    ]"
                    :data-id="category.id"
                >
                    <img
                        v-if="category.packages[0]?.image"
                        :src="category.packages[0].image"
                        alt=""
                        loading="lazy"
                    />
                    {{ category.name }}
                    <span class="category-nav__count">
                        {{ category.packages.length }}
                    </span>
                </a>
            </div>
        </div>
    </nav>
</template>

<script setup lang="ts">
import type { CategoryWithPackages } from "~/types";

const props = defineProps<{
    categories: CategoryWithPackages[];
    active: number | null;
}>();

const slug = (category: CategoryWithPackages) => titleCase(category.name);

const track = ref<HTMLElement | null>(null);

// Keep the active pill in view on small screens
watch(
    () => props.active,
    (id) => {
        const pill = track.value?.querySelector<HTMLElement>(
            `[data-id="${id}"]`,
        );
        if (!pill || !track.value) return;
        const left =
            pill.offsetLeft -
            track.value.clientWidth / 2 +
            pill.clientWidth / 2;
        track.value.scrollTo({ left, behavior: "smooth" });
    },
);
</script>

<style lang="scss" scoped>
@use "sass:map";
@use "~/assets/styles/settings" as *;

.category-nav {
    position: sticky;
    top: var(--header-h);
    z-index: map.get($z-index, "header") - 1;
    width: 100%;
    background: rgba(9, 11, 16, 0.82);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--line);

    &__inner {
        padding: 10px 20px;
    }

    &__track {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        scrollbar-width: none;

        &::-webkit-scrollbar {
            display: none;
        }
    }

    &__pill {
        flex: none;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 40px;
        padding: 0 14px 0 8px;
        border-radius: 10px;
        border: 1px solid var(--line);
        background: var(--panel);
        color: var(--text-soft);
        text-decoration: none;
        font-weight: 600;
        font-size: 0.9rem;
        white-space: nowrap;
        transition:
            color 0.15s ease,
            border-color 0.15s ease,
            background 0.15s ease;

        img {
            width: 26px;
            height: 26px;
            object-fit: contain;
            border-radius: 6px;
            background: var(--panel-2);
            padding: 2px;
        }

        &:hover {
            color: var(--white);
            border-color: var(--line-strong);
        }

        &--active {
            color: var(--accent-ink);
            background: var(--accent);
            border-color: var(--accent);

            .category-nav__count {
                background: rgba(0, 0, 0, 0.15);
                color: var(--accent-ink);
            }
        }
    }

    &__count {
        font-size: 0.72rem;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 999px;
        background: var(--panel-2);
        color: var(--text-dim);
    }
}
</style>
