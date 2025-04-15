<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Catálogo / Condiciones</a>
        </li>
    </ul>

    <div class="p-3 lg:p-4 my-3 lg:my-5 rounded-md shadow-md dark:bg-black">
        <div class="flex flex-col w-full space-y-4">
            <!-- Botón de agregar -->
            <div class="flex w-full justify-center lg:justify-end items-center mt-2">
                <button
                    class="flex items-center px-3 py-2 lg:px-4 lg:py-2 rounded-md bg-primary hover:bg-blues_plcco active:bg-blue_plcco text-white text-sm w-full lg:w-auto mx-12"
                    @click="handleModalData('agregar')"
                >
                    <span class="mx-auto lg:mx-0">Agregar Nueva Condición</span>
                </button>
            </div>
            <!-- CONTENEDOR DE BUSCADORES -->
            <div class="flex flex-col w-auto space-y-3 mx-12">
                <div class="flex flex-col lg:flex-row items-start gap-3 w-full">
                    <!-- BUSCAR CONDICION CON NOMBRE -->
                    <div class="relative w-full">
                        <div class="relative border border-white-dark/20 rounded-md flex items-center w-full shadow-sm">
                            <input
                                type="text"
                                placeholder="Buscar por nombre"
                                class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                                v-model="(conditionsStore.getFilters as conditionsFilters).nombre"
                                @keyup.enter="handlePageChange({ current_page: conditionsStore.getCurrentPage })"
                            />
                            <button
                                class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                                @click="handlePageChange({ current_page: conditionsStore.getCurrentPage })"
                            >
                                <IconSearch />
                            </button>
                        </div>
                    </div>

                    <!-- BUSCAR CONDICION CON ABREVIACION -->
                    <div class="relative w-full">
                        <div class="relative border border-white-dark/20 rounded-md flex items-center w-full shadow-sm">
                            <input
                                type="text"
                                placeholder="Buscar por abreviación"
                                class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                                v-model="(conditionsStore.getFilters as conditionsFilters).abreviacion"
                                @keyup.enter="handlePageChange({ current_page: conditionsStore.getCurrentPage })"
                            />
                            <button
                                class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                                @click="handlePageChange({ current_page: conditionsStore.getCurrentPage })"
                            >
                                <IconSearch />
                            </button>
                        </div>
                    </div>

                    <!-- BUSCAR CONDICION CON DESCRIPCION -->
                    <div class="relative w-full">
                        <div class="relative border border-white-dark/20 rounded-md flex items-center w-full shadow-sm">
                            <input
                                type="text"
                                placeholder="Buscar por descripción"
                                class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                                v-model="(conditionsStore.getFilters as conditionsFilters).descripcion"
                                @keyup.enter="handlePageChange({ current_page: conditionsStore.getCurrentPage })"
                            />
                            <button
                                class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                                @click="handlePageChange({ current_page: conditionsStore.getCurrentPage })"
                            >
                                <IconSearch />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <ModalWindow ref="modalCondiciones">
            <div class="flex flex-col gap-4 text-black dark:text-white-dark">
                <h2 class="text-lg font-bold mb-4 text-center">
                    {{ oStateModal.modo === 'agregar' ? 'Agregar Nueva Condicion' : 'Editar Condicion' }}
                </h2>
                <div class="relative border border-white-dark/20 rounded-md flex items-center h-11 mr-6">
                    <input
                        type="text"
                        placeholder="Nombre Condición"
                        v-model="oStateModal.nombreCondicion"
                        @keyup.enter="handleModalValidation()"
                        class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                    />
                    <input
                        type="text"
                        placeholder="Abreviación"
                        v-model="oStateModal.abreviacion"
                        @keyup.enter="handleModalValidation()"
                        class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                    />
                    <input
                        type="text"
                        placeholder="Descripción"
                        v-model="oStateModal.descripcion"
                        @keyup.enter="handleModalValidation()"
                        class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                    />
                </div>
                <!-- BOTONES -->
                <div class="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3 mt-6">
                    <button
                        class="btn border-none bg-white-light shadow-none mb-2 sm:mb-0 text-black hover:bg-gray-400 active:bg-white-dark px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors"
                        @click="closeModal"
                    >
                        Cancelar
                    </button>
                    <button
                        class="btn border-none bg-primary shadow-none text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors"
                        @click="handleModalValidation()"
                    >
                        {{ oStateModal.modo === 'agregar' ? 'Agregar' : 'Guardar Cambios' }}
                    </button>
                </div>
            </div>
        </ModalWindow>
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
                    :loading="conditionsStore.getIsLoading"
                    :rowClass="getRowClass"
                    skin=""
                    class="bg-white dark:bg-black text-dark dark:text-white-dark"
                    :search="(conditionsStore.getFilters as conditionsFilters).nombre" 
                >
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <!-- EDITAR CONDICION -->
                            <button
                                @click="handleModalData('editar', data)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconEdit class="text-green_plcco" />
                            </button>
                            <!-- ELIMINAR CONDICION -->
                            <button
                                @click="handleDeleteCondicion('eliminar', data)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconTrash class="text-danger" />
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
    import { onMounted, reactive, ref } from 'vue';
    import ModalWindow from '@/components/ModalWindow.vue';
    import router from '@/router';

    // VARIABLES
    const conditionsStore = useConditionsStore();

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

    // ASIGNA LAS SIGUIENTES CLASES A TODAS LAS ROWS QUE RECIBA DINAMICAMENTE
    const getRowClass = (row: any) => 'hover:bg-white-light/40 dark:hover:bg-dark/40 transition';
    
    onMounted(async () => {
        try {
            const fetch = await conditionsStore.read();
            switch (fetch.status) {
                case 200:
                    break;
                case 500:
                router.push({ name: 'error500' });
                break;
            case 503:
                router.push({ name: 'error503' });
                break;
            case 'maintenance':
                router.push({ name: 'maintenance' });
                break;
            }
        } catch (error: any) {
            customSwal({
                title: error?.error || 'Error inesperado',
                message: 'Intente de nuevo más tarde',
                icon: 'error',
            });
        }
    });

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
    const modalCondiciones = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModal = () => modalCondiciones.value?.open();
    const closeModal = () => modalCondiciones.value?.close();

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
