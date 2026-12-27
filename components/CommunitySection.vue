<template>
    <div v-if="data?.purchases?.length || data?.goal" class="community">
        <section v-if="data.purchases.length" class="panel">
            <header class="panel__head">
                <div>
                    <span class="eyebrow">
                        {{
                            $t("home.community_eyebrow", {
                                name: site.storeName,
                            })
                        }}
                    </span>
                    <h3 class="panel__title">
                        {{ $t("home.recent_purchases") }}
                    </h3>
                </div>
                <span class="panel__note">{{ site.communityTagline }}</span>
            </header>

            <div class="purchases">
                <div
                    v-for="(purchase, i) in data.purchases"
                    :key="purchase.username + i"
                    class="purchase"
                >
                    <img
                        @error="onHeadError"
                        :src="headUrl(purchase.username, 64)"
                        :alt="purchase.username"
                        width="32"
                        height="32"
                        loading="lazy"
                    />
                    <strong>{{ purchase.username }}</strong>
                    <span>{{ purchase.package }}</span>
                </div>
            </div>
        </section>

        <section v-if="data.goal" class="panel panel--goal">
            <h3 class="panel__title">{{ data.goal.name }}</h3>
            <div
                class="goal"
                role="progressbar"
                :aria-valuenow="percent"
                aria-valuemin="0"
                aria-valuemax="100"
            >
                <div
                    class="goal__fill"
                    :style="{ width: `${Math.min(percent, 100)}%` }"
                ></div>
            </div>
            <span class="goal__label">
                {{
                    $t("home.goal_progress", {
                        percent: percent.toFixed(1).replace(/\.0$/, ""),
                    })
                }}
            </span>
        </section>
    </div>
</template>

<script setup lang="ts">
const site = useSiteConfig();

const { data } = await useFetch<{
    purchases: { username: string; package: string }[];
    goal: { name: string; percentage: number } | null;
    featuredPackageId: number | null;
}>("/api/store/community", { key: "community" });

const percent = computed(() => Number(data.value?.goal?.percentage ?? 0));
</script>

<style lang="scss" scoped>
.community {
    display: flex;
    flex-direction: column;
    gap: 28px;
}

.panel {
    padding: 24px;
    border-radius: 10px;
    background: #efeff3;
    border: 1px solid #e0e0e7;
    box-shadow: 0 4px 0 #d8d8e0;

    &__head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 18px;
    }

    &__title {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: 1.2rem;
        margin: 2px 0 0;
        color: var(--text);
    }

    &__note {
        font-size: 0.6rem;
        color: var(--muted);
    }

    &--goal {
        text-align: center;
        padding: 30px 24px 22px;

        .panel__title {
            margin-bottom: 18px;
        }
    }
}

.purchases {
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(5, 1fr);

    @media (max-width: 759px) {
        grid-template-columns: repeat(2, 1fr);
    }
}

.purchase {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 16px 10px;
    border-radius: 6px;
    background: #fff;
    border: 1px solid #e6e6ec;
    box-shadow: 0 3px 0 #e1e1e8;
    text-align: center;
    min-width: 0;

    img {
        width: 34px;
        height: 34px;
        border-radius: 3px;
        image-rendering: pixelated;
        margin-bottom: 4px;
    }

    strong {
        font-size: 0.66rem;
        font-weight: 700;
        color: var(--text);
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    span {
        font-size: 0.62rem;
        font-weight: 600;
        color: var(--text-dim);
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
}

.goal {
    height: 14px;
    border-radius: 999px;
    background: #dcdce3;
    overflow: hidden;

    &__fill {
        height: 100%;
        border-radius: inherit;
        background-color: #2a9468;
        background-image: repeating-linear-gradient(
            -45deg,
            rgba(255, 255, 255, 0.16) 0 12px,
            transparent 12px 24px
        );
        background-size: 34px 34px;
        animation: stripes 1.2s linear infinite;
        transition: width 0.8s ease;
    }

    &__label {
        display: block;
        margin-top: 12px;
        font-size: 0.68rem;
        font-weight: 700;
        color: #1f7350;
    }
}

@keyframes stripes {
    to {
        background-position: 34px 0;
    }
}
</style>
