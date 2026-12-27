<template>
    <Modal v-model="open" width="352px" @close="onClose">
        <div class="login">
            <div class="login__logo">
                <img
                    v-if="site.markUrl"
                    :src="site.markUrl"
                    :alt="site.storeName"
                    class="login__mascot"
                />
                <img
                    v-else-if="site.logoUrl"
                    :src="site.logoUrl"
                    :alt="site.storeName"
                />
                <span v-else class="login__mark">{{
                    site.storeName.charAt(0)
                }}</span>
            </div>

            <!-- Logged in -->
            <template v-if="authStore.isAuthenticated">
                <h3 class="login__title">{{ $t("login.signed_in_title") }}</h3>
                <div class="login__user">
                    <img
                        @error="onHeadError"
                        :src="headUrl(authStore.user.username)"
                        alt=""
                        width="32"
                        height="32"
                    />
                    <strong>{{ authStore.user.username }}</strong>
                </div>
                <button
                    type="button"
                    class="btn-pill-dark login__submit"
                    @click="logout"
                >
                    {{ $t("buttons.logout") }}
                </button>
            </template>

            <!-- Minecraft: username login -->
            <template v-else-if="site.isMinecraft || !webstoreLoaded">
                <h3 class="login__title">{{ $t("login.title") }}</h3>
                <p class="login__sub">
                    {{ $t("login.subtitle", { game: appConfig.gameTypeName }) }}
                </p>

                <span class="login__label">{{ $t("login.edition") }}</span>
                <div class="editions">
                    <button
                        type="button"
                        :class="[
                            'edition',
                            { 'edition--active': edition === 'java' },
                        ]"
                        @click="edition = 'java'"
                    >
                        {{ $t("login.java") }}
                    </button>
                    <button
                        type="button"
                        :class="[
                            'edition',
                            { 'edition--active': edition === 'bedrock' },
                        ]"
                        @click="edition = 'bedrock'"
                    >
                        {{ $t("login.bedrock") }}
                    </button>
                </div>

                <label class="login__label" for="login-username">
                    {{
                        $t("login.username_label", {
                            game: appConfig.gameTypeName,
                        })
                    }}
                </label>
                <input
                    id="login-username"
                    v-model="username"
                    class="login__input"
                    :placeholder="$t('login.placeholder')"
                    autocomplete="username"
                    spellcheck="false"
                    maxlength="32"
                    @keyup.enter="onLogin"
                />
                <p class="login__hint">
                    {{
                        edition === "java"
                            ? $t("login.java_hint")
                            : $t("login.bedrock_hint")
                    }}
                </p>

                <button
                    type="button"
                    class="btn-pill-dark login__submit"
                    :disabled="loading || !username.trim()"
                    @click="onLogin"
                >
                    <Loader v-if="loading" size="14px" />
                    <template v-else>
                        {{ $t("buttons.continue") }}
                        <Icon name="external" size="12px" />
                    </template>
                </button>
            </template>

            <!-- Other platforms: Tebex external login -->
            <template v-else>
                <h3 class="login__title">
                    {{ $t("auth.login_redirect.title") }}
                </h3>
                <div v-if="methodsLoading" class="login__loading">
                    <Loader size="24px" />
                </div>
                <button
                    v-for="method in methods"
                    :key="method.name"
                    type="button"
                    class="btn-pill-dark login__submit"
                    @click="authStore.loginRedirect(method)"
                >
                    {{ $t("auth.login_redirect.method", method) }}
                </button>
            </template>
        </div>
    </Modal>
</template>

<script setup lang="ts">
import type { BasketAuthMethod } from "~/types";

const route = useRoute();
const router = useRouter();
const appConfig = useAppConfig();
const site = useSiteConfig();
const authStore = useAuthStore();
const basketStore = useBasketStore();
const webstoreStore = useWebstoreStore();
const toastStore = useToastStore();
const { t } = useI18n();

const webstoreLoaded = computed(() => !!webstoreStore.webstore);

const open = computed({
    get: () => route.query.login === "1",
    set: (value) => {
        if (!value) dismiss();
    },
});

const dismiss = (redirect?: string) => {
    if (redirect) {
        router.replace(redirect);
        return;
    }
    router.replace({ query: omitQuery(route.query, "login", "redirect") });
};

// Closing without logging in drops anything that was waiting for login
const onClose = () => {
    if (!authStore.isAuthenticated) basketStore.clearPendingActions();
};

const edition = ref<"java" | "bedrock">("java");
const username = ref("");
const loading = ref(false);

const onLogin = async () => {
    const name = username.value.trim();
    if (!name || loading.value) return;

    const prefix = site.value.bedrockPrefix;
    const finalName =
        edition.value === "bedrock" && prefix && !name.startsWith(prefix)
            ? prefix + name
            : name;

    loading.value = true;
    try {
        await authStore.login(finalName);
        username.value = "";
        dismiss(route.query.redirect as string | undefined);
    } catch {
        toastStore.addToast(t("login.failed"), { type: "error" });
    } finally {
        loading.value = false;
    }
};

const logout = () => {
    authStore.logout();
    dismiss();
};

// External auth methods (FiveM, Steam...) when the store isn't Minecraft
const methods = ref<BasketAuthMethod[]>([]);
const methodsLoading = ref(false);
watch(
    () =>
        [
            open.value,
            site.value.isMinecraft,
            authStore.isAuthenticated,
        ] as const,
    async ([isOpen, isMinecraft, isAuthed]) => {
        if (
            !isOpen ||
            isMinecraft ||
            isAuthed ||
            !webstoreLoaded.value ||
            !import.meta.client
        )
            return;
        methodsLoading.value = true;
        try {
            methods.value = await authStore.getAuthMethods(
                route.query.redirect as string | undefined,
            );
        } finally {
            methodsLoading.value = false;
        }
    },
    { immediate: true },
);
</script>

<style lang="scss" scoped>
.login {
    display: flex;
    flex-direction: column;
    padding: 8px 0 4px;

    &__logo {
        display: flex;
        justify-content: center;
        margin-bottom: 16px;

        img {
            max-height: 48px;
            max-width: 160px;
            object-fit: contain;
        }

        .login__mascot {
            max-height: 64px;
            animation: hover 2.4s ease-in-out infinite;
        }
    }

    &__mark {
        display: grid;
        place-items: center;
        width: 46px;
        height: 42px;
        border-radius: 8px;
        background: linear-gradient(180deg, #ff6a83, var(--brand));
        color: #fff;
        font-family: var(--font-logo);
        font-size: 1.9rem;
        line-height: 1;
        text-transform: uppercase;
        box-shadow: 0 4px 0 #8e1533;
        transform: rotate(-4deg);
    }

    &__title {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: 1.45rem;
        text-align: center;
        margin: 0;
        color: var(--text);
    }

    &__sub {
        text-align: center;
        font-size: 0.72rem;
        color: var(--text-dim);
        margin: 10px 0 20px;
    }

    &__label {
        display: block;
        font-size: 0.66rem;
        font-weight: 700;
        color: var(--text);
        margin-bottom: 8px;
    }

    &__input {
        width: 100%;
        height: 44px;
        padding: 0 14px;
        border-radius: 10px;
        border: 1px solid #dfdfe7;
        background: #f7f7fa;
        font: inherit;
        font-size: 0.78rem;
        color: var(--text);
        outline: none;
        transition:
            border-color 0.15s ease,
            background 0.15s ease;

        &:focus {
            border-color: var(--brand);
            background: #fff;
        }
    }

    &__hint {
        font-size: 0.55rem;
        color: var(--muted);
        margin: 8px 0 20px;
    }

    &__submit {
        width: 100%;
        margin-top: 6px;
    }

    &__user {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        margin: 18px 0;
        padding: 12px;
        border-radius: 10px;
        background: #f4f4f7;

        img {
            border-radius: 4px;
            image-rendering: pixelated;
        }
    }

    &__loading {
        display: grid;
        place-items: center;
        padding: 16px;
    }
}

@keyframes hover {
    0%,
    100% {
        transform: translateY(0) rotate(-3deg);
    }
    50% {
        transform: translateY(-5px) rotate(3deg);
    }
}

.editions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-bottom: 18px;
}

.edition {
    height: 40px;
    border-radius: 9px;
    border: 1px solid #dfdfe7;
    background: #f7f7fa;
    color: #6b6b78;
    font: inherit;
    font-size: 0.7rem;
    font-weight: 700;
    cursor: pointer;
    transition:
        border-color 0.15s ease,
        background 0.15s ease;

    &--active {
        border: 2px solid #f07f95;
        background: var(--brand-soft);
        color: var(--brand);
    }
}
</style>
