<template>
    <div class="codes">
        <form class="codes__form" @submit.prevent="apply('coupon')">
            <input
                v-model="coupon"
                class="codes__input"
                :placeholder="$t('cart.coupon')"
                autocomplete="off"
            />
            <button
                type="submit"
                class="codes__btn"
                :disabled="!coupon || busy === 'coupon'"
            >
                <Loader v-if="busy === 'coupon'" size="16px" />
                <template v-else>{{ $t("buttons.apply") }}</template>
            </button>
        </form>

        <form
            v-if="!basket?.creator_code"
            class="codes__form"
            @submit.prevent="apply('creator')"
        >
            <input
                v-model="creator"
                class="codes__input"
                :placeholder="$t('cart.creator_code')"
                autocomplete="off"
            />
            <button
                type="submit"
                class="codes__btn"
                :disabled="!creator || busy === 'creator'"
            >
                <Loader v-if="busy === 'creator'" size="16px" />
                <template v-else>{{ $t("buttons.apply") }}</template>
            </button>
        </form>

        <div v-if="applied.length" class="codes__applied">
            <span
                v-for="code in applied"
                :key="code.type + code.value"
                class="codes__chip"
            >
                <Icon name="tag" size="13px" />
                {{ code.value }}
                <button
                    type="button"
                    :aria-label="$t('buttons.remove')"
                    @click="remove(code.type, code.value)"
                >
                    <Icon name="close" size="12px" />
                </button>
            </span>
        </div>
    </div>
</template>

<script setup lang="ts">
const basketStore = useBasketStore();
const toastStore = useToastStore();
const { t } = useI18n();

const basket = computed(() => basketStore.basket);
const coupon = ref("");
const creator = ref("");
const busy = ref<"coupon" | "creator" | null>(null);

const applied = computed(() => [
    ...(basket.value?.coupons ?? []).map((c) => ({
        type: "coupon" as const,
        value: c.code,
    })),
    ...(basket.value?.creator_code
        ? [{ type: "creator" as const, value: basket.value.creator_code }]
        : []),
]);

const apply = async (type: "coupon" | "creator") => {
    const ident = basket.value?.ident;
    const value = (type === "coupon" ? coupon.value : creator.value).trim();
    if (!ident || !value) return;

    busy.value = type;
    try {
        if (type === "coupon") {
            await applyCoupon(ident, value);
            coupon.value = "";
        } else {
            await applyCreatorCode(ident, value);
            creator.value = "";
        }
        await basketStore.getBasket();
        toastStore.addToast(t("messages.success.code_applied"), {
            type: "success",
        });
    } catch {
        // useAPI already shows the error toast
    } finally {
        busy.value = null;
    }
};

const remove = async (type: "coupon" | "creator", value: string) => {
    const ident = basket.value?.ident;
    if (!ident) return;
    try {
        if (type === "coupon") await removeCoupon(ident, value);
        else await removeCreatorCode(ident, value);
        await basketStore.getBasket();
    } catch {
        // error toast already shown
    }
};
</script>

<style lang="scss" scoped>
.codes {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-bottom: 12px;

    &__form {
        display: flex;
        gap: 6px;
    }

    &__input {
        flex: 1;
        min-width: 0;
        height: 40px;
        padding: 0 12px;
        border-radius: 9px;
        border: 1px solid var(--line);
        background: var(--panel);
        color: var(--white);
        font-size: 0.88rem;
        outline: none;
        transition: border-color 0.15s ease;

        &::placeholder {
            color: var(--muted);
        }

        &:focus {
            border-color: var(--accent);
        }
    }

    &__btn {
        flex: none;
        min-width: 72px;
        height: 40px;
        padding: 0 12px;
        display: grid;
        place-items: center;
        border-radius: 9px;
        border: 1px solid var(--line);
        background: var(--panel-2);
        color: var(--white);
        font-weight: 700;
        font-size: 0.85rem;
        cursor: pointer;

        &:disabled {
            opacity: 0.5;
            cursor: default;
        }
    }

    &__applied {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
    }

    &__chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 6px 4px 9px;
        border-radius: 7px;
        background: rgba(255, 178, 30, 0.12);
        color: var(--accent);
        font-size: 0.8rem;
        font-weight: 700;

        button {
            display: grid;
            place-items: center;
            border: 0;
            background: none;
            color: inherit;
            cursor: pointer;
            padding: 2px;
        }
    }
}
</style>
