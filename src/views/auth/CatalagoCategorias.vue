<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="text-primary hover:underline">Ordenes / Cotizaciones</a>
        </li>
    </ul>

    <div class="bg-white p-4 my-5 rounded-md shadow-md">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 mb-6 text-white px-12">
            <!-- BUSCAR CON NOMBRE DE CATEGORIA -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-1/2">
                <input
                    type="text"
                    placeholder="Buscar Categoria por Nombre"
                    class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full"
                    v-model="filters.nombre"
                    @keyup.enter="handleSelectionFilter"
                />
                <button class="text-blue_plcco p-2 flex items-center justify-center" @click="handleSelectionFilter">
                    <IconSearch />
                </button>
            </div>

            <div class="flex w-full justify-end items-center">
                <!-- BOTON PARA AGREGAR CATEGORIA EN MODAL -->
                <button
                    type="button"
                    class="flex items-center px-4 py-3 rounded-md bg-primary dark:bg-gray-700 hover:bg-skyblue_plcco dark:hover:bg-gray-600"
                    @click="handleModalData('agregar')"
                >
                    <p>Agregar Nueva Categoria</p>
                </button>
            </div>

            <dialog ref="modalWindowCategory" class="modal">
                <div class="modal-content">
                    <h2 class="text-lg font-bold mb-4">
                        {{ oStateModal.modo === 'agregar' ? 'Agregar Nueva Categoria' : 'Editar Categoria' }}
                    </h2>
                    <div class="relative border border-white-dark/20 rounded-md flex items-center h-11 mr-6">
                        <input
                            type="text"
                            placeholder="Nombre Categoria"
                            v-model="oStateModal.nombreCategoria"
                            @keyup.enter="handleModalWindow()"
                            class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none h-1 w-full py-4"
                        />
                        <input
                            type="text"
                            placeholder="Sub-Categoria"
                            v-model="oStateModal.nombreSubcategoria"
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
                    :rows="categoriesStore.getAllCategories"
                    :columns="cols"
                    :totalRows="categoriesStore.getTotalCategories"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :pageSize="categoriesStore.getPerPage"
                    @change="handlePageChange"
                    :loading="isLoading"
                >
                    <template #acciones="data">
                        <div class="grid grid-cols-3 gap-2">
                            <!-- EDITAR CATEGORIA -->
                            <button
                                type="button"
                                @click="handleModalData('editar', data)"
                                class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                            >
                                <IconEdit />
                            </button>
                            <!-- ELIMINAR CATEGORIA -->
                            <button
                                type="button"
                                @click="handleDeleteCaregory('eliminar', data)"
                                class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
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
    import { onMounted, ref, computed, reactive, isProxy, proxyRefs } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { useAppStore } from '@/stores/index';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import IconEdit from '@/components/icon/icon-edit.vue';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import IconFolderPlus from '@/components/icon/icon-folder-plus.vue';
    import IconPlus from '@/components/icon/icon-plus.vue';
    import { useCategoriesStore } from '@/stores/categoriesStore';
    import { useOrdersStore } from '@/stores/orderStore';
    import { categoriesFilters } from '@/types/categories';
    import Swal from 'sweetalert2';
    import IconSearch from '@/components/icon/icon-search.vue';
    import { customSwal } from '@/mixins/generalfunctions';
    import messages from '@intlify/vite-plugin-vue-i18n/messages';

    // VARIABLES
    const categoriesStore = useCategoriesStore();
    const filters = computed(() => categoriesStore.getFilters as categoriesFilters);
    const isLoading = computed(() => categoriesStore.getIsLoading);

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    // Columnas y filas de la tabla
    const cols =
        ref([
            { field: 'nombre', title: 'Categoría' },
            { field: 'acciones', title: 'Acciones' },
        ]) || [];

    onMounted(async () => {
        await categoriesStore.readCategories();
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
        await handlePageChange({ current_page: categoriesStore.getCurrentPage });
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
            categoriesStore.filters.page = data.current_page;

            // Obtener los datos del servidor usando los filtros actualizados
            await categoriesStore.readCategories();
        } catch (error) {
            console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
        }
    };

    // ----> MODALES <----

    // 1.- VARIABLE DE OBJECTO REACTIVA PARA MANEJAR EL MODAL
    const oStateModal = reactive({
        // VA A MANEJAR EL VALOR DEL NOMBRE DE LA CATEGORIA Y SUB-CATEGORIA
        nombreCategoria: '',
        nombreSubcategoria: '',
        // EL ID DE LA CATEGORIA PARA PODER ACTUALIZAR SI SE NECESITA
        idCategoria: null,
        // MODO DEL MODAL: EDITAR O AGREGAR
        modo: '',
        // GUARDAR LA MODAL PARA MANIPULACION
    });

    const oCustomSwalParams = reactive({
        title: '',
        icon: 'success',
        confirmButtonText: 'Aceptar',
        denyButtonText: 'Cancelar',
        showDenyButton: false,
    });

    const oActionTakenModal = reactive({
        title: '',
    });

    // MODAL WINDOW QUE CONFIRMA LA ACCION REALIZADA
    import { showActionTakenModal } from '@/mixins/generalfunctions';
    // const showActionTakenWindow = (accion: string, data: any) => {
    //     toast.fire({
    //         icon: 'success',
    //         title: `${accion} realizado con exito!`,
    //         padding: '2em',
    //         customClass: { popup: 'sweet-alerts' },
    //     });
    // };

    const modalWindowCategory = ref(null);

    const openModal = () => {
        modalWindowCategory.value.showModal();
    };

    const closeModal = () => {
        modalWindowCategory.value.close();
    };

    const cleanModal = () => {
        oStateModal.nombreCategoria = '';
        oStateModal.idCategoria = null;
        oStateModal.nombreSubcategoria = '';
    };

    // PROPIEDAD QUE INDIQUE QUE ESTA ABIERTA O CERRADA LA MODAL
    const handleModalData = async (accion: string, data?: any) => {
        oStateModal.nombreCategoria = data?.value?.nombre || '';
        oStateModal.idCategoria = data?.value?.id_categoria || '';
        openModal();
        oStateModal.modo = accion;
    };

    const handleDeleteCaregory = async (accion: string, data: any) => {
        oStateModal.modo = accion;
        oStateModal.idCategoria = data?.value?.id_categoria || '';
        oCustomSwalParams.title = `¿Estás seguro de que quieres eliminar esta categoría?`;
        oCustomSwalParams.icon = 'warning';
        oCustomSwalParams.showDenyButton = true;
        oCustomSwalParams.confirmButtonText = 'Si, eliminar';
        oCustomSwalParams.thenFunction = async (result) => {
            if (result.isConfirmed) {
                const response = await categoriesStore.deleteCategory(oStateModal.idCategoria);
                oActionTakenModal.title = response.message;
                showActionTakenModal(oActionTakenModal);
                categoriesStore.readCategories();
            }
        };
        customSwal(oCustomSwalParams);
    };

    const handleModalWindow = async () => {
        if (!oStateModal.nombreCategoria) {
            oCustomSwalParams.title = 'Recuerda ingresar el nombre de la categoria';
            oCustomSwalParams.icon = 'warning';
            oCustomSwalParams.thenFunction = (result) => {
                if (result.isConfirmed) return openModal();
            };

            closeModal();
            return customSwal(oCustomSwalParams);
        }
        oCustomSwalParams.title = `Categoria ${oStateModal.nombreCategoria} ${oStateModal.modo}`;
        closeModal();
        const response =
            oStateModal.modo === 'editar' ? await categoriesStore.editCategory(oStateModal) : await categoriesStore.addNewCategory(oStateModal.nombreCategoria);
        categoriesStore.readCategories();
        oActionTakenModal.title = response.message;
        showActionTakenModal(oActionTakenModal);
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
