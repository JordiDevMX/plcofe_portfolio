<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Ordenes / Cotizaciones</a>
        </li>
    </ul>

    <div class="dark:bg-black p-4 my-5 rounded-md shadow-md">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6 text-white">
            <!-- BUSCAR CON # DE ORDEN -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar Orden"
                    class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                    v-model="filters.numero_orden"
                    @keyup.enter="handleSelectionFilter"
                />
                <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="handleSelectionFilter">
                    <IconSearch />
                </button>
            </div>
            <!-- BUSCAR CON NOMBRE DEL CLIENTE -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar Cliente"
                    v-model="filters.nombre_cliente"
                    class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                    @keyup.enter="handleSelectionFilter"
                />
                <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="handleSelectionFilter">
                    <IconSearch />
                </button>
            </div>

            <!-- BUSCAR CON FABRICANTE -->
            <div class="relative w-full max-w-md">
                <select
                    v-model="filters.id_tipo_orden"
                    @change="handleSelectionFilter"
                    class="form-select border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                    title="Selecciona un fabricante"
                >
                    <option value="">Selecciona un fabricante</option>
                    <option v-for="manufacturer in manufacturer" :key="manufacturer.id_tipo_orden" :value="manufacturer.id_tipo_orden">
                        {{ manufacturer.nombre }}
                    </option>
                </select>
            </div>
            <!-- BUSQUEDA POR FECHA DE INICIO -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <div class="custom-date-icon">
                    <input
                        type="date"
                        v-model="filters.fecha_fin"
                        class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                        @keyup.enter="handleSelectionFilter"
                        title="Fecha Final"
                    />
                </div>
            </div>
            <!-- BUSQUEDA POR FECHA DE FINALIZACION -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <div class="custom-date-icon">
                    <input
                        type="date"
                        v-model="filters.fecha_fin"
                        class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                        @keyup.enter="handleSelectionFilter"
                        title="Fecha Final"
                    />
                </div>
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
                    @change="handlePageChange"
                    :loading="isLoading"
                    :rowClass="getRowClass"
                    skin=""
                    class="bg-white dark:bg-black text-dark dark:text-white-dark"
                >
                    <template #total="data">
                        <div class="text-right text-primary">{{ formatMoney(data.value.total) }}</div>
                    </template>
                    <!-- Acciones -->
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <button
                                @click="showAlert('revisar')"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-slate-600"
                            >
                                <IconEye class="border-amarillo text-blues_plcco-light" />
                            </button>
                            <button
                                @click="showAlert('imprimir')"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-slate-600"
                            >
                                <IconPrinter class="border-verde text-white-dark" />
                            </button>
                            <button
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-slate-600"
                                @click="showAlert('editar')"
                            >
                                <IconEdit class="text-yellow_plcco" />
                            </button>
                        </div>
                    </template>
                </vue3-datatable>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
    import { computed, onMounted, ref } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { useAppStore } from '@/stores/index';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import IconEdit from '@/components/icon/icon-edit.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import IconEye from '@/components/icon/icon-eye.vue';
    import IconPrinter from '@/components/icon/icon-printer.vue';
    import { useOrdersStore } from '@/stores/orderStore';
    import { useConceptStore } from '@/stores/conceptStore';
    import { ordersFilters } from '@/types/orders';
    import { formatMoney } from '@/mixins/generalfunctions';
    import ModalWindow from '@/components/ModalWindow.vue';

    // SWEET ALERTS
    import { customSwal } from '@/mixins/generalfunctions';

    // Variables
    const store = useAppStore();
    const modal1 = ref(false);
    const modalImpresion = ref(false);
    const modalEditar = ref(false);

    //Métodos
    // Computed para obtener categorías desde el store
    const manufacturer = computed(() => conceptStore.getOrderTypes);
    const ordersStore = useOrdersStore();
    const conceptStore = useConceptStore();

    const filters = computed(() => ordersStore.getFilters as ordersFilters);

    /**
     * Handle selection change event from a filter component.
     *
     * @param {string} value The selected value.
     * @param {string} property The property name in the filters object that corresponds to the selected value.
     * @returns {Promise<void>} A promise that resolves when the data has been retrieved.
     */
    const handleSelectionFilter = async (): Promise<void> => {
        await handlePageChange({ current_page: ordersStore.getCurrentPage });
    };

    onMounted(async () => {
        openModalLoading();
        await ordersStore.readOrders();
        await conceptStore.readAllConcepts(); // get manufacter
        closeModalLoading();
    });

    // Meta
    useMeta({ title: 'Ordenes' });

    // Columnas y filas de la tabla
    const cols =
        ref([
            { field: 'fecha', title: 'Fecha' },
            { field: 'numero_orden', title: 'N° Orden' },
            { field: 'id_tipo_orden', title: 'Tipo' },
            { field: 'cliente', title: 'Cliente' },
            { field: 'moneda', title: 'Moneda' },
            { field: 'total', title: 'Total', headerClass: 'justify-end' },
            { field: 'acciones', title: 'Acciones', headerClass: 'justify-end pr-8' },
        ]) || [];

    // ASIGNA LAS SIGUIENTES CLASES A TODAS LAS ROWS QUE RECIBA DINAMICAMENTE
    const getRowClass = (row: any) => 'hover:bg-white-light/40 dark:hover:bg-dark/40 transition';

    const isLoading = computed(() => ordersStore.getIsLoading);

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
            ordersStore.filters.page = data.current_page;

            // Obtener los datos del servidor usando los filtros actualizados
            await ordersStore.readOrders();
        } catch (error) {
            console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
        }
    };

    // ----> MODALES <----

    const showAlert = async (accion: string) => {
        customSwal({
            title: `Quieres ${accion} esta orden?`,
            icon: 'question',
            showDenyButton: true,
            confirmButtonText: `Si, ${accion}`,
            denyButtonText: 'No, cancelar',
        });
    };

    const loadingModal = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModalLoading = () => loadingModal.value?.open();
    const closeModalLoading = () => loadingModal.value?.close();
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }

    /* Estilo para el contenedor del input */
    .custom-date-icon {
        position: relative;
        width: 100%;
    }

    /* Para personalizar el icono del calendario en navegadores basados en Webkit (Chrome, Safari) */
    .custom-date-icon input[type='date']::-webkit-calendar-picker-indicator {
        background-image: url('desactivar icono por defecto'); /* Opcional: Cambiar el icono por defecto */
        cursor: pointer;
        width: 20px;
        height: 20px;
        opacity: 0.8;
        padding: 0px;
    }

    .custom-date-icon::before {
        content: '📅';
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        width: 20px;
        height: 20px;
        pointer-events: none; /* Permite hacer clic en el input debajo */
        background-image: url('desactivar icono por defecto');
        background-size: contain;
        background-repeat: no-repeat;
        z-index: 1;
    }
</style>
