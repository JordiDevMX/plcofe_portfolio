<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Catálogo / Categorias</a>
        </li>
    </ul>

    <div class="p-4 my-5 rounded-md shadow-md dark:bg-black">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1 mb-6 text-white px-12">
            <!-- BUSCAR CON NOMBRE DE CATEGORIA -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar Categoria por Nombre"
                    class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                    v-model="(categoriesStore.getFilters as categoriesFilters).nombre"
                    @keyup.enter="handlePageChange({ current_page: categoriesStore.getCurrentPage })"
                />
                <button
                    class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                    @click="handlePageChange({ current_page: categoriesStore.getCurrentPage })"
                >
                    <IconSearch />
                </button>
            </div>
            <div class="flex w-full justify-end items-center">
                <!-- BOTON PARA AGREGAR CATEGORIA EN MODAL -->
                <button class="flex items-center px-4 py-3 rounded-md bg-primary hover:bg-blues_plcco active:bg-blue_plcco" @click="handleModalData('agregar')">
                    <p>Agregar Nueva Categoria</p>
                </button>
            </div>

            <ModalWindow ref="modalCategorias">
                <div class="flex flex-col gap-4 text-black dark:text-white-dark text-center">
                    <h2 class="text-lg font-bold mb-4">
                        {{ oStateModal.modo === 'agregar' ? 'Agregar Nueva Categoria' : 'Editar Categoria' }}
                    </h2>
                    <!-- ESCRIBIR NOMBRE DE CATEGORIA -->
                    <div class="relative border border-white-dark/20 rounded-md flex items-center h-11 mr-6">
                        <input
                            type="text"
                            placeholder="Nombre Categoria"
                            v-model="oStateModal.nombre"
                            @keyup.enter="handleModalWindow()"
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
                    :rows="categoriesStore.getAll"
                    :columns="cols"
                    :totalRows="categoriesStore.getTotal"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :pageSize="categoriesStore.getPerPage"
                    @change="handlePageChange"
                    :loading="categoriesStore.getIsLoading"
                    :rowClass="getRowClass"
                    skin=""
                    class="bg-white dark:bg-black text-dark dark:text-white-dark"
                    :search="(categoriesStore.getFilters as categoriesFilters).nombre"
                >
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <!-- EDITAR CATEGORIA -->
                            <button
                                @click="handleModalData('editar', data)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconEdit class="text-green_plcco" />
                            </button>
                            <!-- ELIMINAR CATEGORIA -->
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
    import { useCategoriesStore } from '@/stores/categoryStore';
    import { categoriesFilters } from '@/types/categories';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { onMounted, reactive, ref } from 'vue';
    import ModalWindow from '@/components/ModalWindow.vue';
    import router from '@/router';

    const categoriesStore = useCategoriesStore();

    // Meta
    useMeta({ title: 'Catálogo | Categorías' });

    // Columnas y filas de la tabla
    const cols =
        ref([
            { field: 'nombre', title: 'Categoría' },
            { field: 'acciones', title: 'Acciones', headerClass: 'text-right justify-end w-full pr-4' },
        ]) || [];

    // ASIGNA LAS SIGUIENTES CLASES A TODAS LAS ROWS QUE RECIBA DINAMICAMENTE
    const getRowClass = (row: any) => 'hover:bg-white-light/40 dark:hover:bg-dark/40 transition';

    onMounted(async () => {
        try {
            const fetch = await categoriesStore.read();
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
            await categoriesStore.read();
        } catch (error) {
            console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
        }
    };

    // ----> MODALES <----

    // 1.- VARIABLE DE OBJECTO REACTIVA PARA MANEJAR EL MODAL
    const oStateModal = reactive({
        nombre: '',
        idCategoria: 0,
        modo: '',
    });

    const modalCategorias = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModal = () => modalCategorias.value?.open();
    const closeModal = () => modalCategorias.value?.close();

    const cleanModal = () => {
        oStateModal.nombre = '';
        oStateModal.idCategoria = 0;
    };

    // PROPIEDAD QUE INDIQUE QUE ESTA ABIERTA O CERRADA LA MODAL
    const handleModalData = async (accion: string, data?: any) => {
        oStateModal.nombre = data?.value?.nombre || '';
        oStateModal.idCategoria = data?.value?.id_categoria || '';
        openModal();
        oStateModal.modo = accion;
    };

    const handleDeleteCategory = async (accion: string, data: any) => {
        oStateModal.modo = accion;
        oStateModal.idCategoria = data?.value?.id_categoria || 0;
        customSwal({
            title: `¿Estás seguro de que quieres eliminar esta categoría?`,
            icon: 'question',
            showDenyButton: true,
            confirmButtonText: 'Si, eliminar',
            thenFunction: async (result) => {
                if (result.isConfirmed && oStateModal?.idCategoria !== null) {
                    try {
                        const response = await categoriesStore.delete(oStateModal.idCategoria);
                        showActionTakenModal({ title: response.data.message || 'Acción realizada con éxito' });
                        categoriesStore.read();
                    } catch (error: any) {
                        customSwal({
                            title: error?.error || 'Error inesperado',
                            message: 'Intente de nuevo más tarde',
                            icon: 'error',
                        });
                    }
                }
            },
        });
    };

    const handleModalWindow = async () => {
        if (!oStateModal.nombre) {
            closeModal();
            return customSwal({
                title: 'Recuerda ingresar el nombre de la categoria',
                icon: 'warning',
                thenFunction: (result) => {
                    if (result.isConfirmed || result.isDismissed) return openModal();
                },
            });
        }

        closeModal();
        try {
            const response =
                oStateModal.modo === 'editar'
                    ? await categoriesStore.edit({ idCategoria: oStateModal.idCategoria, nombreCategoria: oStateModal.nombre })
                    : await categoriesStore.addNew(oStateModal.nombre);

            showActionTakenModal({ title: response.data.message || 'Acción realizada con éxito' });
            categoriesStore.read();
        } catch (error: any) {
            customSwal({
                title: error?.error || 'Error inesperado',
                message: 'Intente de nuevo más tarde',
                icon: 'error',
            });
        } finally {
            cleanModal();
        }
    };
</script>
