<template>
    <div class="cart">
        <CartItem
            v-for="item in items"
            :key="item.id"
            :item="item"
            :loading="itemsLoading.has(item.id)"
            @remove="emit('remove', $event)"
        />

        <div v-if="items.length === 0" class="cart__empty">
            <span class="cart__empty-icon"
                ><Icon name="cart" size="28px"
            /></span>
            <strong>{{ $t("cart.empty") }}</strong>
            <span>{{ $t("cart.empty_hint") }}</span>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { PackageInBasket } from "~/types";

interface CartProps {
    items: PackageInBasket[];
    itemsLoading: Set<number>;
}

defineProps<CartProps>();

const emit = defineEmits<{
    remove: [id: number];
}>();
</script>

<style lang="scss" scoped>
@use "~/assets/styles/settings" as *;

.cart {
    display: flex;
    flex-direction: column;
    width: 100%;

    gap: $cart-gap;
    padding: $cart-padding;
}

.cart__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    margin: 40px auto;
    text-align: center;
    color: var(--text-dim);
    font-size: 0.9rem;

    strong {
        color: var(--white);
        font-size: 1rem;
    }
}

.cart__empty-icon {
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    margin-bottom: 8px;
    border-radius: 16px;
    background: var(--panel);
    border: 1px solid var(--line);
    color: var(--muted);
}
</style>
