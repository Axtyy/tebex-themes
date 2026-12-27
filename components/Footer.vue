<template>
    <footer class="footer">
        <div class="footer__cta container">
            <div>
                <h3>{{ $t("footer.cta_title") }}</h3>
                <p>{{ $t("footer.cta_body") }}</p>
            </div>
            <div class="footer__cta-actions">
                <ServerIp v-if="site.serverIp" :ip="site.serverIp" compact />
                <a
                    v-if="site.discordUrl"
                    :href="site.discordUrl"
                    target="_blank"
                    rel="noopener"
                    class="footer__discord"
                >
                    <Icon name="discord" size="18px" />
                    Discord
                </a>
                <a
                    v-if="site.mainSiteUrl"
                    :href="site.mainSiteUrl"
                    class="footer__discord footer__discord--ghost"
                >
                    <Icon name="globe" size="18px" />
                    {{ $t("footer.website") }}
                </a>
            </div>
        </div>

        <div class="footer__bottom container">
            <div class="footer__legal">
                <p class="footer__copy">
                    {{
                        $t("footer.copyright", {
                            storeName: site.storeName,
                            year: new Date().getFullYear(),
                        })
                    }}
                </p>
                <p class="footer__mojang">{{ $t("footer.not_affiliated") }}</p>
            </div>

            <div class="footer__tebex">
                <a
                    :href="`https://www.tebex.io/?utm_source=store&utm_campaign=${site.storeId ?? ''}`"
                    target="_blank"
                    rel="noopener"
                    aria-label="Tebex"
                >
                    <Icon name="tebex" width="51px" :font-controlled="false" />
                </a>
                <p>{{ $t("footer.tebex.description") }}</p>
                <div class="footer__links">
                    <a href="https://checkout.tebex.io/impressum">
                        {{ $t("footer.tebex.impressum") }}
                    </a>
                    <a href="https://checkout.tebex.io/terms">
                        {{ $t("footer.tebex.tos") }}
                    </a>
                    <a href="https://checkout.tebex.io/privacy">
                        {{ $t("footer.tebex.privacy_policy") }}
                    </a>
                </div>
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
const site = useSiteConfig();
</script>

<style lang="scss" scoped>
@use "~/assets/styles/tools";

.footer {
    width: 100%;
    margin-top: 40px;
    border-top: 1px solid var(--line);
    background: linear-gradient(180deg, var(--bg-raised), var(--bg));

    &__cta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        padding: 40px 20px;

        h3 {
            font-family: var(--font-display);
            font-weight: 900;
            font-size: 1.6rem;
            text-transform: uppercase;
            margin: 0 0 6px;
            line-height: 1.2;
        }

        p {
            margin: 0;
            color: var(--text-dim);
        }
    }

    &__cta-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
    }

    &__discord {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 44px;
        padding: 0 16px;
        border-radius: 10px;
        background: #5865f2;
        color: #fff;
        font-weight: 700;
        font-size: 0.9rem;
        text-decoration: none;

        &--ghost {
            background: var(--panel);
            border: 1px solid var(--line);
            color: var(--white);
        }
    }

    &__bottom {
        display: flex;
        flex-direction: column;
        gap: 20px;
        padding: 24px 20px 32px;
        border-top: 1px solid var(--line);
        font-size: 0.8rem;
        color: var(--muted);

        @include tools.media-breakpoint-up("md") {
            flex-direction: row;
            justify-content: space-between;
        }

        p {
            margin: 0;
            line-height: 1.5;
        }
    }

    &__copy {
        color: var(--text-dim);
        font-weight: 600;
        margin-bottom: 4px !important;
    }

    &__legal {
        max-width: 360px;
    }

    &__tebex {
        display: grid;
        grid-template-columns: auto 1fr;
        column-gap: 16px;
        row-gap: 10px;
        align-items: center;
        max-width: 620px;

        svg {
            color: var(--text-dim);
        }
    }

    &__links {
        grid-column: 2;
        display: flex;
        gap: 18px;

        a {
            color: var(--text-dim);
            text-decoration: none;

            &:hover {
                color: var(--white);
            }
        }
    }
}
</style>
