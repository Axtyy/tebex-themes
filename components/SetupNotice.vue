<template>
    <div class="setup container">
        <div class="setup__card">
            <h2>{{ $t("setup.title") }}</h2>
            <p>{{ $t("setup.body") }}</p>
            <pre><code>NUXT_PUBLIC_API_PUBLIC_KEY=your-public-token</code></pre>
            <p class="setup__hint">{{ $t("setup.hint") }}</p>
        </div>
    </div>
</template>

<style lang="scss" scoped>
.setup {
    padding: 48px 20px 80px;

    &__card {
        max-width: 640px;
        margin: 0 auto;
        padding: 28px;
        border-radius: var(--radius);
        border: 1px dashed rgba(255, 178, 30, 0.5);
        background: var(--panel);

        h2 {
            font-family: var(--font-display);
            font-size: 1.5rem;
            font-weight: 800;
            margin: 0 0 10px;
        }

        p {
            color: var(--text-soft);
            line-height: 1.55;
        }

        pre {
            margin: 14px 0;
            padding: 14px 16px;
            border-radius: var(--radius-sm);
            background: var(--bg);
            border: 1px solid var(--line);
            color: var(--accent);
            overflow-x: auto;
        }
    }

    &__hint {
        font-size: 0.88rem;
        margin: 0;
    }
}
</style>
