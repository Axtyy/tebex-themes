<template>
    <article class="card">
        <span v-if="value" class="value-badge card__value">
            {{ $t("package.value", { value }) }}
        </span>

        <button type="button" class="card__art" @click="details">
            <span class="card__tip">{{ $t("package.click_for_details") }}</span>
            <img
                v-if="pkg.image"
                :src="pkg.image"
                :alt="pkg.name"
                loading="lazy"
            />
            <span v-else class="card__placeholder">{{
                pkg.name.charAt(0)
            }}</span>
        </button>

        <h3 class="card__name" @click="details">{{ selected.name }}</h3>
        <div class="card__price">
            <span>{{ $n(packagePrice(selected), "currency") }}</span>
            <s v-if="selected.discount > 0">{{
                $n(selected.base_price, "currency")
            }}</s>
        </div>

        <div v-if="tierList.length > 1" class="card__tiers">
            <button
                v-for="[qty, tierPkg] in tierList"
                :key="qty"
                type="button"
                :class="[
                    'card__tier',
                    { 'card__tier--active': tierPkg.id === selected.id },
                ]"
                @click="selectedId = tierPkg.id"
            >
                <strong>{{ qty }}x</strong>
            </button>
        </div>

        <ClientOnly>
            <button
                type="button"
                :class="[
                    'btn-block btn-block--wide',
                    { 'btn-block--done': inBasket },
                ]"
                :disabled="loading"
                @click="add(1, selected.id)"
            >
                <Loader v-if="loading" size="14px" />
                <template v-else>
                    {{
                        inBasket
                            ? $t("buttons.add_another")
                            : $t("buttons.add_to_cart")
                    }}
                </template>
            </button>
            <template #fallback>
                <button
                    type="button"
                    class="btn-block btn-block--wide"
                    disabled
                >
                    {{ $t("buttons.add_to_cart") }}
                </button>
            </template>
        </ClientOnly>
    </article>
</template>

<script setup lang="ts">
import type { Package } from "~/types";

const props = defineProps<{ pkg: PackageWithTiers }>();

const selectedId = ref(props.pkg.id);
const tierList = computed(() => [...(props.pkg.tiers?.entries() ?? [])]);
const selected = computed<Package>(
    () =>
        tierList.value.find(([, p]) => p.id === selectedId.value)?.[1] ??
        props.pkg,
);

const { add, details, loading, inBasket } = usePackageActions(
    () => selected.value,
);
const value = computed(() => packageValue(props.pkg.description));
</script>

<style lang="scss" scoped>
.card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 26px 22px 22px;
    border-radius: 10px;
    background: linear-gradient(180deg, #ececf1, #e6e6ec);
    border: 1px solid #dddde5;
    box-shadow: 0 5px 0 #d2d2da;
    text-align: center;
    transition: transform 0.15s ease;

    &:hover {
        transform: translateY(-3px);
    }

    &__value {
        position: absolute;
        top: -14px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 1;
    }

    &__art {
        position: relative;
        display: grid;
        place-items: center;
        width: 100%;
        height: 170px;
        padding: 6px;
        border: 0;
        background: none;
        cursor: pointer;

        img {
            height: 150px;
            width: auto;
            max-width: 82%;
            object-fit: contain;
            image-rendering: pixelated;
            filter: drop-shadow(0 6px 5px rgba(0, 0, 0, 0.18));
            transition: transform 0.2s ease;
        }

        &:hover {
            img {
                transform: scale(1.05);
            }

            .card__tip {
                opacity: 1;
                transform: translate(-50%, 0);
            }
        }
    }

    &__tip {
        position: absolute;
        top: 0;
        left: 50%;
        z-index: 2;
        transform: translate(-50%, 4px);
        padding: 4px 9px;
        border-radius: 3px;
        background: #1b1b21;
        color: #fff;
        font-size: 0.56rem;
        font-weight: 600;
        white-space: nowrap;
        opacity: 0;
        pointer-events: none;
        transition:
            opacity 0.15s ease,
            transform 0.15s ease;
    }

    &__placeholder {
        font-family: var(--font-logo);
        font-size: 4.5rem;
        color: #c9c9d3;
    }

    &__name {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: 1.12rem;
        margin: 4px 0 0;
        color: var(--text);
        cursor: pointer;
    }

    &__price {
        display: flex;
        align-items: baseline;
        gap: 8px;
        margin-bottom: 6px;

        span {
            font-weight: 800;
            font-size: 1.1rem;
            color: var(--text);
        }

        s {
            font-size: 0.75rem;
            font-weight: 600;
            color: var(--muted);
        }
    }

    &__tiers {
        display: flex;
        gap: 6px;
        width: 100%;
    }

    &__tier {
        flex: 1;
        height: 38px;
        border: 0;
        border-radius: 6px;
        background: color-mix(in srgb, var(--tone-dark) 12%, #fff);
        color: var(--tone-dark);
        font: inherit;
        font-size: 0.72rem;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 3px 0 color-mix(in srgb, var(--tone-dark) 25%, #fff);

        &--active {
            background: var(--tone-dark);
            color: #fff;
            box-shadow: 0 3px 0 color-mix(in srgb, var(--tone-dark) 65%, #000);
        }
    }

    .btn-block:not(.btn-block--done) {
        background: var(--tone-dark);
        box-shadow: 0 3px 0 color-mix(in srgb, var(--tone-dark) 60%, #000);
    }
}
</style>
