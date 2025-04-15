<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="text-primary hover:underline">Ordenes</a>
        </li>
        <li class="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
            <span>Ordenes y Cotizaciones</span>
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
                    v-model="(ordersStore.getFilters as ordersFilters).numero_orden"
                    @keyup.enter="handlePageChange({ current_page: ordersStore.getCurrentPage })"
                />
                <button
                    class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                    @click="handlePageChange({ current_page: ordersStore.getCurrentPage })"
                >
                    <IconSearch />
                </button>
            </div>
            <!-- BUSCAR CON NOMBRE DEL CLIENTE -->
            <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                <input
                    type="text"
                    placeholder="Buscar Cliente"
                    v-model="(ordersStore.getFilters as ordersFilters).nombre_cliente"
                    class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                    @keyup.enter="handlePageChange({ current_page: ordersStore.getCurrentPage })"
                />
                <button
                    class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                    @click="handlePageChange({ current_page: ordersStore.getCurrentPage })"
                >
                    <IconSearch />
                </button>
            </div>

            <!-- BUSCAR CON FABRICANTE -->
            <div class="relative w-full max-w-md">
                <select
                    v-model="(ordersStore.getFilters as ordersFilters).id_tipo_orden"
                    @change="handlePageChange({ current_page: ordersStore.getCurrentPage })"
                    class="form-select border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                    title="Selecciona un fabricante"
                >
                    <option value="">Selecciona un fabricante</option>
                    <option v-for="manufacturer in manufacturer" :key="manufacturer.id_tipo_orden" :value="manufacturer.id_tipo_orden">
                        {{ manufacturer.nombre }}
                    </option>
                </select>
            </div>
            <!-- BUSQUEDA POR FECHAS -->
            <flat-pickr
                v-model="(ordersStore.getFilters as ordersFilters).rango_fechas"
                @input="handlePageChange({ current_page: ordersStore.getCurrentPage })"
                class="form-input"
                :config="rangeCalendar"
            ></flat-pickr>
        </div>

        <!-- Tabla -->
        <div class="pb-0 mt-8 overflow-x-auto">
            <div class="datatable">
                <!---- PAGINACION ---->
                <vue3-datatable
                    :rows="ordersStore.getAll"
                    :columns="cols"
                    :totalRows="ordersStore.getTotal"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :pageSize="ordersStore.getPerPage"
                    @change="handlePageChange"
                    :loading="ordersStore.getIsLoading"
                    :rowClass="getRowClass"
                    skin=""
                    class="bg-white dark:bg-black text-dark dark:text-white-dark"
                    :search="(ordersStore.getFilters as ordersFilters).nombre_cliente"
                >
                    <template #id_tipo_moneda="data">
                        <div>{{ data.value.id_tipo_moneda === 1 ? 'Pesos' : 'Dolares' }}</div>
                    </template>
                    <template #total="data">
                        <div class="text-right text-primary">{{ formatMoney(data.value.total) }}</div>
                    </template>
                    <!-- Acciones -->
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <button
                                @click="showAlert('ver', data.value.id)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-slate-600"
                            >
                                <IconEye class="border-amarillo text-blues_plcco-light" />
                            </button>
                            <button
                                @click="showAlert('descargar', data.value.id)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-slate-600"
                            >
                                <IconDownload class="border-verde text-white-dark" />
                            </button>
                            <button
                                @click="showAlert('editar', data.value.id)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-slate-600"
                            >
                                <IconEdit class="text-yellow_plcco" />
                            </button>
                        </div>
                    </template>
                </vue3-datatable>
            </div>
        </div>
    </div>
    <ModalWindow ref="modalLoading" is-loading-modal="true" />
</template>

<script lang="ts" setup>
    // VUE
    import { computed, onMounted, ref } from 'vue';
    import { useRouter } from 'vue-router';

    // DATATABLE
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import { useMeta } from '@/composables/use-meta';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';

    // INPUT DATEPICKER
    import flatPickr from 'vue-flatpickr-component';
    import 'flatpickr/dist/flatpickr.css';

    // ICONS
    import IconEdit from '@/components/icon/icon-edit.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import IconEye from '@/components/icon/icon-eye.vue';
    import IconDownload from '@/components/icon/icon-download.vue';

    // STORES
    import { useAppStore } from '@/stores/index';
    import { useOrdersStore } from '@/stores/orderStore';
    import { useConceptStore } from '@/stores/conceptStore';

    // OTROS
    import { customSwal } from '@/mixins/generalfunctions';
    import { ordersFilters } from '@/types/orders';
    import { formatMoney } from '@/mixins/generalfunctions';
    import ModalWindow from '@/components/ModalWindow.vue';

    //Métodos
    // Computed para obtener categorías desde el store
    const manufacturer = computed(() => conceptStore.getOrderTypes);
    const ordersStore = useOrdersStore();
    const conceptStore = useConceptStore();
    const store = useAppStore();
    const router = useRouter();

    onMounted(async () => {
        openModalLoading();
        try {
            await conceptStore.readAllConcepts(); // get manufacter
            const fetch = await ordersStore.read();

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
        } finally {
            closeModalLoading();
        }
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
            { field: 'id_tipo_moneda', title: 'Moneda' },
            { field: 'total', title: 'Total', headerClass: 'justify-end' },
            { field: 'acciones', title: 'Acciones', headerClass: 'justify-end pr-8' },
        ]) || [];

    // ASIGNA LAS SIGUIENTES CLASES A TODAS LAS ROWS QUE RECIBA DINAMICAMENTE
    const getRowClass = (row: any) => 'hover:bg-white-light/40 dark:hover:bg-dark/40 transition';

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
            await ordersStore.read();
        } catch (error) {
            console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
        }
    };

    // ----> MODALES <----

    const showAlert = (accion: string, id?: any) => {
        customSwal({
            title: `Quieres ${accion} esta orden?`,
            icon: 'question',
            showDenyButton: true,
            confirmButtonText: `Si, ${accion}`,
            thenFunction: async (result) => {
                if (!result.isConfirmed) return;
                openModalLoading();
                switch (accion) {
                    case 'ver':
                        await ordersStore.view(id || console.error('No se encontro el id de la orden a revisar'));
                        break;
                    case 'descargar':
                        await ordersStore.download(id || console.error('No se encontro el id de la orden a descargar'));
                        break;
                    case 'editar':
                        await router.push({ name: 'EditarOrden', params: { id: id || console.error('No se encontro el id de la orden') } });
                        break;
                    default:
                        break;
                }
                closeModalLoading();
            },
        });
    };

    const modalLoading = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModalLoading = () => modalLoading.value?.open();
    const closeModalLoading = () => modalLoading.value?.close();

    // SELECTOR DE FECHAS
    const rangeCalendar: any = ref({
        dateFormat: 'd-m-Y',
        mode: 'range',
        position: store.rtlClass === 'rtl' ? 'auto right' : 'auto left',
    });
</script>
