<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Catálogo / Condiciones</a>
        </li>
    </ul>

    <div class="bg-white dark:bg-slate-700 p-4 my-5 rounded-md shadow-md">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-1 mb-6 text-white px-12">
            <!-- BUSCAR CONDICION CON NOMBRE -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar por nombre de condicion"
                    class="form-input border-0 border-l rounded-none bg-white dark:bg-slate-800 dark:text-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full dark:placeholder:text-gray-400"
                    v-model="filters.nombre"
                    @keyup.enter="handleSelectionFilter"
                />
                <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="handleSelectionFilter">
                    <IconSearch />
                </button>
            </div>
            <!-- BUSCAR CONDICION CON ABREVIACION -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar abreviación de condicion"
                    class="form-input border-0 border-l rounded-none bg-white dark:bg-slate-800 dark:text-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full dark:placeholder:text-gray-400"
                    v-model="filters.abreviacion"
                    @keyup.enter="handleSelectionFilter"
                />
                <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="handleSelectionFilter">
                    <IconSearch />
                </button>
            </div>
            <!-- BUSCAR CONDICION CON DESCRIPCION-->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar por descripción de condicion"
                    class="form-input border-0 border-l rounded-none bg-white dark:bg-slate-800 dark:text-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full dark:placeholder:text-gray-400"
                    v-model="filters.descripcion"
                    @keyup.enter="handleSelectionFilter"
                />
                <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="handleSelectionFilter">
                    <IconSearch />
                </button>
            </div>

            <div class="flex w-full justify-end items-center">
                <!-- BOTON PARA AGREGAR CONDICION EN MODAL -->
                <button
                    type="button"
                    class="flex items-center px-4 py-3 rounded-md bg-primary hover:bg-blues_plcco active:bg-blue_plcco"
                    @click="handleModalData('agregar')"
                >
                    <p>Agregar Nueva Condicion</p>
                </button>
            </div>

            <dialog ref="modalWindowCategory" class="modal">
                <div class="modal-content">
                    <h2 class="text-lg font-bold mb-4">
                        {{ oStateModal.modo === 'agregar' ? 'Agregar Nueva Condicion' : 'Editar Condicion' }}
                    </h2>
                    <div class="relative border border-white-dark/20 rounded-md flex items-center h-11 mr-6">
                        <input
                            type="text"
                            placeholder="Nombre Condición"
                            v-model="oStateModal.nombreCondicion"
                            @keyup.enter="handleModalValidation()"
                            class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none h-1 w-full py-4"
                        />
                        <input
                            type="text"
                            placeholder="Abreviación"
                            v-model="oStateModal.abreviacion"
                            @keyup.enter="handleModalValidation()"
                            class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none h-1 w-full py-4"
                        />
                        <input
                            type="text"
                            placeholder="Descripción"
                            v-model="oStateModal.descripcion"
                            @keyup.enter="handleModalValidation()"
                            class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none h-1 w-full py-4"
                        />
                    </div>
                    <div class="flex justify-end mt-4">
                        <button type="button" class="px-4 py-2 rounded-md bg-gray-300 hover:bg-gray-400 mr-2" @click="closeModal">Cancelar</button>
                        <button
                            type="button"
                            class="px-4 py-2 rounded-md bg-primary dark:bg-gray-700 hover:bg-skyblue_plcco dark:hover:bg-gray-600"
                            @click="handleModalValidation()"
                        ></button>
                    </div>
                </div>
            </dialog>
        </div>

        <!-- Tabla -->
        <div class="pb-0 px-12 mt-8 overflow-x-auto">
            <div class="datatable">
                <vue3-datatable
                    :rows="conditionsStore.getAll"
                    :columns="cols"
                    :totalRows="conditionsStore.getTotal"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :pageSize="conditionsStore.getPerPage"
                    @change="handlePageChange"
                    :loading="isLoading"
                    skin="bh-table-striped"
                    class="text-black dark:text-white"
                >
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <!-- EDITAR CONDICION -->
                            <button
                                type="button"
                                @click="handleModalData('editar', data)"
                                class="w-fit p-2 rounded-full text-yellow_plcco dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconEdit />
                            </button>
                            <!-- ELIMINAR CONDICION -->
                            <button
                                type="button"
                                @click="handleDeleteCondicion('eliminar', data)"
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
    import { useConditionsStore } from '@/stores/conditionStore';
    import { conditionsFilters } from '@/types/conditions';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { computed, onMounted, reactive, ref } from 'vue';

    // VARIABLES
    const conditionsStore = useConditionsStore();
    const filters = computed(() => conditionsStore.getFilters as conditionsFilters);
    const isLoading = computed(() => conditionsStore.getIsLoading);

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    // Columnas y filas de la tabla
    const cols =
        ref([
            { field: 'nombre', title: 'Condición' },
            { field: 'abreviacion', title: 'Abreviación' },
            { field: 'descripcion', title: 'Descripción' },
            { field: 'acciones', title: 'Acciones', headerClass: 'text-right justify-end w-full pr-4' },
        ]) || [];

    onMounted(async () => {
        await conditionsStore.read();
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

    // PAGINACION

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
            conditionsStore.filters.page = data.current_page;

            // Obtener los datos del servidor usando los filtros actualizados
            await conditionsStore.read();
        } catch (error) {
            console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
        }
    };

    // ----> MODALES <----

    // 1.- VARIABLE DE OBJECTO REACTIVA PARA MANEJAR EL MODAL
    const oStateModal = reactive({
        nombreCondicion: '',
        abreviacion: '',
        descripcion: '',
        idCondicion: 0,
        modo: '',
    });

    // MANEJANDO MODAL WINDOW EN GENERAL

    const modalWindowCategory = ref<HTMLDialogElement | null>(null);

    const openModal = () => {
        modalWindowCategory.value?.showModal();
    };

    const closeModal = () => {
        modalWindowCategory.value?.close();
    };

    const cleanModal = () => {
        oStateModal.nombreCondicion = '';
        oStateModal.abreviacion = '';
        oStateModal.descripcion = '';
        oStateModal.idCondicion = 0;
    };

    const handleModalData = async (accion: string, data?: any) => {
        oStateModal.nombreCondicion = data?.value?.nombre || '';
        oStateModal.idCondicion = data?.value?.id_condicion || '';
        oStateModal.abreviacion = data?.value?.abreviacion || '';
        oStateModal.descripcion = data?.value?.descripcion || '';
        openModal();
        oStateModal.modo = accion;
    };

    const handleModalValidation = async () => {
        let sValidationError = '';

        switch (true) {
            case !oStateModal.nombreCondicion || !oStateModal.abreviacion || !oStateModal.descripcion:
                sValidationError = 'Todos los campos deben ser llenados';
                break;
            case oStateModal.abreviacion.length > 10:
                sValidationError = 'La abreviación debe tener menos de 10 letras';
                break;
            case oStateModal.nombreCondicion.length > 100:
                sValidationError = 'El nombre debe tener menos de 100 letras';
                break;
            case oStateModal.descripcion.length > 150:
                sValidationError = 'La descripción debe tener menos de 150 letras';
                break;
        }

        if (sValidationError) {
            closeModal();
            return customSwal({
                title: sValidationError,
                icon: 'error',
                thenFunction: (result) => {
                    if (result.isConfirmed) return openModal();
                },
            });
        }

        closeModal();
        const response =
            oStateModal.modo === 'editar'
                ? await conditionsStore.edit({
                      idCondicion: oStateModal.idCondicion,
                      nombreCondicion: oStateModal.nombreCondicion,
                      abreviacion: oStateModal.abreviacion,
                      descripcion: oStateModal.descripcion,
                  })
                : await conditionsStore.addNew(oStateModal.nombreCondicion, oStateModal.abreviacion, oStateModal.descripcion);
        showActionTakenModal({ title: response.message });
        conditionsStore.read();
        cleanModal();
    };

    const handleDeleteCondicion = async (accion: string, data: any) => {
        oStateModal.modo = accion;
        oStateModal.idCondicion = data?.value?.id_condicion || 0;
        customSwal({
            title: `¿Estás seguro de que quieres eliminar esta condicion?`,
            icon: 'question',
            showDenyButton: true,
            confirmButtonText: 'Si, eliminar',
            thenFunction: async (result) => {
                if (result.isConfirmed && oStateModal?.idCondicion !== null) {
                    const response = await conditionsStore.delete(oStateModal.idCondicion);
                    showActionTakenModal({ title: response.message });
                    conditionsStore.read();
                }
            },
        });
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
