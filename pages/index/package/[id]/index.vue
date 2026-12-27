<template>
    <Modal v-model="open" width="760px" @hidden="router.push('/')">
        <div v-if="pkg && !pending" class="pkg">
            <div class="pkg__media">
                <img v-if="pkg.image" :src="pkg.image" :alt="pkg.name" />
            </div>

            <div class="pkg__info">
                <span class="pkg__category">{{ pkg.category?.name }}</span>
                <h3 class="pkg__name">{{ pkg.name }}</h3>
                <PriceTag :pkg="pkg" size="lg" />

                <div class="pkg__buy">
                    <div v-if="!pkg.disable_quantity" class="qty">
                        <button
                            type="button"
                            :aria-label="$t('package.less')"
                            :disabled="quantity <= 1"
                            @click="quantity--"
                        >
                            <Icon name="dash" size="16px" />
                        </button>
                        <span>{{ quantity }}</span>
                        <button
                            type="button"
                            :aria-label="$t('package.more')"
                            @click="quantity++"
                        >
                            <Icon name="plus" size="16px" />
                        </button>
                    </div>
                    <button
                        type="button"
                        class="btn-store btn-store--lg"
                        :disabled="loading"
                        @click="addAndClose"
                    >
                        <Loader v-if="loading" size="18px" />
                        <template v-else>
                            <Icon name="cart" size="18px" />
                            {{ $t("buttons.add_to_cart") }}
                        </template>
                    </button>
                    <button
                        v-if="!pkg.disable_gifting"
                        type="button"
                        class="btn-icon pkg__gift"
                        :title="$t('buttons.gift')"
                        :aria-label="$t('buttons.gift')"
                        @click="gift"
                    >
                        <Icon name="gift" size="18px" />
                    </button>
                </div>
            </div>

            <div
                v-if="pkg.description"
                class="pkg__desc rich-text"
                v-html="pkg.description"
            ></div>
        </div>
        <div v-else class="d-flex align-center justify-center ma-6">
            <Loader size="56px" />
        </div>
    </Modal>
</template>

<script setup lang="ts">
import type { Package } from "~/types";

definePageMeta({
    scrollToTop: false,
});

const router = useRouter();
const { open } = useModalPage();
const route = useRoute();
const id = computed(() => route.params.id as string);
const { t } = useI18n();

const { data: pkg, error, pending } = useAsyncData(() => getPackage(id.value));

if (error.value) {
    showError({ message: t("error.page_not_found"), statusCode: 404 });
}

const quantity = ref(1);
const { add, gift, loading } = usePackageActions(
    () => (pkg.value ?? { id: Number(id.value) }) as Package,
);

const addAndClose = async () => {
    await add(quantity.value);
    open.value = false;
};

useHead({
    title: () => t("titles.package", { name: pkg.value?.name }),
    meta: [
        {
            name: "description",
            content: () => stripHtml(pkg.value?.description).slice(0, 160),
        },
    ],
});
</script>

<style scoped lang="scss">
@use "~/assets/styles/tools";

.pkg {
    display: grid;
    gap: 22px;

    @include tools.media-breakpoint-up("sm") {
        grid-template-columns: 220px 1fr;
    }

    &__media {
        display: grid;
        place-items: center;
        aspect-ratio: 1;
        border-radius: var(--radius);
        background: radial-gradient(
                circle at 50% 120%,
                rgba(255, 178, 30, 0.2),
                transparent 60%
            ),
            var(--panel-2);
        padding: 24px;

        img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
            filter: drop-shadow(0 16px 20px rgba(0, 0, 0, 0.5));
        }
    }

    &__info {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 10px;
    }

    &__category {
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--accent);
    }

    &__name {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: 2rem;
        line-height: 1.1;
        text-transform: uppercase;
        margin: 0;
    }

    &__buy {
        display: flex;
        gap: 8px;
        margin-top: 10px;
    }

    &__gift {
        width: 52px;
        height: 52px;
    }

    &__desc {
        grid-column: 1 / -1;
        padding-top: 18px;
        border-top: 1px solid var(--line);
        max-height: 40vh;
        overflow: auto;
    }
}

.qty {
    display: flex;
    align-items: center;
    height: 52px;
    border-radius: 10px;
    border: 1px solid var(--line);
    background: var(--panel-2);

    button {
        display: grid;
        place-items: center;
        width: 38px;
        height: 100%;
        border: 0;
        background: none;
        color: var(--text-soft);
        cursor: pointer;

        &:disabled {
            opacity: 0.35;
            cursor: default;
        }
    }

    span {
        min-width: 24px;
        text-align: center;
        font-weight: 800;
    }
}
</style>
