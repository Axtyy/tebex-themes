<template>
    <div class="rank-actions">
        <ClientOnly>
            <button
                type="button"
                :class="[
                    'btn-store btn-store--lg',
                    { 'btn-store--done': inBasket },
                ]"
                :disabled="loading"
                @click="add()"
            >
                <Loader v-if="loading" size="18px" />
                <template v-else>
                    <Icon :name="inBasket ? 'check' : 'cart'" size="18px" />
                    {{
                        inBasket
                            ? $t("buttons.in_basket")
                            : $t("buttons.buy_rank")
                    }}
                </template>
            </button>
            <button
                v-if="!pkg.disable_gifting"
                type="button"
                class="btn-icon rank-actions__gift"
                :title="$t('buttons.gift')"
                :aria-label="$t('buttons.gift')"
                @click="gift"
            >
                <Icon name="gift" size="18px" />
            </button>
            <template #fallback>
                <button type="button" class="btn-store btn-store--lg" disabled>
                    {{ $t("buttons.buy_rank") }}
                </button>
            </template>
        </ClientOnly>
    </div>
</template>

<script setup lang="ts">
import type { Package } from "~/types";

const props = defineProps<{ pkg: Package }>();
const { add, gift, loading, inBasket } = usePackageActions(() => props.pkg);
</script>

<style lang="scss" scoped>
.rank-actions {
    display: flex;
    gap: 8px;

    &__gift {
        width: 52px;
        height: 52px;
    }
}
</style>
