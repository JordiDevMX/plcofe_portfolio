<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Órdenes Especiales</a>
        </li>
    </ul>

    <div class="bg-white dark:bg-slate-700 p-4 my-5 rounded-md shadow-md">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-1 mb-6 text-white">
            <!-- Búsqueda -->
            <form class="flex items-end justify-end xl:col-span-1 mt-2 w-full max-w-md">
                <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                    <input
                        type="text"
                        placeholder="Buscar Orden"
                        class="form-input border-0 border-l rounded-none bg-white dark:bg-slate-800 dark:text-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full dark:placeholder:text-gray-400"
                    />
                    <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center" @click="">
                        <IconSearch />
                    </button>
                </div>
            </form>
        </div>

        <!-- Tabla -->
        <div class="pb-0 mt-8 overflow-x-auto">
            <div class="datatable dark:text-white">
                <vue3-datatable
                    :rows="rows"
                    :columns="cols"
                    :totalRows="rows?.length"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    skin="bh-table-striped"
                    class="dark:bg-slate-700 dark:text-white"
                >
                    <!-- Boton Capturar Pago -->
                    <template #pagos="data">
                        <button
                            @click="capturarPago = true"
                            class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                        >
                            Capturar
                        </button>
                    </template>
                    <!-- Boton Capturar Envio -->
                    <template #envio="data">
                        <button
                            @click="capturarEnvio = true"
                            class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                        >
                            Capturar
                        </button>
                    </template>

                    <!-- Acciones -->
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <button
                                @click="modalVisualizar = true"
                                class="flex items-center justify-center w-8 h-8 rounded-full dark:bg-dark/40 hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-slate-600"
                                title="Ver"
                            >
                                <IconEye class="text-blues_plcco-light" />
                            </button>
                            <button
                                @click="modalImpresion = true"
                                class="flex items-center justify-center w-8 h-8 rounded-full dark:bg-dark/40 hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-slate-600"
                                title="Imprimir"
                            >
                                <IconPrinter class="text-white-dark" />
                            </button>
                            <button
                                @click="modalEliminar = true"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                                title="Eliminar"
                            >
                                <IconTrash class="text-danger" />
                            </button>
                        </div>
                    </template>
                </vue3-datatable>
            </div>
        </div>

        <!-- Modal Capturar Pago -->
        <TransitionRoot appear :show="capturarPago" as="template">
            <Dialog as="div" @close="capturarPago = false" class="relative z-50">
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
                <div class="fixed inset-0 flex items-center justify-center px-4 py-8">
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
                            <DialogPanel
                                class="panel border-0 p-4 rounded-lg overflow-hidden w-full max-w-sm text-black dark:text-white-dark bg-white dark:bg-black"
                            >
                                <button
                                    class="absolute top-4 right-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="capturarPago = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-2 text-center">
                                    <p class="text-lg font-semibold mb-4">Pagos Orden</p>
                                    <!-- Inputs en una misma fila -->
                                    <div class="flex items-center space-x-4">
                                        <!-- Contenedor para Fecha -->
                                        <div class="w-1/2">
                                            <label for="fecha" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Fecha</label>
                                            <input id="fecha" type="date" class="form-input w-full h-[42px] ltr:rounded-l-none rtl:rounded-r-none border-2" />
                                        </div>
                                        <!-- Contenedor para Monto -->
                                        <div class="w-1/2">
                                            <label for="monto" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Monto</label>
                                            <div class="flex items-center h-[42px]">
                                                <!-- Simbolo de moneda -->
                                                <div
                                                    class="bg-[#eee] h-full flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                                >
                                                    $
                                                </div>
                                                <!-- Input para monto -->
                                                <input
                                                    id="monto"
                                                    type="text"
                                                    class="form-input w-full h-full ltr:rounded-l-none rtl:rounded-r-none border-2 flex-1"
                                                    inputmode="numeric"
                                                    pattern="[0-9]*"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <!-- Botones -->
                                    <div class="flex justify-center items-center mt-8 space-x-4">
                                        <button @click="capturarPago = false" class="btn bg-[#46ac63] text-white">Guardar Pago</button>
                                        <button @click="capturarPago = false" class="btn btn-outline-danger">Cancelar</button>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
        <!-- Modal Capturar Envio -->
        <TransitionRoot appear :show="capturarEnvio" as="template">
            <Dialog as="div" @close="capturarEnvio = false" class="relative z-50">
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
                <div class="fixed inset-0 flex items-center justify-center px-4 py-8">
                    <div class="flex min-h-full items-start justify-center px-4 py-8">
                        <TransitionChild
                            as="template"
                            enter="duration-300 ease-out"
                            enter-from="opacity-0"
                            enter-to="opacity-100"
                            leave="duration-200 ease-in"
                            leave-from="opacity-100"
                            leave-to="opacity-0"
                        >
                            <DialogPanel class="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-sm text-black dark:text-white-dark">
                                <button
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="capturarEnvio = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-5 text-center">
                                    <p class="text-lg font-semibold mb-4">Informacón Envío</p>
                                    <!-- Inputs en una misma fila -->
                                    <div class="flex items-center space-x-4">
                                        <!-- Contenedor para Fecha -->
                                        <div class="w-1/2">
                                            <label for="paquetería" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Paquetería</label>
                                            <select
                                                placeholder="Paquetería"
                                                class="appearance-none form-select mt-2 text-white-dark border border-white-dark/20 rounded-md bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-[#1b2e4b] focus:outline-none py-2 px-2 w-full"
                                            >
                                                <option disabled selected></option>
                                                <option>Helken</option>
                                                <option>Otro</option>
                                            </select>
                                        </div>
                                        <!-- Contenedor para N° Guía -->
                                        <div class="w-1/2">
                                            <label for="numberguia" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">N° Guía</label>
                                            <input
                                                id="numberguia"
                                                type="text"
                                                class="form-input w-full h-full ltr:rounded-l-none rtl:rounded-r-none border-2 flex-1"
                                                inputmode="numeric"
                                                pattern="[0-9]*"
                                            />
                                        </div>
                                    </div>
                                    <div class="flex justify-center items-center mt-8">
                                        <button @click="capturarEnvio = false" class="btn bg-[#46ac63] text-white">Aceptar</button>
                                        <button @click="capturarEnvio = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">Cancelar</button>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>

        <!-- Modal Visualizar -->
        <TransitionRoot appear :show="modalVisualizar" as="template">
            <Dialog as="div" @close="modalVisualizar = false" class="relative z-50">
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
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalVisualizar = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-5 text-center">
                                    <p>¿Desea ver la orden?</p>
                                    <div class="flex justify-center items-center mt-8">
                                        <button @click="modalVisualizar = false" class="btn bg-[#46ac63] text-white">Aceptar</button>
                                        <button @click="modalVisualizar = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">Cancelar</button>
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
            <Dialog as="div" @close="modalImpresion = false" class="relative z-50">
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
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalImpresion = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-5 text-center">
                                    <p>¿Desea imprimir la orden?</p>
                                    <div class="flex justify-center items-center mt-8">
                                        <button @click="modalImpresion = false" class="btn bg-[#46ac63] text-white">Aceptar</button>
                                        <button @click="modalImpresion = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">Cancelar</button>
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
            <Dialog as="div" @close="modalEditar = false" class="relative z-50">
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
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalEditar = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-5 text-center">
                                    <p>¿Desea editar la informacion de la orden #002576?</p>
                                    <div class="flex justify-center items-center mt-8">
                                        <button @click="modalEditar = false" class="btn bg-[#46ac63] text-white">Aceptar</button>
                                        <button @click="modalEditar = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">Cancelar</button>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
    </div>
    <!-- INDICADOR DE CARGA -->
    <ModalWindow ref="modalLoading" is-loading-modal="true"></ModalWindow>
</template>

<script lang="ts" setup>
    import { onMounted, ref } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { useAppStore } from '@/stores/index';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import IconSearch from '@/components/icon/icon-search.vue';
    import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import IconEye from '@/components/icon/icon-eye.vue';
    import IconPrinter from '@/components/icon/icon-printer.vue';
    import IconX from '@/components/icon/icon-x.vue';
    import iconTrash from '@/components/icon/icon-trash.vue';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import LoadingModal from '@/components/LoadingModal.vue';
    import { useModal } from '@/composables/use-modal';
    import ModalWindow from '@/components/ModalWindow.vue';

    // Variables
    const store = useAppStore();
    const modalImpresion = ref(false);
    const modalEditar = ref(false);
    const modalVisualizar = ref(false);
    const modalEliminar = ref(false);
    const capturarPago = ref(false);
    const capturarEnvio = ref(false);

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    // INDICADOR DE CARGA
    const modalLoading = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openLoadingModal = () => modalLoading.value?.open();
    const closeLoadingModal = () => modalLoading.value?.close();

    onMounted(() => {
        openLoadingModal();
        closeLoadingModal();
    });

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

    const modalCapturarPago = useModal();
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }
</style>
