<template>
    <Sidebar v-model="isActive" class="basket">
        <template #header>
            <div class="basket__head">
                <div>
                    <h4 class="basket__title">{{ $t("cart.title") }}</h4>
                    <span class="basket__sub">
                        {{ $t("cart.items", itemCount) }}
                    </span>
                </div>
                <button
                    type="button"
                    class="basket__close"
                    :aria-label="$t('buttons.close')"
                    @click="uiStore.toggleItem('cart-sidebar')"
                >
                    <Icon name="close" size="18px" />
                </button>
            </div>
        </template>

        <Cart
            :items="basketStore.basket?.packages ?? []"
            :items-loading="basketStore.packagesLoading"
            @remove="basketStore.removePackageFromBasket($event)"
        />

        <template #actions>
            <BasketCodes v-if="itemCount > 0" />

            <div v-if="basketStore.basket?.total_price" class="basket__totals">
                <div class="basket__row">
                    <span>{{ $t("cart.subtotal") }}</span>
                    <span>{{
                        $n(basketStore.basket.base_price, "currency")
                    }}</span>
                </div>
                <div v-if="basketStore.basket.sales_tax" class="basket__row">
                    <span>{{ $t("cart.tax") }}</span>
                    <span>{{
                        $n(basketStore.basket.sales_tax, "currency")
                    }}</span>
                </div>
                <div class="basket__row basket__row--total">
                    <span>{{ $t("cart.total") }}</span>
                    <span>{{
                        $n(basketStore.basket.total_price, "currency")
                    }}</span>
                </div>
            </div>

            <button
                type="button"
                class="btn-block btn-block--wide basket__checkout"
                :disabled="
                    !basketStore.basket?.ident ||
                    basketStore.basket.packages.length === 0
                "
                @click="checkout"
            >
                {{ $t("buttons.checkout") }}
                <Icon name="arrow-right" size="18px" />
            </button>
            <p class="basket__secure">{{ $t("cart.secure") }}</p>
        </template>
    </Sidebar>
</template>

<script setup lang="ts">
import { isClient } from "@vueuse/core";
import confetti from "canvas-confetti";
import { defu } from "defu";

const basketStore = useBasketStore();
const uiStore = useUIStore();
const toastStore = useToastStore();
const authStore = useAuthStore();

const isActive = computed({
    get() {
        return uiStore.isItemActive("cart-sidebar");
    },
    set(value) {
        uiStore.toggleItem("cart-sidebar", value);
    },
});

const { t } = useI18n();
const appConfig = useAppConfig();

const itemCount = computed(() =>
    (basketStore.basket?.packages ?? []).reduce(
        (total, item) => total + (item.in_basket?.quantity ?? 1),
        0,
    ),
);

const celerate = () => {
    // do this for 300 miliseconds
    const duration = 300;
    const end = Date.now() + duration;

    (function frame() {
        // launch a few confetti from the left edge
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
        });
        // and launch a few from the right edge
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
        });

        // keep going until we are out of time
        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
};

const onPaymentComplete = () => {
    toastStore.addToast(
        t("checkout.completed.subtitle"),
        {
            type: "success",
        },
        t("checkout.completed.title"),
    );

    if (appConfig.confetti) {
        // It's party time! 🎉
        celerate();
    }

    // Log the user out
    authStore.logout();
};

onMounted(async () => {
    await until(() => window?.Tebex).toBeTruthy();

    basketStore.getBasket();

    if (isClient) {
        window.Tebex.checkout.on("payment_complete", onPaymentComplete);

        window.Tebex.checkout.on("close", () => {
            // Refresh the basket
            if (basketStore.basket?.ident) {
                basketStore.getBasket();
            }
        });
    }
});

const checkout = async () => {
    if (!basketStore.basket?.ident) {
        return;
    }

    uiStore.toggleItem("cart-sidebar");

    const config = defu<TebexCheckoutConfig, [{ ident: string }]>(
        appConfig.tebexJsConfig,
        {
            ident: basketStore.basket?.ident,
        },
    );

    if (isClient) {
        window.Tebex.checkout.init(config);

        window.Tebex.checkout.launch();
    }
};

if (appConfig.showCartOnAdd) {
    watch(
        () => basketStore.packages,
        (newValue, oldValue) => {
            if (newValue.size > oldValue.size) {
                isActive.value = true;
            }
        },
    );
}
</script>

<style lang="scss" scoped>
.basket {
    &__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
    }

    &__title {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: 1.4rem;
        text-transform: uppercase;
        margin: 0;
        line-height: 1.2;
    }

    &__sub {
        color: var(--text-dim);
        font-size: 0.85rem;
        font-weight: 600;
    }

    &__totals {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 16px 0;
        margin-top: 4px;
        border-top: 1px solid var(--line);
    }

    &__row {
        display: flex;
        justify-content: space-between;
        color: var(--text-soft);
        font-size: 0.92rem;

        &--total {
            margin-top: 4px;
            color: var(--text);
            font-family: var(--font-display);
            font-weight: 800;
            font-size: 1.3rem;
        }
    }

    &__checkout {
        width: 100%;
        height: 48px;
        font-size: 0.78rem;
    }

    &__close {
        display: grid;
        place-items: center;
        width: 36px;
        height: 36px;
        border-radius: 8px;
        border: 0;
        background: #fff;
        color: var(--text);
        cursor: pointer;
        box-shadow: 0 3px 0 #d7d7df;
    }

    &__secure {
        margin: 10px 0 0;
        text-align: center;
        font-size: 0.78rem;
        color: var(--muted);
    }
}
</style>
