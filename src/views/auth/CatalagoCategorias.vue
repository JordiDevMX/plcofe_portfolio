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
            <!-- Botón de nueva categoria -->
            <div class="flex w-full justify-end items-center">
                <template v-if="bAgregarCategoria">
                    <div class="relative border border-white-dark/20 rounded-md flex items-center h-11 mr-6">
                        <input
                            type="text"
                            placeholder="Nueva Categoria"
                            v-model="sNuevaCategoria"
                            @keyup.enter="handleNewCategory(sNuevaCategoria)"
                            class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none h-1 w-full py-4"
                        />
                    </div>
                    <button
                        type="button"
                        class="flex items-center px-4 py-3 rounded-md bg-primary dark:bg-gray-700 hover:bg-skyblue_plcco dark:hover:bg-gray-600"
                        @click="handleNewCategory(sNuevaCategoria)"
                    >
                        <p>Confirmar Nueva Categoria</p>
                        <!-- <IconPlus class="text-white" /> -->
                    </button>
                </template>
                <button
                    v-if="!bAgregarCategoria"
                    type="button"
                    class="flex items-center px-4 py-3 rounded-md bg-primary dark:bg-gray-700 hover:bg-skyblue_plcco dark:hover:bg-gray-600"
                    @click="bAgregarCategoria = true"
                >
                    <p>Agregar Nueva Categoria</p>
                    <!-- <IconPlus class="text-white" /> -->
                </button>
            </div>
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
                    <!-- Acciones -->
                    <template #acciones="data">
                        <div class="grid grid-cols-3 gap-2">
                            <button
                                type="button"
                                @click="showAlert('editar', data)"
                                class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                            >
                                <IconEdit />
                            </button>
                            <button
                                type="button"
                                @click="showAlert('eliminar', data)"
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
    import { onMounted, ref, computed } from 'vue';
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

    // Variables
    const store = useAppStore();
    const modal1 = ref(false);
    const modalNuevo = ref(false);
    const modalEditar = ref(false);
    const categoriesStore = useCategoriesStore();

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

    const filters = computed(() => categoriesStore.getFilters as categoriesFilters);

    // PAGINACION

    const isLoading = computed(() => categoriesStore.getIsLoading);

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

    // ACCIONES
    const showAlert = async (accion: string, data: any) => {
        console.log(data);
        Swal.fire({
            title: `Quieres ${accion} esta orden?`,
            showCancelButton: true,
            confirmButtonText: `Si, ${accion}`,
            cancelButtonText: 'No, cancelar',
            padding: '0',
            customClass: { popup: 'sweet-alerts' },
        }).then((result) => {
            if (result.value) {
                switch (accion) {
                    case 'editar':
                        alert('Editando');
                        break;
                    case 'eliminar':
                        handleDeleteCategory(data);
                        break;
                    default:
                        console.error(`La accion ${accion} no se pudo ejecutar`);
                        break;
                }
            }
        });
    };

    const handleDeleteCategory = async (data: any) => {
        const result = await categoriesStore.deleteCategory(data.value.id_categoria);
        alert(result.message);
    };

    // AGREGAR CATEGORIA

    const bAgregarCategoria = ref(false);
    const sNuevaCategoria = ref('');

    const handleNewCategory = async (nombre: string): Promise<void> => {
        console.log(nombre);
        console.log({ nombre });
        console.log(`Nueva Categoria Agregada: ${nombre}`);
        await categoriesStore.addNewCategory(nombre);
        showAlertNewCategory(nombre);
        bAgregarCategoria.value = false;
    };

    const showAlertNewCategory = async (nombre: string) => {
        const toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            padding: '2em',
            customClass: { popup: 'sweet-alerts' },
        });
        toast.fire({
            icon: 'success',
            title: `Categoria ${nombre} agregada`,
            padding: '2em',
            customClass: { popup: 'sweet-alerts' },
        });
    };
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }
</style>
