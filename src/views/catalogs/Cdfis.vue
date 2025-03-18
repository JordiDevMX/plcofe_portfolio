<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Catálogo / CDFIS</a>
        </li>
    </ul>

    <div class="bg-white dark:bg-slate-700 p-4 my-5 rounded-md shadow-md">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-3 sm:grid-cols-3 gap-1 mb-6 text-white px-12">
            <!-- BUSCAR CON NOMBRE DE CDFIS -->
            <div class="contenedor-busqueda">
                <input
                    type="text"
                    placeholder="Buscar CDFIS por Clave"
                    class="form-input border-0 border-l rounded-none bg-white dark:bg-slate-800 dark:text-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full dark:placeholder:text-gray-400"
                    v-model="filters.clave"
                    @keyup.enter="handleSelectionFilter"
                />
                <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="handleSelectionFilter">
                    <IconSearch />
                </button>
            </div>
            <div class="contenedor-busqueda">
                <input
                    type="text"
                    placeholder="Buscar CDFIS por Nombre"
                    class="form-input border-0 border-l rounded-none bg-white dark:bg-slate-800 dark:text-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full dark:placeholder:text-gray-400"
                    v-model="filters.descripcion"
                    @keyup.enter="handleSelectionFilter"
                />
                <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="handleSelectionFilter">
                    <IconSearch />
                </button>
            </div>

            <div class="flex w-full justify-end items-center">
                <!-- BOTON PARA AGREGAR CDFIS EN MODAL -->
                <button class="flex items-center px-4 py-3 rounded-md bg-primary hover:bg-blues_plcco active:bg-blue_plcco" @click="handleModalData('agregar')">
                    <p>Agregar Nueva CDFIS</p>
                </button>
            </div>

            <dialog ref="modalWindowCategory" class="modal bg-white dark:bg-[#121212]">
                <div class="modal-content text-black dark:text-white-dark">
                    <h2 class="text-lg font-bold mb-4 text-center">
                        {{ oStateModal.modo === 'agregar' ? 'Agregar Nueva CDFIS' : 'Editar CDFIS' }}
                    </h2>
                    <div class="relative border border-white-dark/20 rounded-md flex items-center h-11 mr-6">
                        <input
                            type="text"
                            placeholder="Clave CDFIS"
                            v-model="oStateModal.claveCDFIS"
                            @keyup.enter="handleModalWindow()"
                            class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                        />
                        <input
                            type="text"
                            placeholder="Descripción CDFIS"
                            v-model="oStateModal.descripcionCDFIS"
                            @keyup.enter="handleModalWindow()"
                            class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                        />
                    </div>
                    <div class="flex justify-end mt-4">
                        <button
                            class="btn border-none bg-white-light shadow-inherit mb-2 sm:mb-0 sm:mr-2 text-black hover:bg-gray-400 active:bg-white-dark px-3 sm:px-4 py-1.5 sm:py-2 rounded-md flex items-center justify-center text-sm"
                            @click="closeModal"
                        >
                            Cancelar
                        </button>
                        <button
                            class="btn border-none bg-primary shadow-inherit text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-3 sm:px-4 py-1.5 sm:py-2 rounded-md flex items-center justify-center text-sm"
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
                    :rows="cdfisStore.getAll"
                    :columns="cols"
                    :totalRows="cdfisStore.getTotal"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :pageSize="cdfisStore.getPerPage"
                    @change="handlePageChange"
                    :loading="isLoading"
                    skin="bh-table-striped"
                    class="text-black dark:text-white"
                >
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <!-- EDITAR CDFIS -->
                            <button
                                @click="handleModalData('editar', data)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconEdit class="text-green_plcco" />
                            </button>
                            <!-- ELIMINAR CDFIS -->
                            <button
                                @click="handleDeleteCategory('eliminar', data)"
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
    import { useCdfisStore } from '@/stores/cdfisStore';
    import { cdfisFilters } from '@/types/cdfis';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { computed, onMounted, reactive, ref } from 'vue';

    // VARIABLES
    const cdfisStore = useCdfisStore();
    const filters = computed(() => cdfisStore.getFilters as cdfisFilters);
    const isLoading = computed(() => cdfisStore.getIsLoading);

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    // Columnas y filas de la tabla
    const cols =
        ref([
            { field: 'clave', title: 'CDFIS' },
            { field: 'descripcion', title: 'Descripcion CDFIS' },
            { field: 'acciones', title: 'Acciones', headerClass: 'justify-end pr-4' },
        ]) || [];

    onMounted(async () => {
        await cdfisStore.read();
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
            cdfisStore.filters.page = data.current_page;

            // Obtener los datos del servidor usando los filtros actualizados
            await cdfisStore.read();
        } catch (error) {
            console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
        }
    };

    // ----> MODALES <----

    // 1.- VARIABLE DE OBJECTO REACTIVA PARA MANEJAR EL MODAL
    const oStateModal = reactive({
        // VA A MANEJAR EL VALOR DEL NOMBRE DE LA CDFIS Y DESCRIPCION CDFIS
        claveCDFIS: '',
        descripcionCDFIS: '',
        // EL ID DE LA CDFIS PARA PODER ACTUALIZAR SI SE NECESITA
        idCDFIS: 0,
        // MODO DEL MODAL: EDITAR O AGREGAR
        modo: '',
        // GUARDAR LA MODAL PARA MANIPULACION
    });

    // MODAL WINDOW QUE CONFIRMA LA ACCION REALIZADA

    const modalWindowCategory = ref<HTMLDialogElement | null>(null);

    const openModal = () => {
        modalWindowCategory.value?.showModal();
    };

    const closeModal = () => {
        modalWindowCategory.value?.close();
    };

    const cleanModal = () => {
        oStateModal.claveCDFIS = '';
        oStateModal.descripcionCDFIS = '';
        oStateModal.idCDFIS = 0;
    };

    // PROPIEDAD QUE INDIQUE QUE ESTA ABIERTA O CERRADA LA MODAL
    const handleModalData = async (accion: string, data?: any) => {
        oStateModal.claveCDFIS = data?.value?.clave || '';
        oStateModal.descripcionCDFIS = data?.value?.descripcion || '';
        oStateModal.idCDFIS = data?.value?.id_cdfi || '';
        openModal();
        oStateModal.modo = accion;
    };

    const handleDeleteCategory = async (accion: string, data: any) => {
        oStateModal.modo = accion;
        oStateModal.idCDFIS = data?.value?.id_cdfi || 0;
        customSwal({
            title: `¿Estás seguro de que quieres eliminar este CDFI?`,
            icon: 'question',
            showDenyButton: true,
            confirmButtonText: 'Si, eliminar',
            thenFunction: async (result) => {
                if (result.isConfirmed && oStateModal?.idCDFIS !== null) {
                    const response = await cdfisStore.delete(oStateModal.idCDFIS);
                    showActionTakenModal({ title: response.message });
                    cdfisStore.read();
                }
            },
        });
    };

    const handleModalWindow = async () => {
        if (!oStateModal.claveCDFIS) {
            closeModal();
            return customSwal({
                title: 'Recuerda ingresar el nombre del CDFIS',
                icon: 'warning',
                thenFunction: (result) => {
                    if (result.isConfirmed) return openModal();
                },
            });
        }
        closeModal();
        const response =
            oStateModal.modo === 'editar'
                ? await cdfisStore.edit({ idCdfis: oStateModal.idCDFIS, clave: oStateModal.claveCDFIS, descripcion: oStateModal.descripcionCDFIS })
                : await cdfisStore.addNew(oStateModal.claveCDFIS, oStateModal.descripcionCDFIS);
        showActionTakenModal({ title: response.message });
        cdfisStore.read();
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

    .contenedor-busqueda {
        @apply relative border border-white-dark/20 rounded-md flex items-center w-full;
    }
</style>
