<template>
    <div class="ranks">
        <div
            class="ranks__grid"
            :style="{ '--cols': Math.min(ranks.length, 4) }"
        >
            <article
                v-for="rank in ranks"
                :key="rank.pkg.id"
                :class="['rank-card', { 'rank-card--featured': rank.featured }]"
                :style="{ '--rank': rank.color }"
            >
                <span v-if="rank.featured" class="rank-card__ribbon">
                    <Icon name="crown" size="14px" />
                    {{ $t("ranks.most_popular") }}
                </span>

                <button
                    type="button"
                    class="rank-card__head"
                    @click="$router.push(`/package/${rank.pkg.id}`)"
                >
                    <img
                        v-if="rank.pkg.image"
                        :src="rank.pkg.image"
                        :alt="rank.pkg.name"
                        loading="lazy"
                    />
                    <span class="rank-card__name">{{ rank.pkg.name }}</span>
                </button>

                <PriceTag :pkg="rank.pkg" size="lg" class="rank-card__price" />

                <ul v-if="rank.perks.length" class="rank-card__perks">
                    <li v-for="perk in rank.perks.slice(0, 5)" :key="perk">
                        <Icon name="check" size="16px" />
                        <span>{{ perk }}</span>
                    </li>
                    <li v-if="rank.perks.length > 5" class="rank-card__more">
                        {{ $t("ranks.more_perks", rank.perks.length - 5) }}
                    </li>
                </ul>
                <p v-else class="rank-card__summary">
                    {{ summarize(rank.pkg.description, 140) }}
                </p>

                <RankActions :pkg="rank.pkg" />
            </article>
        </div>

        <div v-if="comparison.rows.length > 1" class="ranks__compare">
            <button
                type="button"
                class="ranks__toggle"
                :aria-expanded="showCompare"
                @click="showCompare = !showCompare"
            >
                {{
                    showCompare ? $t("ranks.hide_compare") : $t("ranks.compare")
                }}
                <Icon :name="showCompare ? 'dash' : 'plus'" size="18px" />
            </button>

            <Transition name="fade">
                <div v-if="showCompare" class="compare">
                    <table>
                        <thead>
                            <tr>
                                <th>{{ $t("ranks.perk") }}</th>
                                <th
                                    v-for="rank in ranks"
                                    :key="rank.pkg.id"
                                    :style="{ color: rank.color }"
                                >
                                    {{ rank.pkg.name }}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="row in comparison.rows" :key="row.key">
                                <td>{{ row.label }}</td>
                                <td v-for="rank in ranks" :key="rank.pkg.id">
                                    <span
                                        v-if="row.has.has(rank.pkg.id)"
                                        class="compare__yes"
                                        :style="{ color: rank.color }"
                                    >
                                        <Icon name="check" size="18px" />
                                    </span>
                                    <span v-else class="compare__no">
                                        <Icon name="dash" size="16px" />
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </Transition>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { Package } from "~/types";

const props = defineProps<{ packages: Package[] }>();

const appConfig = useAppConfig();
const site = useSiteConfig();
const showCompare = ref(false);

// Cheapest rank first, like a ladder
const ranks = computed(() => {
    const colors = appConfig.rankColors?.length
        ? appConfig.rankColors
        : ["#ffb21e"];

    return [...props.packages]
        .sort((a, b) => a.base_price - b.base_price)
        .map((pkg, index) => ({
            pkg,
            perks: extractPerks(pkg.description),
            color: colors[index % colors.length],
            featured: site.value.featuredPackageId === pkg.id,
        }));
});

// Union of every perk across ranks, in the order they first appear
const comparison = computed(() => {
    const rows = new Map<
        string,
        { key: string; label: string; has: Set<number> }
    >();

    for (const rank of ranks.value) {
        for (const perk of rank.perks) {
            const key = perkKey(perk);
            if (!key) continue;
            if (!rows.has(key))
                rows.set(key, { key, label: perk, has: new Set() });
            rows.get(key)!.has.add(rank.pkg.id);
        }
    }

    return { rows: [...rows.values()] };
});
</script>

<style lang="scss" scoped>
@use "~/assets/styles/tools";

.ranks {
    &__grid {
        display: grid;
        gap: 18px;
        grid-template-columns: 1fr;

        @include tools.media-breakpoint-up("sm") {
            grid-template-columns: repeat(2, 1fr);
        }

        @include tools.media-breakpoint-up("md") {
            grid-template-columns: repeat(var(--cols), 1fr);
        }
    }

    &__compare {
        margin-top: 22px;
    }

    &__toggle {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
        height: 48px;
        border-radius: var(--radius);
        border: 1px dashed var(--line-strong);
        background: transparent;
        color: var(--text-soft);
        font-weight: 700;
        cursor: pointer;
        transition:
            color 0.15s ease,
            border-color 0.15s ease;

        &:hover {
            color: var(--accent);
            border-color: var(--accent);
        }
    }
}

.rank-card {
    --rank: var(--accent);
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 22px;
    border-radius: 16px;
    background: linear-gradient(
            180deg,
            color-mix(in srgb, var(--rank) 16%, transparent),
            transparent 42%
        ),
        var(--panel);
    border: 1px solid color-mix(in srgb, var(--rank) 30%, var(--line));
    transition:
        transform 0.2s ease,
        box-shadow 0.2s ease;

    &::before {
        content: "";
        position: absolute;
        top: 0;
        left: 22px;
        right: 22px;
        height: 3px;
        border-radius: 0 0 4px 4px;
        background: var(--rank);
        box-shadow: 0 0 18px var(--rank);
    }

    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 26px 50px -24px color-mix(in srgb, var(--rank) 60%, transparent);
    }

    &--featured {
        border-color: var(--rank);
        box-shadow:
            0 0 0 1px var(--rank),
            0 30px 60px -30px var(--rank);

        @include tools.media-breakpoint-up("md") {
            transform: translateY(-8px);

            &:hover {
                transform: translateY(-12px);
            }
        }
    }

    &__ribbon {
        position: absolute;
        top: -12px;
        left: 50%;
        transform: translateX(-50%);
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 12px;
        border-radius: 999px;
        background: var(--rank);
        color: #111;
        font-size: 0.72rem;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        white-space: nowrap;
    }

    &__head {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        border: 0;
        padding: 8px 0 0;
        background: none;
        cursor: pointer;

        img {
            width: 96px;
            height: 96px;
            object-fit: contain;
            filter: drop-shadow(0 12px 18px rgba(0, 0, 0, 0.5));
            transition: transform 0.3s ease;
        }

        &:hover img {
            transform: scale(1.08) rotate(-3deg);
        }
    }

    &__name {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: 1.6rem;
        text-transform: uppercase;
        letter-spacing: 0.02em;
        color: var(--rank);
        text-shadow: 0 4px 24px color-mix(in srgb, var(--rank) 45%, transparent);
    }

    &__price {
        justify-content: center;
        padding-bottom: 14px;
        border-bottom: 1px solid var(--line);
    }

    &__perks {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 9px;
        flex: 1;

        li {
            display: flex;
            gap: 9px;
            align-items: flex-start;
            font-size: 0.9rem;
            line-height: 1.4;
            color: var(--text);

            svg {
                flex: none;
                margin-top: 1px;
                color: var(--rank);
            }
        }
    }

    &__more {
        color: var(--text-dim) !important;
        font-weight: 600;
        padding-left: 25px;
    }

    &__summary {
        flex: 1;
        margin: 0;
        color: var(--text-dim);
        font-size: 0.9rem;
        line-height: 1.5;
        text-align: center;
    }
}

.compare {
    margin-top: 14px;
    border-radius: var(--radius);
    border: 1px solid var(--line);
    background: var(--panel);
    overflow-x: auto;

    table {
        width: 100%;
        border-collapse: collapse;
        min-width: 520px;
    }

    th,
    td {
        padding: 13px 16px;
        text-align: center;
        border-bottom: 1px solid var(--line);
        font-size: 0.9rem;
    }

    th {
        font-family: var(--font-display);
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        background: var(--panel-2);
        position: sticky;
        top: 0;
    }

    th:first-child,
    td:first-child {
        text-align: left;
        color: var(--text);
        position: sticky;
        left: 0;
        background: inherit;
    }

    th:first-child {
        color: var(--text-dim);
    }

    td:first-child {
        background: var(--panel);
    }

    tbody tr:last-child td {
        border-bottom: 0;
    }

    tbody tr:hover td {
        background: var(--panel-2);
    }

    &__yes,
    &__no {
        display: inline-grid;
        place-items: center;
    }

    &__no {
        color: var(--line-strong);
    }
}
</style>
