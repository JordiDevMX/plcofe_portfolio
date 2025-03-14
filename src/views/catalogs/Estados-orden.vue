<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Catálogo / Estados de Órdenes</a>
        </li>
    </ul>

    <div class="bg-white dark:bg-slate-700 p-4 my-5 rounded-md shadow-md">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 mb-6 text-white px-12">
            <!-- BUSCAR CON NOMBRE DE ESTADO DE ORDEN -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar por Descripción de Estado de Orden"
                    class="form-input border-0 border-l rounded-none bg-white dark:bg-slate-800 dark:text-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full dark:placeholder:text-gray-400"
                    v-model="filters.descripcion"
                    @keyup.enter="handleSelectionFilter"
                />
                <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="handleSelectionFilter">
                    <IconSearch />
                </button>
            </div>

            <div class="flex w-full justify-end items-center">
                <!-- BOTON PARA AGREGAR ESTADO DE ORDEN EN MODAL -->
                <button
                    type="button"
                    class="flex items-center px-4 py-3 rounded-md bg-primary hover:bg-blues_plcco active:bg-blue_plcco"
                    @click="handleModalData('agregar')"
                >
                    <p>Agregar Nuevo Estado de Orden</p>
                </button>
            </div>

            <dialog ref="modalWindowCategory" class="modal">
                <div class="modal-content">
                    <h2 class="text-lg font-bold mb-4">
                        {{ oStateModal.modo === 'agregar' ? 'Agregar Nuevo Estado de Orden' : 'Editar Estado de Orden' }}
                    </h2>
                    <div class="relative border border-white-dark/20 rounded-md flex items-center h-11 mr-6">
                        <input
                            type="text"
                            placeholder="Descripcion de Estado de Orden"
                            v-model="oStateModal.descripcionEstadoOrden"
                            @keyup.enter="handleModalWindow()"
                            class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none h-1 w-full py-4"
                        />
                    </div>
                    <div class="flex justify-end mt-4">
                        <button type="button" class="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400 mr-2" @click="closeModal">Cancelar</button>
                        <button
                            type="button"
                            class="px-4 py-2 rounded-md bg-primary dark:bg-gray-700 hover:bg-skyblue_plcco dark:hover:bg-gray-600"
                            @click="handleModalWindow()"
                        >
                            {{ oStateModal.modo === 'agregar' ? 'Agregar' : 'Guardar Cambios' }}
                        </button>
                    </div>
                </div>
            </dialog>
        </div>

        <!-- Tabla -->
        <div class="pb-0 px-12 mt-8 overflow-x-auto">
            <div class="datatable">
                <vue3-datatable
                    :rows="orderStatusStore.getAll"
                    :columns="cols"
                    :totalRows="orderStatusStore.getTotal"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :pageSize="orderStatusStore.getPerPage"
                    @change="handlePageChange"
                    :loading="isLoading"
                    skin="bh-table-striped"
                    class="text-black dark:text-white"
                >
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <!-- EDITAR ESTADO DE ORDEN -->
                            <button
                                type="button"
                                @click="handleModalData('editar', data)"
                                class="w-fit p-2 rounded-full text-yellow_plcco dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconEdit />
                            </button>
                            <!-- ELIMINAR ESTADO DE ORDEN -->
                            <button
                                type="button"
                                @click="handleDeleteManufacturer('eliminar', data)"
                                class="w-fit p-2 rounded-full text-danger dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconTrash />
                            </button>
                        </div>
                    </template>
                </vue3-datatable>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
    import IconEdit from '@/components/icon/icon-edit.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import { useMeta } from '@/composables/use-meta';
    import { customSwal, showActionTakenModal } from '@/mixins/generalfunctions';
    import { useOrderStatusStore } from '@/stores/orderStatusStore';
    import { orderStatusFilters } from '@/types/orders-status';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { computed, onMounted, reactive, ref } from 'vue';

    // VARIABLES
    const orderStatusStore = useOrderStatusStore();
    const filters = computed(() => orderStatusStore.getFilters as orderStatusFilters);
    const isLoading = computed(() => orderStatusStore.getIsLoading);

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    // Columnas y filas de la tabla
    const cols =
        ref([
            { field: 'descripcion', title: 'Estado de Orden' },
            { field: 'acciones', title: 'Acciones', headerClass: 'justify-end pr-4' },
        ]) || [];

    onMounted(async () => {
        await orderStatusStore.read();
    });

    // FILTROS

    /**
     * Handle selection change event from a filter component.
     *
     * @param {string} value The selected value.
     * @param {string} property The property name in the filters object that corresponds to the selected value.
     * @returns {Promise<void>} A promise that resolves when the data has been retrieved.
     */
    const handleSelectionFilter = async (): Promise<void> => {
        await handlePageChange({ current_page: 1 });
    };

    // ----> PAGINACION <----

    /**
     * EL EVENTO change DEL PLUGIN vue3-datatable EMITE UN OBJETO CON LA PROPIEDAD "current_page". ESTE OBJETO SE PASA
     * DIRECTAMENTE A LA FUNCIÓN handlePageChange.
     *
     * @param data Un objeto con la propiedad `current_page`, que indica la página actual seleccionada.
     * @returns void
     */
    const handlePageChange = async (data: { current_page: number }): Promise<void> => {
        try {
            // Actualizar el número de página en los filtros del store
            orderStatusStore.filters.page = data.current_page;

            // Obtener los datos del servidor usando los filtros actualizados
            await orderStatusStore.read();
        } catch (error) {
            console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
        }
    };

    // ----> MODALES <----

    // 1.- VARIABLE DE OBJECTO REACTIVA PARA MANEJAR EL MODAL
    const oStateModal = reactive({
        // VA A MANEJAR EL VALOR DEL NOMBRE DEl ESTADO DE ORDEN
        descripcionEstadoOrden: '',
        // EL ID DEL ESTADO DE ORDEN PARA PODER ACTUALIZAR SI SE NECESITA
        idEstadoOrden: 0,
        // MODO DEL MODAL: EDITAR O AGREGAR
        modo: '',
    });

    const modalWindowCategory = ref<HTMLDialogElement | null>(null);

    const openModal = () => {
        modalWindowCategory.value?.showModal();
    };

    const closeModal = () => {
        modalWindowCategory.value?.close();
    };

    const cleanModal = () => {
        oStateModal.descripcionEstadoOrden = '';
        oStateModal.idEstadoOrden = 0;
    };

    // PROPIEDAD QUE INDIQUE QUE ESTA ABIERTA O CERRADA LA MODAL
    const handleModalData = async (accion: string, data?: any) => {
        oStateModal.descripcionEstadoOrden = data?.value?.descripcion || '';
        oStateModal.idEstadoOrden = data?.value?.id_estado_orden || '';
        openModal();
        oStateModal.modo = accion;
    };

    const handleDeleteManufacturer = async (accion: string, data: any) => {
        oStateModal.modo = accion;
        oStateModal.idEstadoOrden = data?.value?.id_estado_orden || 0;
        customSwal({
            title: `¿Estás seguro de que quieres eliminar este estado de orden?`,
            icon: 'question',
            showDenyButton: true,
            confirmButtonText: 'Si, eliminar',
            thenFunction: async (result) => {
                if (result.isConfirmed && oStateModal?.idEstadoOrden !== null) {
                    const response = await orderStatusStore.delete(oStateModal.idEstadoOrden);
                    showActionTakenModal({ title: response.message });
                    orderStatusStore.read();
                }
            },
        });
    };

    const handleModalWindow = async () => {
        if (!oStateModal.descripcionEstadoOrden) {
            closeModal();
            return customSwal({
                title: 'Recuerda ingresar la descripcion del estado de la orden',
                icon: 'warning',
                thenFunction: (result) => {
                    if (result.isConfirmed) return openModal();
                },
            });
        }
        closeModal();
        const response =
            oStateModal.modo === 'editar'
                ? await orderStatusStore.edit({ idEstadoOrden: oStateModal.idEstadoOrden, descripcionEstadoOrden: oStateModal.descripcionEstadoOrden })
                : await orderStatusStore.addNew(oStateModal.descripcionEstadoOrden);
        showActionTakenModal({ title: response.message });
        orderStatusStore.read();
        cleanModal();
    };
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }

    .modal {
        border: none;
        padding: 20px;
        background-color: white;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
    }

    .modal-content {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }
</style>
