<template>
    <button
        type="button"
        :class="[
            'server-ip',
            { 'server-ip--copied': copied, 'server-ip--compact': compact },
        ]"
        @click="copy(ip)"
        :aria-label="$t('buttons.copy_ip')"
    >
        <span class="server-ip__label">{{
            copied ? $t("buttons.copied") : $t("buttons.play_now")
        }}</span>
        <span class="server-ip__value">{{ ip }}</span>
        <span class="server-ip__icon">
            <Icon :name="copied ? 'check' : 'copy'" size="18px" />
        </span>
    </button>
</template>

<script setup lang="ts">
const props = defineProps<{ ip: string; compact?: boolean }>();

const { copy, copied } = useClipboard({
    source: computed(() => props.ip),
    legacy: true,
    copiedDuring: 1800,
});
</script>

<style lang="scss" scoped>
.server-ip {
    display: inline-grid;
    grid-template-columns: auto auto;
    grid-template-areas:
        "label icon"
        "value icon";
    align-items: center;
    column-gap: 16px;
    text-align: left;
    height: 56px;
    padding: 0 10px 0 18px;
    border-radius: 12px;
    border: 1px solid rgba(255, 178, 30, 0.4);
    background: linear-gradient(
        180deg,
        rgba(255, 178, 30, 0.12),
        rgba(255, 178, 30, 0.04)
    );
    color: var(--white);
    cursor: pointer;
    transition:
        border-color 0.15s ease,
        transform 0.15s ease;

    &:hover {
        border-color: var(--accent);
        transform: translateY(-1px);
    }

    &__label {
        grid-area: label;
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--accent);
    }

    &__value {
        grid-area: value;
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 1.05rem;
        letter-spacing: 0.02em;
    }

    &__icon {
        grid-area: icon;
        display: grid;
        place-items: center;
        width: 38px;
        height: 38px;
        border-radius: 9px;
        background: var(--accent);
        color: var(--accent-ink);
    }

    &--copied &__icon {
        background: var(--success);
        color: #fff;
    }

    &--compact {
        height: 44px;
        padding: 0 5px 0 12px;

        .server-ip__value {
            font-size: 0.9rem;
        }

        .server-ip__icon {
            width: 32px;
            height: 32px;
        }
    }
}
</style>
