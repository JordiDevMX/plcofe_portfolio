import { ref, onMounted } from 'vue';

/**
 * Funcion para manejar modales
 *
 * Proporciona una referencia al elemento modal y métodos
 * para controlar su apertura y cierre. También añade automáticamente un event
 * listener para cerrar el modal cuando se hace clic fuera de él.
 *
 * @returns {Object} Un objeto con la referencia al modal y funciones de control
 * @returns {Ref<HTMLDialogElement | null>} modalRef - Referencia al elemento modal (dialog)
 * @returns {() => void} open - Función para abrir el modal
 * @returns {() => void} close - Función para cerrar el modal
 *
 * @example
 * const modalCotizaciones = useModal();
 * const modalRemisiones = useModal();
 *
 *  <button @click="modalCotizaciones.open">Abrir Modal Cotizaciones</button>
 *  <button @click="modalRemisiones.open">Abrir Modal Remisiones</button>
 *  <dialog :ref="modalCotizaciones.modalRef">
 * ----> Contenido de la modal <----
 *      <button @click="modalCotizaciones.close">Cerrar Modal Cotizaciones</button>
 *  </dialog>
 *  <dialog :ref="modalRemisiones.modalRef">
 *  ----> Contenido de la modal <----
 *      <button @click="modalRemisiones.close">Cerrar Modal Remisiones</button>
 *  </dialog>
 *
 */
export function useModal() {
    const modalRef = ref<HTMLDialogElement | null>(null);

    const open = () => {
        modalRef.value?.showModal();
    };

    const close = () => {
        modalRef.value?.close();
    };

    onMounted(() => {
        modalRef.value?.addEventListener('click', (e) => {
            if (e.target === modalRef.value) close();
        });
    });

    return {
        modalRef,
        open,
        close,
    };
}
