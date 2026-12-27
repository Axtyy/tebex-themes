<template>
    <Modal v-model="open" width="480px" bare @close="close">
        <div v-if="pkg" class="pm" :style="styleFor(category)">
            <div class="pm__head">
                <img v-if="image" :src="image" :alt="pkg.name" />
                <span v-else class="pm__placeholder">{{
                    pkg.name.charAt(0)
                }}</span>
            </div>

            <div class="pm__body">
                <span class="eyebrow">{{
                    category?.name ?? pkg.category?.name
                }}</span>
                <h3 class="pm__name">{{ pkg.name }}</h3>

                <!-- Gift -->
                <template v-if="view === 'gift'">
                    <label class="field-label" for="gift-user">
                        {{
                            $t("gift.input_placeholder", {
                                gameTypeName: appConfig.gameTypeName,
                            })
                        }}
                    </label>
                    <input
                        id="gift-user"
                        v-model="giftUser"
                        class="text-input"
                        :placeholder="$t('login.placeholder')"
                        autocomplete="off"
                        @keyup.enter="submitGift"
                    />
                </template>

                <!-- Variables -->
                <template v-else-if="view === 'variables'">
                    <div v-if="variablesPending" class="pm__loading">
                        <Loader size="28px" />
                    </div>
                    <div
                        v-for="variable in variables"
                        :key="variable.id"
                        class="pm__variable"
                    >
                        <Dropdown
                            v-if="variable.options?.length"
                            :name="variable.identifier"
                            :label="variable.description"
                            v-model="variableData[variable.identifier]"
                            :options="variable.options"
                            value-key="id"
                        />
                        <template v-else>
                            <label
                                class="field-label"
                                :for="`var-${variable.id}`"
                            >
                                {{ variable.description }}
                            </label>
                            <input
                                :id="`var-${variable.id}`"
                                v-model="variableData[variable.identifier]"
                                class="text-input"
                                :type="
                                    variable.type === 'numeric'
                                        ? 'number'
                                        : 'text'
                                "
                            />
                        </template>
                    </div>
                </template>

                <!-- Details -->
                <template v-else>
                    <div v-if="options.length > 1" class="tiers">
                        <button
                            v-for="option in options"
                            :key="option.qty"
                            type="button"
                            :class="[
                                'tier',
                                { 'tier--active': option.qty === selectedQty },
                            ]"
                            @click="selectedQty = option.qty"
                        >
                            <strong>{{ option.qty }}x</strong>
                            <small>{{ option.note }}</small>
                        </button>
                    </div>

                    <p class="pm__line">{{ selected.pkg.name }}</p>

                    <div
                        v-if="pkg.description"
                        class="rich-text pm__desc"
                        v-html="pkg.description"
                    ></div>
                </template>
            </div>

            <footer class="pm__foot">
                <span class="pm__price">{{ $n(footerPrice, "currency") }}</span>
                <ClientOnly>
                    <button
                        type="button"
                        class="btn-pill-dark"
                        :disabled="busy || (view === 'gift' && !giftUser)"
                        @click="submit"
                    >
                        <Loader v-if="busy" size="14px" />
                        <template v-else>
                            {{
                                view === "gift"
                                    ? $t("buttons.add_gift_to_cart")
                                    : $t("buttons.add_to_cart")
                            }}
                        </template>
                    </button>
                </ClientOnly>
            </footer>
        </div>
    </Modal>
</template>

<script setup lang="ts">
import type { Package, PackageVariable, PackageVariableData } from "~/types";

const route = useRoute();
const router = useRouter();
const { t, n } = useI18n();
const appConfig = useAppConfig();
const site = useSiteConfig();
const categoryStore = useCategoryStore();
const basketStore = useBasketStore();
const authStore = useAuthStore();
const { styleFor } = useCategoryTheme();

const packageId = computed(() => Number(route.query.package) || 0);
const view = computed(() => (route.query.view as string) || "details");

const open = computed({
    get: () => !!packageId.value,
    set: (value) => {
        if (!value) close();
    },
});

const close = () => {
    if (!route.query.package) return;
    router.replace({
        query: omitQuery(route.query, "package", "view", "target"),
    });
};

// Prefer the copy already loaded with categories, fetch if it isn't there
const found = computed(() => categoryStore.findPackage(packageId.value));
const { data: fetched } = useAsyncData(
    "package-modal",
    () =>
        packageId.value && !found.value
            ? getPackage(String(packageId.value))
            : Promise.resolve(null),
    { watch: [packageId], server: false },
);

const pkg = computed<Package | null>(
    () => found.value?.pkg ?? fetched.value ?? null,
);
const category = computed(() => found.value?.category ?? null);
const image = computed(() =>
    pkg.value ? packageImage(pkg.value, category.value) : "",
);

// Quantity options: tier packages ("3x Key") if the store has them, else plain quantity
const grouped = computed(() => {
    if (!category.value || !pkg.value) return null;
    return (
        groupTiers(category.value.packages).find(
            (p) =>
                p.id === pkg.value!.id ||
                [...(p.tiers?.values() ?? [])].some(
                    (x) => x.id === pkg.value!.id,
                ),
        ) ?? null
    );
});

const options = computed(() => {
    const base = grouped.value ?? pkg.value;
    if (!base) return [];
    const unit = packagePrice(base);

    if (grouped.value?.tiers?.size) {
        return [...grouped.value.tiers.entries()].map(([qty, tierPkg]) => {
            const price = packagePrice(tierPkg);
            const saved = qty * unit - price;
            const pct = unit > 0 ? Math.round((saved / (qty * unit)) * 100) : 0;
            return {
                qty,
                pkg: tierPkg,
                quantity: 1,
                price,
                note:
                    qty === 1
                        ? t("package.standard_price")
                        : saved > 0.004
                          ? t("package.save", {
                                pct,
                                amount: n(saved, "currency"),
                            })
                          : n(price, "currency"),
            };
        });
    }

    if (base.disable_quantity) {
        return [
            {
                qty: 1,
                pkg: base,
                quantity: 1,
                price: unit,
                note: t("package.standard_price"),
            },
        ];
    }

    return site.value.quantityTiers.map((qty) => ({
        qty,
        pkg: base,
        quantity: qty,
        price: unit * qty,
        note:
            qty === 1 ? t("package.standard_price") : n(unit * qty, "currency"),
    }));
});

const selectedQty = ref(1);
watch(packageId, () => {
    selectedQty.value =
        options.value.find((o) => o.pkg.id === packageId.value)?.qty ?? 1;
    giftUser.value = "";
});

const selected = computed(
    () =>
        options.value.find((o) => o.qty === selectedQty.value) ??
        options.value[0] ?? {
            qty: 1,
            pkg: pkg.value!,
            quantity: 1,
            price: 0,
            note: "",
        },
);

const footerPrice = computed(() =>
    view.value === "details"
        ? selected.value.price
        : packagePrice(pkg.value ?? { base_price: 0, discount: 0 }),
);

// Variables view needs the full package (variables aren't in the category list)
const { data: withVariables, pending: variablesPending } = useAsyncData(
    "package-variables",
    () =>
        view.value === "variables" && packageId.value
            ? getPackage(String(packageId.value))
            : Promise.resolve(null),
    { watch: [packageId, view], server: false },
);
const variables = computed<PackageVariable[]>(
    () => withVariables.value?.variables ?? [],
);
const variableData = reactive<PackageVariableData>({});

const giftUser = ref("");
const busy = ref(false);

const submitGift = async () => {
    if (!pkg.value || !giftUser.value) return;
    if (!authStore.isAuthenticated) {
        await router.push(authStore.getLoginRoute());
        return;
    }
    await basketStore.giftPackage(pkg.value.id, giftUser.value.trim());
    close();
};

const submit = async () => {
    if (!pkg.value || busy.value) return;
    busy.value = true;
    try {
        if (view.value === "gift") {
            await submitGift();
        } else if (view.value === "variables") {
            const target = route.query.target as string | undefined;
            if (target) {
                await basketStore.giftPackage(pkg.value.id, target, {
                    ...variableData,
                });
            } else {
                await basketStore.addPackageToBasket(pkg.value.id, 1, {
                    ...variableData,
                });
            }
            close();
        } else {
            const option = selected.value;
            const wasOpen = packageId.value;
            const basket = await basketStore.addPackageToBasket(
                option.pkg.id,
                option.quantity,
            );
            // Close unless addPackageToBasket moved us to login or variables
            if (
                basket &&
                Number(route.query.package) === wasOpen &&
                !route.query.view
            )
                close();
        }
    } finally {
        busy.value = false;
    }
};
</script>

<style lang="scss" scoped>
.pm {
    &__head {
        display: grid;
        place-items: center;
        height: 184px;
        padding: 22px 40px;
        overflow: hidden;
        background: radial-gradient(
                120% 120% at 100% 100%,
                rgba(255, 255, 255, 0.22),
                transparent 60%
            ),
            linear-gradient(135deg, var(--tone-dark), var(--tone));

        img {
            height: 140px;
            width: auto;
            max-width: 100%;
            object-fit: contain;
            image-rendering: pixelated;
            filter: drop-shadow(0 8px 8px rgba(0, 0, 0, 0.3));
        }
    }

    &__placeholder {
        font-family: var(--font-logo);
        font-size: 5rem;
        color: rgba(255, 255, 255, 0.5);
    }

    &__body {
        padding: 24px 28px 4px;
        max-height: 48dvh;
        overflow-y: auto;
    }

    &__name {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: 1.4rem;
        margin: 4px 0 14px;
        color: var(--text);
    }

    &__line {
        font-size: 0.72rem;
        font-weight: 700;
        color: var(--text);
        margin: 18px 0 10px;
    }

    &__desc {
        margin-bottom: 8px;
    }

    &__loading {
        display: grid;
        place-items: center;
        padding: 20px;
    }

    &__variable {
        margin-bottom: 10px;
    }

    &__foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        margin: 0 28px;
        padding: 18px 0 24px;
        border-top: 1px solid #ececf1;
    }

    &__price {
        font-weight: 800;
        font-size: 1.05rem;
        color: var(--text);
    }
}

.tiers {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
}

.tier {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 9px 4px;
    border-radius: 7px;
    border: 1px solid #f3cfd8;
    background: #fdf1f4;
    color: var(--text);
    cursor: pointer;
    font: inherit;
    transition:
        background 0.15s ease,
        border-color 0.15s ease;

    strong {
        font-size: 0.72rem;
        font-weight: 800;
    }

    small {
        font-size: 0.5rem;
        font-weight: 600;
        color: var(--text-dim);
        white-space: nowrap;
    }

    &:hover {
        border-color: var(--brand);
    }

    &--active {
        background: var(--brand);
        border-color: var(--brand);
        color: #fff;

        small {
            color: rgba(255, 255, 255, 0.9);
        }
    }
}

.field-label {
    display: block;
    font-size: 0.68rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 6px;
}

.text-input {
    width: 100%;
    height: 44px;
    padding: 0 14px;
    border-radius: 10px;
    border: 1px solid #dfdfe7;
    background: #f7f7fa;
    font: inherit;
    font-size: 0.8rem;
    color: var(--text);
    outline: none;
    margin-bottom: 12px;
    transition: border-color 0.15s ease;

    &:focus {
        border-color: var(--brand);
        background: #fff;
    }
}
</style>
