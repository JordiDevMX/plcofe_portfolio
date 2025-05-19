<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Órdenes Especiales</a>
        </li>
    </ul>

    <div class="p-4 my-5 rounded-md shadow-md dark:bg-black">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-1 mb-6 text-white">
            <!-- Búsqueda -->
            <form class="flex items-end justify-end xl:col-span-1 mt-2 w-full max-w-md">
                <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                    <input
                        type="text"
                        placeholder="Buscar Orden"
                        class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                    />
                    <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="">
                        <IconSearch />
                    </button>
                </div>
            </form>
        </div>

        <!-- Tabla -->
        <div class="pb-0 mt-8 overflow-x-auto">
            <div class="datatable">
                <vue3-datatable
                    :rows="rows"
                    :columns="cols"
                    :totalRows="rows?.length"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :rowClass="getRowClass"
                    skin=""
                    class="bg-white dark:bg-black text-dark dark:text-white-dark"
                    noDataContent="Sin resultados"
                >
                    <!-- Boton Capturar Pago -->
                    <template #pagos="data">
                        <button
                            @click="openModalCapturarPago"
                            class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                        >
                            Capturar
                        </button>
                    </template>
                    <!-- Boton Capturar Envio -->
                    <template #envio="data">
                        <button
                            @click="openModalEnvio"
                            class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                        >
                            Capturar
                        </button>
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
                                @click="showAlert('eliminar')"
                            >
                                <IconTrash class="text-danger" />
                            </button>
                        </div>
                    </template>
                </vue3-datatable>
            </div>
        </div>

        <!-- NUEVA MODAL CAPTURAR PAGO -->
        <ModalWindow ref="modalCapturarPago">
            <div class="w-full max-w-md mx-auto">
                <!-- Encabezado -->
                <div class="mb-6 text-center">
                    <h3 class="text-lg font-semibold">Pagos Orden</h3>
                </div>

                <!-- Formulario de pago -->
                <div class="space-y-4">
                    <!-- Inputs en una misma fila -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <!-- Contenedor para Fecha -->
                        <div>
                            <label for="fecha-pago" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Fecha</label>
                            <div class="relative flex items-center h-[42px]">
                                <!-- Input para fecha -->
                                <input
                                    id="fecha-pago"
                                    type="date"
                                    class="form-input custom-date-icon w-full h-full rounded-md border border-[#e0e6ed] bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:bg-[#1e1e1e] dark:shadow-blue_plcco/40 focus:outline-none py-2 px-3 text-black dark:text-white-dark dark:border-gray-700"
                                    title="Fecha de pago"
                                />
                            </div>
                        </div>

                        <!-- Contenedor para Monto -->
                        <div>
                            <label for="monto" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Monto</label>
                            <div class="flex items-center h-[42px]">
                                <!-- Símbolo de moneda -->
                                <div
                                    class="bg-[#eee] dark:bg-[#2d2d2d] flex justify-center items-center h-full rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:text-white-dark"
                                >
                                    $
                                </div>
                                <!-- Input para monto -->
                                <input
                                    id="monto"
                                    type="text"
                                    class="form-input rounded-l-none flex-1 border-2 text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                                    inputmode="numeric"
                                    pattern="[0-9]*"
                                />
                            </div>
                        </div>
                    </div>

                    <!-- Comentarios (opcional) -->
                    <div>
                        <label for="comentarios" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Comentarios (opcional)</label>
                        <textarea
                            id="comentarios"
                            rows="2"
                            class="form-textarea border-2 resize-none overflow-hidden w-full text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                            placeholder="Detalles adicionales del pago..."
                        ></textarea>
                    </div>

                    <!-- BOTONES -->
                    <div class="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 mt-6">
                        <button
                            type="button"
                            class="btn border-none bg-primary shadow-none text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors"
                            @click="`guardarPago`"
                        >
                            <IconSave class="mr-2 h-4 w-4" />
                            Guardar
                        </button>
                        <button
                            type="button"
                            class="btn border-none bg-white-light shadow-none mb-2 sm:mb-0 text-black hover:bg-gray-400 active:bg-white-dark px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors"
                            @click="closeModalCapturarPago"
                        >
                            <IconX class="mr-2 h-4 w-4" />
                            Cancelar
                        </button>
                    </div>
                </div>
            </div>
        </ModalWindow>

        <!-- NUEVA MODAL ENVIO -->
        <ModalWindow ref="modalEnvio">
            <div class="w-full max-w-md mx-auto">
                <!-- Encabezado -->
                <div class="mb-6 text-center">
                    <h3 class="text-lg font-semibold">Datos de Envío</h3>
                </div>

                <!-- Formulario de envío -->
                <div class="space-y-4">
                    <!-- Contenedor para Paquetería -->
                    <div>
                        <label for="paqueteria" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Paquetería</label>
                        <div class="relative flex items-center h-[42px]">
                            <!-- Selector de paquetería -->
                            <select
                                id="paqueteria"
                                class="form-select w-full h-full rounded-md border border-[#e0e6ed] bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:bg-[#1e1e1e] dark:shadow-blue_plcco/40 focus:outline-none py-2 px-3 text-black dark:text-white-dark dark:border-gray-700"
                                title="Seleccionar paquetería"
                            >
                                <option value="" disabled selected>Seleccionar paquetería</option>
                            </select>
                        </div>
                    </div>

                    <!-- Contenedor para Número de Guía -->
                    <div>
                        <label for="numeroGuia" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">N° de Guía</label>
                        <div class="flex items-center h-[42px]">
                            <!-- Input para número de guía -->
                            <input
                                id="numeroGuia"
                                type="text"
                                class="form-input w-full rounded-md border border-[#e0e6ed] bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:bg-[#1e1e1e] dark:shadow-blue_plcco/40 focus:outline-none py-2 px-3 text-black dark:text-white-dark dark:border-gray-700"
                                placeholder="Ingrese el número de guía"
                            />
                        </div>
                    </div>

                    <!-- BOTONES -->
                    <div class="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">
                        <button
                            type="button"
                            class="btn border-none bg-primary shadow-none text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors"
                            @click="`guardarEnvio`"
                        >
                            <IconSave class="mr-2 h-4 w-4" />
                            Guardar
                        </button>
                        <button
                            type="button"
                            class="btn border-none bg-white-light shadow-none mb-2 sm:mb-0 text-black hover:bg-gray-400 active:bg-white-dark px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors"
                            @click="closeModalEnvio"
                        >
                            <IconX class="mr-2 h-4 w-4" />
                            Cancelar
                        </button>
                    </div>
                </div>
            </div>
        </ModalWindow>
    </div>

    <!-- INDICADOR DE CARGA -->
    <ModalWindow ref="modalLoading" is-loading-modal="true" />
</template>

<script lang="ts" setup>
    import { onMounted, ref } from 'vue';
    import { useMeta } from '@/composables/use-meta';

    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import IconSearch from '@/components/icon/icon-search.vue';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import IconEye from '@/components/icon/icon-eye.vue';
    import IconPrinter from '@/components/icon/icon-printer.vue';
    import IconX from '@/components/icon/icon-x.vue';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import IconSave from '@/components/icon/icon-save.vue';
    import ModalWindow from '@/components/ModalWindow.vue';
    import { customSwal } from '@/mixins/generalfunctions';

    // Meta
    useMeta({ title: 'Ordenes | Especiales' });
    

    // ----> MANEJANDO MODALES <----
    const modalCapturarPago = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModalCapturarPago = () => modalCapturarPago.value?.open();
    const closeModalCapturarPago = () => modalCapturarPago.value?.close();

    const modalEnvio = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModalEnvio = () => modalEnvio.value?.open();
    const closeModalEnvio = () => modalEnvio.value?.close();

    const showAlert = async (accion: string) => {
        customSwal({
            title: `Quieres ${accion} esta orden?`,
            icon: 'question',
            showDenyButton: true,
            confirmButtonText: `Si, ${accion}`,
        });
    };

    // Columnas y filas de la tabla
    const cols = ref([
        { field: 'fecha', title: 'Fecha' },
        { field: 'numOrden', title: 'N° Orden' },
        { field: 'cliente', title: 'Cliente' },
        { field: 'estado', title: 'Estado Orden' },
        { field: 'pagos', title: 'Pagos' },
        { field: 'envio', title: 'Envio' },
        { field: 'recepcion', title: 'Recepción' },
        { field: 'moneda', title: 'Moneda' },
        { field: 'total', title: 'Total' },
        { field: 'acciones', title: 'Acciones', headerClass: 'justify-end pr-10' },
    ]);

    const rows = ref([
        {
            fecha: '17 Ene 2025',
            numOrden: '002574',
            cliente: 'Juan Antonio',
            estado: 'Generado',
            recepcion: '',
            moneda: 'Pesos',
            total: '$ 10,933.00',
        },
        {
            fecha: '17 Ene 2025',
            numOrden: '002574',
            cliente: 'Juan Antonio',
            estado: 'Generado',
            recepcion: '',
            moneda: 'Pesos',
            total: '$ 19,000.80',
        },
    ]);

    // ASIGNA LAS SIGUIENTES CLASES A TODAS LAS ROWS QUE RECIBA DINAMICAMENTE
    const getRowClass = (row: any) => 'hover:bg-white-light/40 dark:hover:bg-dark/40 transition';
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }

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
