<template>
    <div class="setup">
        <h2>{{ $t("setup.title") }}</h2>
        <p>{{ $t("setup.body") }}</p>
        <pre><code>NUXT_PUBLIC_API_PUBLIC_KEY=your-public-token</code></pre>
        <p class="setup__hint">{{ $t("setup.hint") }}</p>
    </div>
</template>

<style lang="scss" scoped>
.setup {
    padding: 28px;
    border-radius: 10px;
    border: 2px dashed #e7a3b3;
    background: #fff;

    h2 {
        font-family: var(--font-display);
        font-size: 1.3rem;
        font-weight: 800;
        margin: 0 0 10px;
    }

    p {
        color: var(--text-dim);
        line-height: 1.6;
        font-size: 0.85rem;
    }

    pre {
        margin: 14px 0;
        padding: 14px 16px;
        border-radius: 8px;
        background: #1b1b21;
        color: #ffb3c2;
        overflow-x: auto;
        font-size: 0.8rem;
    }

    &__hint {
        margin: 0;
    }
}
</style>
