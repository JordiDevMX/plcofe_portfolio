<template>
    <dialog
        ref="modalRef"
        :class="`fixed ${modalPositionClass} swal2-show bg-white dark:bg-[#121212] backdrop:backdrop-blur-${props.backdropBlur} backdrop:backdrop-brightness-${props.backdropBrightness} rounded-${props.borderRadius}`"
    >
        <!-- BOTON X OPCIONAL PARA CERRAR LA MODAL -->
        <button
            v-if="props.showCloseButton === 'true' ? true : false"
            @click="close"
            :class="`swal2-close absolute ${buttonPositionClass} p-1 rounded-full text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors`"
            type="button"
        >
            <iconX />
        </button>
        <div :class="`p-4 sm:p-5 rounded-lg w-full h-full text-black dark:text-white-dark size-${modalSize}`">
            <div v-if="props.isLoadingModal === 'true' ? true : false" class="flex flex-col gap-4 items-center justify-center w-48 h-40">
                <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                <p class="text-black dark:text-white">{{ props.loadingText }}</p>
            </div>
            <slot></slot>
        </div>
    </dialog>
</template>

<script setup lang="ts">
    import { ref, computed } from 'vue';
    import IconX from '@/components/icon/icon-x.vue';

    interface Props {
        titulo?: string;
        backdropBrightness?: BackdropBrightness;
        backdropBlur?: BackdropBlur;
        modalSize?: sizes;
        borderRadius?: 'md' | 'lg' | 'xl' | '2xl';
        showCloseButton?: 'true' | 'false';
        closeButtonPosition?: positions;
        modalPosition?: positions;
        isLoadingModal?: 'true' | 'false';
        loadingText?: string;
    }

    type BackdropBrightness = '50' | '100';
    type BackdropBlur = 'sm' | 'none';
    type sizes = 'sm' | 'md' | 'lg';

    const modalSize = computed<string>(() => {
        switch (props.modalSize) {
            case 'lg':
                return '96';
            case 'md':
                return '64';
            default:
                return '48';
        }
    });

    type positions = 'center' | 'top' | 'bottom' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

    const modalPositionClass = computed(() => {
        switch (props.modalPosition) {
            case 'top':
                return 'mt-10 mx-auto';
            case 'bottom':
                return 'mb-10 mt-auto mx-auto';
            case 'top-left':
                return 'mt-10 ml-10';
            case 'top-right':
                return 'mt-10 mr-10 ml-auto';
            case 'bottom-left':
                return 'mb-10 mt-auto ml-10';
            case 'bottom-right':
                return 'mb-10 mt-auto mr-10 ml-auto';
            default:
                return 'my-auto mx-auto'; // CENTER
        }
    });

    // TRADUCE LA POSICION SOLICITADA DEL BOTON POR EL USUARIO
    const buttonPositionClass = computed(() => {
        // DEPENDIENDO DE LA POSICION QUE ESCOGA EL USUARIO, SERA LA POSICION QUE DEVUELVA
        const positionClasses = {
            center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2', // Centra el botón tanto horizontal como verticalmente
            top: 'top-2 left-1/2 -translate-x-1/2', // Coloca el botón arriba y centrado horizontalmente
            bottom: 'bottom-2 left-1/2 -translate-x-1/2', // Coloca el botón abajo y centrado horizontalmente
            'top-left': 'top-2 left-2', // Coloca el botón en la esquina superior izquierda
            'top-right': 'top-2 right-2', // Coloca el botón en la esquina superior derecha
            'bottom-left': 'bottom-2 left-2', // Coloca el botón en la esquina inferior izquierda
            'bottom-right': 'bottom-2 right-2', // Coloca el botón en la esquina inferior derecha
        };
        // DEVUELVE LA POSICION ELEGIDA
        return positionClasses[props.closeButtonPosition];
    });

    const props = withDefaults(defineProps<Props>(), {
        titulo: 'Modal',
        backdropBrightness: '50',
        backdropBlur: 'sm',
        modalSize: 'sm',
        borderRadius: 'md',
        showCloseButton: 'false',
        closeButtonPosition: 'top-right',
        modalPosition: 'center',
        isLoadingModal: 'false',
        loadingText: 'Cargando...',
    });

    const modalRef = ref<HTMLDialogElement | null>(null);

    const emit = defineEmits<{
        (e: 'cancelar'): void;
        (e: 'guardar'): void;
    }>();

    function open() {
        modalRef.value?.showModal();
    }

    function close() {
        modalRef.value?.close();
    }

    // Exposición de métodos y propiedades para uso externo
    defineExpose({
        open,
        close,
        modalRef,
    });
</script>
