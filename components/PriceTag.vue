<template>
    <div :class="['price-tag', `price-tag--${size}`]">
        <span class="price-tag__now">{{ $n(price, "currency") }}</span>
        <span v-if="hasDiscount" class="price-tag__was">
            {{ $n(pkg.base_price, "currency") }}
        </span>
        <span v-if="isSubscription" class="price-tag__period">
            {{ $t("package.subscription") }}
        </span>
    </div>
</template>

<script setup lang="ts">
import type { Package } from "~/types";

const props = withDefaults(
    defineProps<{ pkg: Package; size?: "md" | "lg" }>(),
    { size: "md" },
);

// Price before tax with any sale applied. Tax is added at checkout.
const price = computed(() =>
    Math.max(0, (props.pkg.base_price ?? 0) - (props.pkg.discount ?? 0)),
);
const hasDiscount = computed(() => (props.pkg.discount ?? 0) > 0);
const isSubscription = computed(() => props.pkg.type === "subscription");
</script>

<style lang="scss" scoped>
.price-tag {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 4px 8px;

    &__now {
        font-family: var(--font-display);
        font-weight: 800;
        color: var(--white);
        font-size: 1.35rem;
    }

    &__was {
        color: var(--muted);
        text-decoration: line-through;
        font-size: 0.9rem;
        font-weight: 600;
    }

    &__period {
        color: var(--text-dim);
        font-size: 0.8rem;
        font-weight: 600;
    }

    &--lg &__now {
        font-size: 2rem;
    }
}
</style>
