<template>
    <div class="error">
        <h1>{{ error?.statusCode }}</h1>
        <p>{{ error?.statusMessage || error?.message }}</p>
        <button type="button" class="btn-block" @click="handleError">
            Back to store
        </button>
    </div>
</template>

<script setup lang="ts">
import "~/assets/styles/main.scss";

defineProps({
    error: Object,
});

function handleError() {
    clearError({ redirect: "/" });
}
</script>

<style scoped lang="scss">
.error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    min-height: 100vh;
    text-align: center;

    h1 {
        font-family: var(--font-display);
        font-weight: 900;
        font-size: 4rem;
        margin: 0;
        color: var(--brand);
    }

    p {
        color: var(--text-dim);
    }
}
</style>
