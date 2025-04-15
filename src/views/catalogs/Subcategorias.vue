<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Catálogo / Subcategorías</a>
        </li>
    </ul>

    <div class="dark:bg-black p-4 my-5 rounded-md shadow-md">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 mb-6 text-white px-12">
            <!-- BUSCAR POR NOMBRE DE SUBCATEGORIA -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar por Nombre de Subcategoria"
                    class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                    v-model="(subcategoriesStore.getFilters as subcategoriesFilters).nombre"
                    @keyup.enter="handlePageChange({ current_page: subcategoriesStore.getCurrentPage })"
                />
                <button
                    class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                    @click="handlePageChange({ current_page: subcategoriesStore.getCurrentPage })"
                >
                    <IconSearch />
                </button>
            </div>

            <div class="flex w-full justify-end items-center">
                <!-- BOTON PARA AGREGAR SUBCATEGORIA EN MODAL -->
                <button class="flex items-center px-4 py-3 rounded-md bg-primary hover:bg-blues_plcco active:bg-blue_plcco" @click="handleModalData('agregar')">
                    <p>Agregar Nueva Subcategoria</p>
                </button>
            </div>

            <ModalWindow ref="modalSubcategorias">
                <div class="flex flex-col gap-4 text-black dark:text-white-dark">
                    <h2 class="text-lg font-bold mb-4 text-center">
                        {{ oStateModal.modo === 'agregar' ? 'Agregar Nueva Subcategoria' : 'Editar Subcategoria' }}
                    </h2>
                    <div class="relative border border-white-dark/20 rounded-md flex items-center h-11 mr-6">
                        <input
                            type="text"
                            placeholder="Nombre Subcategoria"
                            v-model="oStateModal.nombreSubcategoria"
                            @keyup.enter="handleModalWindow()"
                            class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                        />
                    </div>
                    <!-- SELECCIONAR SUBCATEGORIA -->
                    <select
                        class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                        v-model="oStateModal.idCategoria"
                    >
                        <option value="">Selecciona una Categoria</option>
                        <option v-for="categoria in categoriesStore.getAll" :value="categoria.id_categoria">{{ categoria.nombre }}</option>
                    </select>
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
                            @click="handleModalWindow()"
                        >
                            {{ oStateModal.modo === 'agregar' ? 'Agregar' : 'Guardar Cambios' }}
                        </button>
                    </div>
                </div>
            </ModalWindow>
        </div>

        <!-- Tabla -->
        <div class="pb-0 px-12 mt-8 overflow-x-auto">
            <div class="datatable">
                <vue3-datatable
                    :rows="subcategoriesStore.getAll"
                    :columns="cols"
                    :totalRows="subcategoriesStore.getTotal"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :pageSize="subcategoriesStore.getPerPage"
                    @change="handlePageChange"
                    :loading="subcategoriesStore.getIsLoading"
                    :rowClass="getRowClass"
                    skin=""
                    class="bg-white dark:bg-black text-dark dark:text-white-dark"
                    :search="(subcategoriesStore.getFilters as subcategoriesFilters).nombre"
                >
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <!-- EDITAR SUBCATEGORIA -->
                            <button
                                @click="handleModalData('editar', data)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconEdit class="text-green_plcco" />
                            </button>
                            <!-- ELIMINAR SUBCATEGORIA -->
                            <button
                                @click="handleDeleteSubCategory('eliminar', data)"
                                class="w-fit p-2 rounded-full text-danger dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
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
    import { useSubcategoriesStore } from '@/stores/subcategoriesStore';
    import { subcategoriesFilters } from '@/types/subcategories';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { computed, onMounted, reactive, ref } from 'vue';
    import { useCategoriesStore } from '@/stores/categoryStore';
    import ModalWindow from '@/components/ModalWindow.vue';
    import router from '@/router';

    // VARIABLES
    const subcategoriesStore = useSubcategoriesStore();
    const categoriesStore = useCategoriesStore();

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    // Columnas y filas de la tabla
    const cols =
        ref([
            { field: 'nombre', title: 'Subcategoria' },
            { field: 'acciones', title: 'Acciones', headerClass: 'justify-end pr-4' },
        ]) || [];

    // ASIGNA LAS SIGUIENTES CLASES A TODAS LAS ROWS QUE RECIBA DINAMICAMENTE
    const getRowClass = (row: any) => 'hover:bg-white-light/40 dark:hover:bg-dark/40 transition';

    onMounted(async () => {
        try {
            const fetch = await subcategoriesStore.read();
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
            subcategoriesStore.filters.page = data.current_page;

            // Obtener los datos del servidor usando los filtros actualizados
            await subcategoriesStore.read();
        } catch (error) {
            console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
        }
    };

    // ----> MODALES <----

    // 1.- VARIABLE DE OBJECTO REACTIVA PARA MANEJAR EL MODAL
    const oStateModal = reactive({
        idSubcategoria: 0,
        nombreSubcategoria: '',
        idCategoria: 0,
        modo: '',
    });

    const modalSubcategorias = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModal = () => modalSubcategorias.value?.open();
    const closeModal = () => modalSubcategorias.value?.close();

    const cleanModal = () => {
        oStateModal.idSubcategoria = 0;
        oStateModal.idCategoria = 0;
        oStateModal.nombreSubcategoria = '';
    };

    // PROPIEDAD QUE INDIQUE QUE ESTA ABIERTA O CERRADA LA MODAL
    const handleModalData = async (accion: string, data?: any) => {
        oStateModal.idSubcategoria = data?.value?.id_subcategoria || '';
        oStateModal.idCategoria = data?.value?.id_categoria || '';
        oStateModal.nombreSubcategoria = data?.value?.nombre || '';
        openModal();
        oStateModal.modo = accion;
    };

    const handleDeleteSubCategory = async (accion: string, data: any) => {
        oStateModal.modo = accion;
        oStateModal.idCategoria = data?.value?.id_categoria || 0;
        oStateModal.idSubcategoria = data?.value?.id_subcategoria || 0;
        customSwal({
            title: `¿Estás seguro de que quieres eliminar esta SubCategoría?`,
            icon: 'question',
            showDenyButton: true,
            confirmButtonText: 'Si, eliminar',
            thenFunction: async (result) => {
                if (result.isConfirmed && oStateModal?.idCategoria !== null) {
                    const response = await subcategoriesStore.delete(oStateModal.idSubcategoria);
                    showActionTakenModal({ title: response.message });
                    subcategoriesStore.read();
                }
            },
        });
    };

    const handleModalWindow = async () => {
        if (!oStateModal.nombreSubcategoria) {
            closeModal();
            return customSwal({
                title: 'Recuerda ingresar el nombre de la Subcategoria',
                icon: 'warning',
                thenFunction: (result) => {
                    if (result.isConfirmed) return openModal();
                },
            });
        }
        closeModal();
        const response =
            oStateModal.modo === 'editar'
                ? await subcategoriesStore.edit({
                      idSubcategoria: oStateModal.idSubcategoria,
                      idCategoria: oStateModal.idCategoria,
                      nombreSubcategoria: oStateModal.nombreSubcategoria,
                  })
                : await subcategoriesStore.addNew(oStateModal.idCategoria, oStateModal.nombreSubcategoria);
        showActionTakenModal({ title: response.message });
        subcategoriesStore.read();
        cleanModal();
    };
</script>
