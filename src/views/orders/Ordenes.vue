<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="text-blue_plcco hover:underline">Ordenes / Cotizaciones</a>
        </li>
    </ul>

    <div class="bg-white p-4 my-5 rounded-md shadow-md">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-1 mb-6 text-white">
            <!-- FIXME: FILTRADO DE BUSQUEDA -->
            <!-- Búsqueda -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar Orden"
                    v-model="filters"
                    class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full"
                    @keyup.enter="handleSelectionFilter(ordersStore.filters.id_tipo_orden, 'numero_orden')"
                />
                <button
                    class="text-blue_plcco p-2 flex items-center justify-center"
                    @click="handleSelectionFilter(ordersStore.filters.id_tipo_orden, 'numero_orden')"
                >
                    <IconSearch />
                </button>
            </div>
            <!-- Búsqueda -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar Cliente"
                    v-model="filters"
                    class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full"
                    @keyup.enter="handleSelectionFilter(ordersStore.filters.nombre_cliente, 'cliente')"
                />
                <button
                    class="text-blue_plcco p-2 flex items-center justify-center"
                    @click="handleSelectionFilter(ordersStore.filters.nombre_cliente, 'cliente')"
                >
                    <IconSearch />
                </button>
            </div>

            <!-- Select Fabricante -->
            <div class="relative w-full max-w-md">
                <select
                    v-model="filters"
                    @change="handleSelectionFilter(ordersStore.filters.id_tipo_orden, 'tipo_orden')"
                    class="form-select text-white-dark border-2 w-full"
                >
                    <option value=" ">Selecciona una opción</option>
                    <option v-for="manufacturer in manufacturer" :key="manufacturer.id_tipo_orden" :value="manufacturer.id_tipo_orden">
                        {{ manufacturer.nombre }}
                    </option>
                </select>
            </div>
        </div>

        <!-- Tabla -->
        <div class="pb-0 mt-8 overflow-x-auto">
            <div class="datatable">
                <!---- PAGINACION ---->
                <vue3-datatable
                    :rows="ordersStore.getAllOrders"
                    :columns="cols"
                    :totalRows="ordersStore.getTotalOrders"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :pageSize="ordersStore.getPerPage"
                    @change="ordersStore.readOrders"
                >
                    <!-- FIXME: -->
                    <!-- EL EVENTO @change EMITE UN OBJETO CON LA PROPIEDAD current_page. ESTE OBJETO SE PASA
                 DIRECTAMENTE A LA FUNCION readOrders -->
                    <!-- Acciones -->
                    <template #acciones="data">
                        <div class="grid grid-cols-3 gap-2">
                            <button
                                type="button"
                                @click="modal1 = true"
                                class="w-fit p-2 rounded-full border-amarillo text-yellow_plcco hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-dark/60"
                            >
                                <IconEye />
                            </button>
                            <button
                                type="button"
                                @click="modalImpresion = true"
                                class="w-fit p-2 rounded-full border-verde text-green_plcco hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-dark/60"
                            >
                                <IconPrinter />
                            </button>
                            <button
                                type="button"
                                @click="modalEditar = true"
                                class="w-fit p-2 rounded-full border-skyblue_plcco text-[#61A3BA] hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-dark/60"
                            >
                                <IconEdit />
                            </button>
                        </div>
                    </template>
                </vue3-datatable>
            </div>
        </div>

        <!-- Modal -->
        <TransitionRoot appear :show="modal1" as="template">
            <Dialog as="div" @close="modal1 = false" class="relative z-50">
                <TransitionChild
                    as="template"
                    enter="duration-300 ease-out"
                    enter-from="opacity-0"
                    enter-to="opacity-100"
                    leave="duration-200 ease-in"
                    leave-from="opacity-100"
                    leave-to="opacity-0"
                >
                    <DialogOverlay class="fixed inset-0 bg-[black]/60" />
                </TransitionChild>
                <div class="fixed inset-0 overflow-y-auto">
                    <div class="flex min-h-full items-start justify-center px-4 py-8">
                        <TransitionChild
                            as="template"
                            enter="duration-300 ease-out"
                            enter-from="opacity-0 scale-95"
                            enter-to="opacity-100 scale-100"
                            leave="duration-200 ease-in"
                            leave-from="opacity-100 scale-100"
                            leave-to="opacity-0 scale-95"
                        >
                            <DialogPanel class="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-sm text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modal1 = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-5 text-center">
                                    <p>¿Desea ver la orden?</p>
                                    <div class="flex justify-center items-center mt-8">
                                        <button type="button" @click="modal1 = false" class="btn bg-[#46ac63] text-white">Aceptar</button>
                                        <button type="button" @click="modal1 = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">Cancelar</button>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
        <!-- Modal Impresión -->
        <TransitionRoot appear :show="modalImpresion" as="template">
            <Dialog as="div" @close="modal1 = false" class="relative z-50">
                <TransitionChild
                    as="template"
                    enter="duration-300 ease-out"
                    enter-from="opacity-0"
                    enter-to="opacity-100"
                    leave="duration-200 ease-in"
                    leave-from="opacity-100"
                    leave-to="opacity-0"
                >
                    <DialogOverlay class="fixed inset-0 bg-[black]/60" />
                </TransitionChild>
                <div class="fixed inset-0 overflow-y-auto">
                    <div class="flex min-h-full items-start justify-center px-4 py-8">
                        <TransitionChild
                            as="template"
                            enter="duration-300 ease-out"
                            enter-from="opacity-0 scale-95"
                            enter-to="opacity-100 scale-100"
                            leave="duration-200 ease-in"
                            leave-from="opacity-100 scale-100"
                            leave-to="opacity-0 scale-95"
                        >
                            <DialogPanel class="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-sm text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalImpresion = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-5 text-center">
                                    <p>¿Desea imprimir la orden?</p>
                                    <div class="flex justify-center items-center mt-8">
                                        <button type="button" @click="modalImpresion = false" class="btn bg-[#46ac63] text-white">Aceptar</button>
                                        <button type="button" @click="modalImpresion = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">Cancelar</button>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
        <!-- Modal Editar -->
        <TransitionRoot appear :show="modalEditar" as="template">
            <Dialog as="div" @close="modal1 = false" class="relative z-50">
                <TransitionChild
                    as="template"
                    enter="duration-300 ease-out"
                    enter-from="opacity-0"
                    enter-to="opacity-100"
                    leave="duration-200 ease-in"
                    leave-from="opacity-100"
                    leave-to="opacity-0"
                >
                    <DialogOverlay class="fixed inset-0 bg-[black]/60" />
                </TransitionChild>
                <div class="fixed inset-0 overflow-y-auto">
                    <div class="flex min-h-full items-start justify-center px-4 py-8">
                        <TransitionChild
                            as="template"
                            enter="duration-300 ease-out"
                            enter-from="opacity-0 scale-95"
                            enter-to="opacity-100 scale-100"
                            leave="duration-200 ease-in"
                            leave-from="opacity-100 scale-100"
                            leave-to="opacity-0 scale-95"
                        >
                            <DialogPanel class="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-sm text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalEditar = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-5 text-center">
                                    <p>¿Desea editar la informacion de la orden #002576?</p>
                                    <div class="flex justify-center items-center mt-8">
                                        <button type="button" @click="modalImpresion = false" class="btn bg-[#46ac63] text-white">Aceptar</button>
                                        <button type="button" @click="modalEditar = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">Cancelar</button>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
    </div>
</template>

<script lang="ts" setup>
    import { computed, onMounted, reactive, ref, toRaw, toRefs } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { useAppStore } from '@/stores/index';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import IconEdit from '@/components/icon/icon-edit.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue';

    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import IconEye from '@/components/icon/icon-eye.vue';
    import IconPrinter from '@/components/icon/icon-printer.vue';
    import { useOrdersStore } from '@/stores/orderStore';
    import { useConceptStore } from '@/stores/conceptStore';

    // Variables
    const store = useAppStore();
    const modal1 = ref(false);
    const modalImpresion = ref(false);
    const modalEditar = ref(false);

    //Métodos
    // Computed para obtener categorías desde el store
    const manufacturer = computed(() => conceptStore.getAllTypes);
    const ordersStore = useOrdersStore();
    const conceptStore = useConceptStore();
    // const filters = reactive({
    //     numero_orden: '',
    //     cliente: '',
    //     tipo_orden: '',
    //     page: 1,
    // });
    const filters = computed(() => ordersStore.getFilters);
    console.log(filters);

    /**
     * Handle selection change event from a filter component.
     *
     * @param {string} value The selected value.
     * @param {string} property The property name in the filters object that corresponds to the selected value.
     * @returns {Promise<void>} A promise that resolves when the data has been retrieved.
     */
    const handleSelectionFilter = async (value: string, property: string): Promise<void> => {
        // Set the selected value in the filters
        // filters[property] = value;
        // // Reset the page number
        // filters.page = 1;
        // Retrieve the data from the server using the filters
        await ordersStore.readOrders({ current_page: ordersStore.getCurrentPage });
        console.log(filters);
    };

    // OnMounted
    onMounted(async () => {
        // FIXME:
        // EL EVENTO @change DEL PLUGIN vue3-datatable ENVIA UN OBJETO CON LOS CAMBIOS
        // REALIZADOS, Y DENTRO DE ESE OBJETO ESTA LA PROPIEDAD current_page. AQUI SE ESTA
        // INDICANDO QUE EMPEZAMOS EN LA PAGINA 1.
        await ordersStore.readOrders({ current_page: 1 });
        await conceptStore.readManufacturer(); // get manufacter
    });

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    // Columnas y filas de la tabla
    const cols =
        ref([
            { field: 'fecha', title: 'Fecha' },
            { field: 'numero_orden', title: 'N° Orden' },
            { field: 'id_tipo_orden', title: 'Tipo' },
            { field: 'cliente', title: 'Cliente' },
            { field: 'moneda', title: 'Moneda' },
            { field: 'total', title: 'Total' },
            { field: 'acciones', title: 'Acciones' },
        ]) || [];
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }
</style>
