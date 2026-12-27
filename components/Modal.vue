<template>
    <Overlay
        v-model="model"
        @show="onAfterEnter"
        @hide="onBeforeLeave"
        transition="fade"
        class="modal__container"
        tabindex="-1"
        role="dialog"
    >
        <div
            :class="['modal', { 'modal--bare': bare }]"
            ref="modal"
            tabindex="0"
            :style="style"
        >
            <button
                type="button"
                class="modal__close"
                :aria-label="$t('buttons.close')"
                @click="closeModal"
            >
                <Icon name="close" size="14px" />
            </button>

            <div class="modal__content">
                <slot />
            </div>
        </div>
    </Overlay>
</template>

<script setup lang="ts">
import { useFocusTrap } from "@vueuse/integrations/useFocusTrap";

interface ModalProps {
    width?: string;
    bare?: boolean;
}

const props = defineProps<ModalProps>();
const model = defineModel<boolean>({ default: false });
const emit = defineEmits(["close", "hidden"]);

const modal = ref<HTMLElement | null>(null);

const style = computed(() => ({
    maxWidth: props.width,
}));

const { activate, deactivate } = useFocusTrap(modal, { initialFocus: false });

const onAfterEnter = async () => {
    document.body.style.overflow = "hidden";

    // Trap focus within modal
    activate();
};

const onBeforeLeave = async () => {
    document.body.style.overflow = "";

    deactivate();

    emit("hidden");
};

const closeModal = () => {
    model.value = false;

    nextTick(() => {
        document.body.style.overflow = "";
        deactivate();
        emit("close");
    });
};
</script>

<style lang="scss">
@use "sass:map";
@use "~/assets/styles/settings" as *;

.modal {
    display: flex;
    max-width: $modal-default-max-width;
    width: 100%;
    background-color: #fff;
    border-radius: 18px;
    overflow: hidden;
    position: relative;
    margin-inline: 1rem;
    max-height: 92dvh;
    padding: 30px 0;
    box-shadow: 0 30px 80px -20px rgba(20, 10, 30, 0.45);
    outline: none;

    &--bare {
        padding: 0;
    }

    &__container {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        height: 100%;
    }

    &__content {
        width: 100%;
        padding: 0 28px;
        overflow-y: auto;
    }

    &--bare &__content {
        padding: 0;
    }

    &__close {
        position: absolute;
        top: 14px;
        right: 14px;
        z-index: map-get($z-index, "overlay") + 1;
        display: grid;
        place-items: center;
        width: 28px;
        height: 28px;
        border: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.85);
        color: #1b1b21;
        cursor: pointer;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
        transition: background 0.15s ease;

        &:hover {
            background: #fff;
        }
    }
}
</style>
