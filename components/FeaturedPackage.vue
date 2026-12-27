<template>
    <section class="featured">
        <button
            type="button"
            class="featured__art"
            :style="styleFor(category)"
            @click="details"
        >
            <span v-if="value" class="value-badge featured__value">
                {{ $t("package.value", { value }) }}
            </span>
            <img v-if="image" :src="image" :alt="pkg.name" />
            <span v-else class="featured__placeholder">{{
                pkg.name.charAt(0)
            }}</span>
        </button>

        <div class="featured__info">
            <span class="eyebrow">{{ $t("home.featured") }}</span>
            <h2 class="featured__name">{{ pkg.name }}</h2>
            <span class="featured__price">{{
                $n(packagePrice(pkg), "currency")
            }}</span>
            <div class="featured__actions">
                <ClientOnly>
                    <button
                        type="button"
                        :class="['btn-block', { 'btn-block--done': inBasket }]"
                        :disabled="loading"
                        @click="add()"
                    >
                        <Loader v-if="loading" size="14px" />
                        <template v-else>
                            {{
                                inBasket
                                    ? $t("buttons.in_basket")
                                    : $t("buttons.add_to_cart")
                            }}
                        </template>
                    </button>
                    <template #fallback>
                        <button type="button" class="btn-block" disabled>
                            {{ $t("buttons.add_to_cart") }}
                        </button>
                    </template>
                </ClientOnly>
                <button type="button" class="featured__link" @click="details">
                    {{ $t("buttons.view_details") }}
                </button>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import type { Category, Package } from "~/types";

const props = defineProps<{ pkg: Package; category?: Category | null }>();

const { styleFor } = useCategoryTheme();
const { add, details, loading, inBasket } = usePackageActions(() => props.pkg);
const value = computed(() => packageValue(props.pkg.description));
const image = computed(() => packageImage(props.pkg, props.category));
</script>

<style lang="scss" scoped>
.featured {
    display: flex;
    align-items: center;
    gap: 36px;
    padding: 24px 36px;
    border-radius: 10px;
    background: linear-gradient(110deg, #ececf2 0%, #f1eef5 55%, #f3f3f7 100%);
    border: 1px solid #dedee6;
    box-shadow: 0 4px 0 #d3d3dc;

    @media (max-width: 599px) {
        flex-direction: column;
        align-items: stretch;
        padding: 24px 20px;
    }

    &__art {
        position: relative;
        flex: none;
        display: grid;
        place-items: center;
        width: 184px;
        height: 166px;
        padding: 18px;
        border: 0;
        border-radius: 8px;
        cursor: pointer;
        background: radial-gradient(
                circle at 50% 120%,
                rgba(255, 255, 255, 0.2),
                transparent 60%
            ),
            linear-gradient(160deg, var(--tone-dark), var(--tone));
        box-shadow: 0 4px 0 color-mix(in srgb, var(--tone-dark) 75%, #000);

        @media (max-width: 599px) {
            width: 100%;
        }

        img {
            height: 128px;
            width: auto;
            max-width: 100%;
            object-fit: contain;
            image-rendering: pixelated;
            filter: drop-shadow(0 6px 6px rgba(0, 0, 0, 0.3));
            transition: transform 0.2s ease;
        }

        &:hover img {
            transform: scale(1.05);
        }
    }

    &__value {
        position: absolute;
        top: -13px;
        left: 50%;
        transform: translateX(-50%);
    }

    &__placeholder {
        font-family: var(--font-logo);
        font-size: 4rem;
        color: rgba(255, 255, 255, 0.6);
    }

    &__info {
        display: flex;
        flex-direction: column;
        gap: 6px;
    }

    &__name {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: 1.5rem;
        line-height: 1.2;
        margin: 2px 0 0;
        color: var(--text);
    }

    &__price {
        font-weight: 800;
        font-size: 1.3rem;
        color: var(--text);
        margin-bottom: 10px;
    }

    &__actions {
        display: flex;
        align-items: center;
        gap: 14px;
    }

    &__link {
        border: 0;
        background: none;
        padding: 0;
        font: inherit;
        font-size: 0.68rem;
        font-weight: 600;
        color: var(--text-dim);
        cursor: pointer;

        &:hover {
            color: var(--text);
            text-decoration: underline;
        }
    }
}
</style>
