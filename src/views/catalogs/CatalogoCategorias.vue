<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="text-primary hover:underline">Productos</a>
        </li>
    </ul>

    <div class="bg-white p-4 my-5 rounded-md shadow-md">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-1 mb-6 text-white">
            <!-- Búsqueda -->
            <form class="flex items-end justify-end xl:col-span-1 mt-2 w-full max-w-md">
                <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                    <input
                        type="text"
                        placeholder="Buscar Producto"
                        class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-[#1b2e4b] placeholder:tracking-wider focus:outline-none py-2 px-2 w-full"
                    />
                    <button type="submit" class="text-[#9dbabc] bg-white p-2 flex items-center justify-center">
                        <IconSearch />
                    </button>
                </div>
            </form>

            <!-- Select Fabricante -->
            <div class="relative">
                <select
                    placeholder="Fabricante"
                    class="appearance-none form-select mt-2 text-white-dark border border-white-dark/20 rounded-md bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-[#1b2e4b] focus:outline-none py-2 px-2 w-full"
                >
                    <option disabled selected>Fabricante</option>
                    <option>Helken</option>
                    <option>Otro</option>
                </select>
            </div>

            <!-- Botones agrupados -->
            <div class="flex flex-col xl:grid xl:grid-cols-4 gap-1 col-span-2 xl:col-span-4 items-end">
                <div class="flex flex-wrap gap-1 items-end justify-end xl:col-span-4">
                    <router-link to="/ListadoCompras" class="flex items-center">
                        <button type="button" class="btn flex items-center text-white bg-botonNegro rounded-md cursor-pointer p-2 h-10">
                            <IconShoppingCart class="text-white" />
                            <span class="p-2">Carrito</span>
                        </button>
                    </router-link>
                    <router-link to="/NuevoProducto" class="flex items-center">
                        <button type="button" class="btn flex items-center text-white bg-botonAzul border-none rounded-md cursor-pointer p-2 h-10">
                            <IconPlus class="text-white" />
                            <span class="p-2">Nuevo</span>
                        </button>
                    </router-link>
                </div>
            </div>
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
                >
                    <!-- Imagen -->
                    <template #imagen="data">
                        <img :src="data.value.image" alt="Imagen del Producto" class="w-16 h-16 object-cover rounded" />
                    </template>

                    <!-- Acciones -->
                    <template #acciones="data">
                        <div class="grid grid-cols-3 gap-2">
                            <router-link to="/NuevoProducto" class="flex items-center">
                                <button
                                    type="button"
                                    class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                                >
                                    <IconEdit />
                                </button>
                            </router-link>
                            <button
                                type="button"
                                @click="modal1 = true"
                                class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                            >
                                <IconBookmark />
                            </button>
                            <div
                                class="w-fit block p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                            >
                                <IconShoppingCart />
                            </div>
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
                                <div class="text-lg font-bold bg-[#fbfbfb] dark:bg-[#121c2c] ltr:pl-5 rtl:pr-5 py-3 ltr:pr-[50px] rtl:pl-[50px]">Etiquetas</div>
                                <div class="p-5">
                                    <p>¿Cuántas etiquetas desea imprimir?</p>
                                    <input
                                        type="number"
                                        placeholder="Introduce el número de etiquetas"
                                        class="form-input w-full mt-2 px-4 py-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:outline-none shadow-md dark:focus:ring-primary-300 transition-all"
                                        min="1"
                                        max="100"
                                        step="1"
                                        required
                                    />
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
    </div>
</template>

<script lang="ts" setup>
    import { onMounted, ref } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { useAppStore } from '@/stores/index';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import IconShoppingCart from '@/components/icon/icon-shopping-cart.vue';
    import IconPlus from '@/components/icon/icon-plus.vue';
    import IconEdit from '@/components/icon/icon-edit.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import IconBookmark from '@/components/icon/icon-bookmark.vue';
    import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue';

    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';

    // Variables
    const store = useAppStore();
    const modal1 = ref(false);

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    // Columnas y filas de la tabla
    const cols = ref([
        { field: 'imagen', title: 'Imagen' },
        { field: 'numparte', title: 'N° Parte' },
        { field: 'nombre', title: 'Descripción' },
        { field: 'cantidad', title: 'Cant.' },
        { field: 'fabricante', title: 'Fabricante' },
        { field: 'condicion', title: 'Cond.' },
        { field: 'precio', title: 'Precio' },
        { field: 'ubicacion', title: 'Ubic.' },
        { field: 'acciones', title: 'Acciones' },
    ]);

    const rows = ref([
        {
            image: 'https://plccompany.com.mx/wp-content/uploads/2025/01/27498_183404.jpg',
            numparte: 'IV4-500CA',
            nombre: 'New Keyence Iv4-500ca',
            cantidad: '1',
            fabricante: 'KEYENCE',
            condicion: 'NFO',
            precio: '$ 3,569.00',
            ubicacion: 'F1',
        },
        {
            image: 'https://plccompany.com.mx/wp-content/uploads/2020/06/e4d7c17f-eb95-4ccf-adb2-c5e4675a7c40-scaled.jpg',
            numparte: 'IV3-600CA',
            nombre: 'Brand New Keyence IV3-600CA Image Recognition Sensor IV3600CA',
            cantidad: '1',
            fabricante: 'KEYENCE',
            condicion: 'NFO',
            precio: '$ 2,900.00',
            ubicacion: 'G12',
        },
    ]);
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }
</style>
