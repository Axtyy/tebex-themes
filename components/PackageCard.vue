<template>
    <article class="package-card">
        <button
            type="button"
            class="package-card__media"
            @click="details"
            :aria-label="$t('package.view', { name: pkg.name })"
        >
            <span v-if="pkg.discount > 0" class="package-card__badge">
                <Icon name="tag" size="14px" />
                {{ $t("package.sale") }}
            </span>
            <img
                v-if="pkg.image"
                :src="pkg.image"
                :alt="pkg.name"
                loading="lazy"
            />
            <span v-else class="package-card__placeholder">
                {{ pkg.name.charAt(0) }}
            </span>
        </button>

        <div class="package-card__body">
            <h3 class="package-card__name" @click="details">{{ pkg.name }}</h3>
            <p v-if="summary" class="package-card__summary">{{ summary }}</p>
            <PriceTag :pkg="pkg" class="package-card__price" />
        </div>

        <div class="package-card__actions">
            <ClientOnly>
                <button
                    type="button"
                    :class="['btn-store', { 'btn-store--done': inBasket }]"
                    :disabled="loading"
                    @click="add()"
                >
                    <Loader v-if="loading" size="18px" />
                    <template v-else>
                        <Icon :name="inBasket ? 'check' : 'plus'" size="18px" />
                        {{
                            inBasket
                                ? $t("buttons.add_another")
                                : $t("buttons.add_to_cart")
                        }}
                    </template>
                </button>
                <button
                    v-if="!pkg.disable_gifting"
                    type="button"
                    class="btn-icon"
                    :title="$t('buttons.gift')"
                    :aria-label="$t('buttons.gift')"
                    @click="gift"
                >
                    <Icon name="gift" size="18px" />
                </button>
                <template #fallback>
                    <button type="button" class="btn-store" disabled>
                        {{ $t("buttons.add_to_cart") }}
                    </button>
                </template>
            </ClientOnly>
        </div>
    </article>
</template>

<script setup lang="ts">
import type { Package } from "~/types";

const props = defineProps<{ pkg: Package }>();

const { add, gift, details, loading, inBasket } = usePackageActions(
    () => props.pkg,
);

const summary = computed(() => summarize(props.pkg.description, 90));
</script>

<style lang="scss" scoped>
.package-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    border-radius: var(--radius);
    background: var(--panel);
    border: 1px solid var(--line);
    overflow: hidden;
    transition:
        transform 0.2s ease,
        border-color 0.2s ease,
        box-shadow 0.2s ease;

    &:hover {
        transform: translateY(-3px);
        border-color: var(--line-strong);
        box-shadow: var(--shadow-lg);

        .package-card__media img {
            transform: scale(1.06) translateY(-2px);
        }
    }

    &__media {
        position: relative;
        display: grid;
        place-items: center;
        aspect-ratio: 16 / 11;
        padding: 22px;
        border: 0;
        cursor: pointer;
        background: radial-gradient(
                circle at 50% 120%,
                rgba(255, 178, 30, 0.18),
                transparent 60%
            ),
            linear-gradient(180deg, var(--panel-2), var(--panel));

        img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            filter: drop-shadow(0 14px 18px rgba(0, 0, 0, 0.45));
            transition: transform 0.3s ease;
        }
    }

    &__placeholder {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: 3rem;
        color: var(--line-strong);
    }

    &__badge {
        position: absolute;
        top: 12px;
        left: 12px;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 9px;
        border-radius: 7px;
        font-size: 0.72rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        background: var(--danger);
        color: #fff;
    }

    &__body {
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 16px 18px 6px;
        flex: 1;
    }

    &__name {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 1.1rem;
        line-height: 1.3;
        margin: 0;
        cursor: pointer;
    }

    &__summary {
        margin: 0;
        color: var(--text-dim);
        font-size: 0.86rem;
        line-height: 1.45;
    }

    &__price {
        margin-top: auto;
        padding-top: 8px;
    }

    &__actions {
        display: flex;
        gap: 8px;
        padding: 12px 18px 18px;
    }
}
</style>
