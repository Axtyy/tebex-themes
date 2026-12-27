<template>
    <footer class="footer">
        <div class="footer__inner page">
            <div class="footer__left">
                <strong>
                    {{
                        $t("footer.copyright", {
                            storeName: site.storeName,
                            year: new Date().getFullYear(),
                        })
                    }}
                </strong>
                <span>{{ $t("footer.not_affiliated") }}</span>
            </div>
            <div class="footer__tebex">
                <a
                    :href="`https://www.tebex.io/?utm_source=store&utm_campaign=${site.storeId ?? ''}`"
                    target="_blank"
                    rel="noopener"
                    aria-label="Tebex"
                >
                    <Icon name="tebex" width="46px" :font-controlled="false" />
                </a>
                <p>{{ $t("footer.tebex.description") }}</p>
                <nav>
                    <a href="https://checkout.tebex.io/impressum">{{
                        $t("footer.tebex.impressum")
                    }}</a>
                    <a href="https://checkout.tebex.io/terms">{{
                        $t("footer.tebex.tos")
                    }}</a>
                    <a href="https://checkout.tebex.io/privacy">{{
                        $t("footer.tebex.privacy_policy")
                    }}</a>
                </nav>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
const site = useSiteConfig();
</script>

<style lang="scss" scoped>
.footer {
    width: 100%;
    margin-top: 20px;
    background: #e2e2e8;
    border-top: 1px solid #d5d5dd;
    color: var(--text-dim);
    font-size: 0.66rem;

    &__inner {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 18px 40px;
        padding-top: 26px;
        padding-bottom: 30px;
    }

    &__left {
        display: flex;
        flex-direction: column;
        gap: 4px;
        max-width: 320px;

        strong {
            color: var(--text);
            font-weight: 700;
        }
    }

    &__tebex {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 8px 14px;
        align-items: center;
        max-width: 560px;

        svg {
            color: var(--text-soft);
        }

        p {
            margin: 0;
            line-height: 1.5;
        }

        nav {
            grid-column: 2;
            display: flex;
            gap: 16px;

            a {
                color: var(--text-dim);
                font-weight: 600;
                text-decoration: none;

                &:hover {
                    color: var(--text);
                }
            }
        }
    }
}
</style>
