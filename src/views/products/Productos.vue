<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="color-blue_plcco hover:underline">Productos</a>
        </li>
    </ul>

    <div class="bg-white dark:bg-slate-700 p-4 my-5 rounded-md shadow-md transition-colors duration-200">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-1 mb-6 text-white dark:text-white">
            <!-- Contenedor de los inputs, select y botones -->
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-start sm:col-span-3 gap-4 w-full mb-6">
                <!-- Búsqueda -->
                <div class="relative w-full">
                    <label class="text-gray-700 flex items-center justify-start dark:text-white rounded-r-md">Buscar Productos</label>
                    <div class="relative border border-white-dark/20 rounded-md flex items-center w-full shadow-sm">
                        <input
                            type="text"
                            v-model="filters.nombre"
                            class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                            @keyup.enter="handleSelectionFilter(filters.nombre, 'nombre')"
                        />

                        <button
                            class="text-blue_plcco p-3 flex items-center justify-center bg-gray-50 dark:bg-slate-700 rounded-r-md"
                            @click="handleSelectionFilter(filters.nombre, 'nombre')"
                        >
                            <IconSearch />
                        </button>
                    </div>
                </div>
                <!-- Select de fabricantes -->
                <div class="relative w-full">
                    <label class="text-gray-700 flex items-center justify-start dark:text-white rounded-r-md">Buscar por Fabricante</label>
                    <select
                        v-model="filters.id_fabricante"
                        @change="handleSelectionFilter(filters.id_fabricante, 'id_fabricante')"
                        class="form-select text-gray-700 dark:text-white border border-white-dark/20 rounded-md py-3 px-4 w-full bg-white dark:bg-slate-800 shadow-sm"
                    >
                        <option>Selecciona una opción</option>
                        <option v-for="manufacturer in manufacturer" :key="manufacturer.id_fabricante" :value="manufacturer.id_fabricante">
                            {{ manufacturer.nombre }}
                        </option>
                    </select>
                </div>
            </div>

            <!-- Contenedor de los botones -->
            <div class="flex justify-end sm:col-span-1">
                <div class="flex gap-3 items-center w-full sm:w-min">
                    <!-- Botón de carrito -->
                    <router-link
                        to="/ListadoCompras"
                        class="flex justify-center w-full sm:w-min px-4 py-3 rounded-md text-white bg-primary hover:bg-blues_plcco relative active:bg-blue_plcco-light"
                    >
                        <IconShoppingCart />
                        <span
                            v-if="productStore.getCartCount > 0"
                            class="absolute top-[-6px] right-[-4px] h-6 w-6 bg-red-500 text-white text-xs font-bold flex items-center justify-center rounded-full"
                        >
                            {{ productStore.getCartCount }}
                        </span>
                        <p class="md:hidden ml-2">Ir al carrito</p>
                    </router-link>
                    <!-- Botón de nuevo producto -->
                    <router-link to="/NuevoProducto" class="hidden lg:flex items-center">
                        <button type="button" class="px-4 py-3 rounded-md bg-primary hover:bg-blues_plcco relative active:bg-blue_plcco-light">
                            <IconPlus class="text-white" />
                        </button>
                    </router-link>
                </div>
            </div>
        </div>

        <!-- TABLA VERSION ESCRITORIO -->
        <div class="bg-white dark:bg-slate-700 overflow-x-auto hidden md:block transition-colors duration-200">
            <table class="w-full text-left bg-white dark:bg-slate-800 shadow-md rounded-md">
                <thead class="bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-t-lg sticky top-0 z-10">
                    <!-- Encabezado de la tabla -->
                    <tr>
                        <th class="p-2 hidden xl:table-cell">Imagen</th>
                        <th class="p-2 hidden xl:table-cell">N° Parte</th>
                        <th class="p-2">Nombre</th>
                        <th class="p-2">Inventario</th>
                        <th class="p-2">Fabricante</th>
                        <th class="p-2">Condición</th>
                        <th class="p-2">Precio</th>
                        <th class="p-2 hidden xl:table-cell">Ubicación</th>
                        <th class="p-2 text-center">Acciones</th>
                    </tr>
                </thead>

                <!-- CUERPO DE LA TABLA -->
                <tbody class="text-sm text-gray-600 dark:text-gray-300">
                    <tr
                        v-for="oProduct in paginatedProducts"
                        :key="oProduct.id_producto"
                        class="hover:bg-gray-50 dark:hover:bg-slate-700 transition border-b border-gray-100 dark:border-slate-700"
                    >
                        <!-- IMAGEN -->
                        <td class="p-3 hidden xl:table-cell">
                            <img :src="oProduct.imagen_url" alt="Imagen del Producto" class="w-16 h-16 object-cover rounded-md shadow-sm" />
                        </td>
                        <!-- N° DE PARTE -->
                        <td class="p-3 hidden xl:table-cell">{{ oProduct.numero_parte }}</td>
                        <!-- NOMBRE -->
                        <td class="p-3">{{ oProduct.nombre }}</td>
                        <!-- INVENTARIO -->
                        <td class="p-3">{{ oProduct.inventario }}</td>
                        <!-- FABRICANTE -->
                        <td class="p-3">{{ oProduct.fabricante.nombre }}</td>
                        <!-- CONDICION -->
                        <td class="p-3">{{ oProduct.condicion.nombre }}</td>
                        <!-- PRECIO -->
                        <td class="p-3 font-medium text-blue_plcco dark:text-blue-400">{{ oProduct.precio_venta }}</td>
                        <!-- UBICACION -->
                        <td class="p-3 hidden xl:table-cell">{{ oProduct.ubicacion }}</td>
                        <!-- ACCIONES -->
                        <td class="p-2 text-center">
                            <div class="flex justify-center gap-2">
                                <!-- EDITAR -->
                                <router-link
                                    :to="{ name: 'EditarProducto', params: { id: oProduct.id_producto } }"
                                    class="flex items-center justify-center w-8 h-8 rounded-full text-yellow_plcco hover:bg-gray-100 dark:hover:bg-slate-600"
                                    title="Editar"
                                >
                                    <IconEdit />
                                </router-link>
                                <!-- BOOKMARK -->
                                <button
                                    type="button"
                                    @click="modal1 = true"
                                    class="flex items-center justify-center w-8 h-8 rounded-full text-green_plcco hover:bg-gray-100 dark:hover:bg-slate-600"
                                    title="Guardar"
                                >
                                    <IconBookmark />
                                </button>
                                <!-- CARRITO -->
                                <button
                                    type="button"
                                    class="flex items-center justify-center w-8 h-8 rounded-full text-skyblue_plcco hover:bg-gray-100 dark:hover:bg-slate-600"
                                    @click="handleAddToCart(oProduct)"
                                    title="Añadir al carrito"
                                >
                                    <IconShoppingCart />
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- TABLA VERSION CELULAR -->
        <div class="md:hidden">
            <div
                v-for="oProduct in paginatedProducts"
                :key="oProduct.id_producto"
                class="bg-white dark:bg-slate-800 shadow-md rounded-lg mb-6 overflow-hidden border border-gray-100 dark:border-slate-700"
            >
                <!-- CABECERA DE LA CARD CON IMAGEN -->
                <div class="flex justify-between items-center p-4 bg-gray-50 dark:bg-slate-700 border-b border-gray-100 dark:border-slate-600">
                    <img :src="oProduct.imagen_url" alt="Imagen del Producto" class="w-16 h-16 object-cover rounded-md shadow-sm" />
                    <div class="ml-4 flex-grow">
                        <h3 class="font-semibold text-lg text-gray-800 dark:text-white">{{ oProduct.numero_parte }}</h3>
                        <p class="text-blue_plcco">{{ oProduct.fabricante.nombre }}</p>
                    </div>
                </div>

                <!-- DATOS DEL PRODUCTO -->
                <div class="p-4 space-y-3">
                    <!-- N° PARTE -->
                    <div class="grid grid-cols-2 gap-2">
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span class="font-medium text-sm text-gray-700 dark:text-gray-300">N° Parte</span>
                        </div>
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span>{{ oProduct.numero_parte }}</span>
                        </div>
                    </div>

                    <!-- INVENTARIO -->
                    <div class="grid grid-cols-2 gap-2">
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span class="font-medium text-sm text-gray-700 dark:text-gray-300">Inventario</span>
                        </div>
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span>{{ oProduct.inventario }}</span>
                        </div>
                    </div>

                    <!-- FABRICANTE -->
                    <div class="grid grid-cols-2 gap-2">
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span class="font-medium text-sm text-gray-700 dark:text-gray-300">Fabricante</span>
                        </div>
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span>{{ oProduct.fabricante.nombre }}</span>
                        </div>
                    </div>

                    <!-- CONDICION -->
                    <div class="grid grid-cols-2 gap-2">
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span class="font-medium text-sm text-gray-700 dark:text-gray-300">Condición</span>
                        </div>
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span>{{ oProduct.condicion.nombre }}</span>
                        </div>
                    </div>

                    <!-- PRECIO -->
                    <div class="grid grid-cols-2 gap-2">
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span class="font-medium text-sm text-gray-700 dark:text-gray-300">Precio</span>
                        </div>
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center font-medium text-blue_plcco">
                            <span>{{ oProduct.precio_venta }}</span>
                        </div>
                    </div>

                    <!-- UBICACION -->
                    <div class="grid grid-cols-2 gap-2">
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span class="font-medium text-sm text-gray-700 dark:text-gray-300">Ubicación</span>
                        </div>
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center">
                            <span>{{ oProduct.ubicacion }}</span>
                        </div>
                    </div>
                </div>

                <!-- ACCIONES -->
                <div class="p-4 bg-gray-50 dark:bg-slate-700 border-t border-gray-100 dark:border-slate-600">
                    <button
                        type="button"
                        class="w-full bg-primary text-white rounded-md px-4 py-3 hover:bg-blues_plcco active:bg-blue_plcco flex items-center justify-center transition duration-200"
                        @click="handleAddToCart(oProduct)"
                        title="Añadir al carrito"
                    >
                        Añadir Al Carrito
                        <IconShoppingCart class="ml-2" />
                    </button>
                </div>
            </div>
        </div>

        <!-- PAGINACION -->
        <div class="mt-6 flex justify-center">
            <div class="flex space-x-4">
                <button
                    @click="prevPage"
                    :disabled="currentPage === 1"
                    :class="{ 'opacity-50 cursor-not-allowed': currentPage === 1 }"
                    class="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
                >
                    Anterior
                </button>

                <template v-for="page in totalPages" :key="page">
                    <button
                        v-if="showPageButton(page)"
                        @click="goToPage(page)"
                        :class="{ 'bg-primary text-white': currentPage === page, 'bg-gray-200 hover:bg-gray-300': currentPage !== page }"
                        class="px-3 py-1 rounded"
                    >
                        {{ page }}
                    </button>
                </template>

                <button
                    @click="nextPage"
                    :disabled="currentPage === totalPages"
                    :class="{ 'opacity-50 cursor-not-allowed': currentPage === totalPages }"
                    class="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300"
                >
                    Siguiente
                </button>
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
        <!-- INDICADOR DE CARGA DE PRODUCTOS -->
        <dialog ref="modalWindowLoading" class="swal2-popup swal2-modal sweet-alerts swal2-show border-none">
            <div class="flex flex-col gap-4 items-center justify-center w-48 h-40">
                <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                <p class="text-black dark:text-white">Cargando...</p>
            </div>
        </dialog>
    </div>
</template>

<script lang="ts" setup>
    import { ref, onMounted, reactive, computed } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { useProductsStore } from '@/stores/productStore';
    import { useConceptStore } from '@/stores/conceptStore';
    import IconShoppingCart from '@/components/icon/icon-shopping-cart.vue';
    import IconPlus from '@/components/icon/icon-plus.vue';
    import IconEdit from '@/components/icon/icon-edit.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import IconBookmark from '@/components/icon/icon-bookmark.vue';
    import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue';
    import { useCartStore } from '@/stores/cartStore';

    import '@bhplugin/vue3-datatable/dist/style.css';

    // Métodos
    const productStore = useProductsStore();
    const conceptStore = useConceptStore();
    const cartStore = useCartStore();

    // Computed para obtener categorías desde el store
    const manufacturer = computed(() => conceptStore.getManufacturers);

    // Variables
    const modal1 = ref(false);

    const filters = reactive({
        nombre: '',
        id_fabricante: '',
        page: 1,
    });

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    /**
     * Handle selection change event from a filter component.
     *
     * @param {string} value The selected value.
     * @param {string} property The property name in the filters object that corresponds to the selected value.
     * @returns {Promise<void>} A promise that resolves when the data has been retrieved.
     */
    const handleSelectionFilter = async (value: string, property: string): Promise<void> => {
        // Set the selected value in the filters
        filters[property] = value;
        // Reset the page number
        filters.page = 1;
        // Retrieve the data from the server using the filters
        openLoadingModal();
        await productStore.readProducts(filters);
        closeLoadingModal();
    };

    // OnMounted
    onMounted(async () => {
        openLoadingModal();
        await productStore.readProducts(filters); // get data
        await conceptStore.readAllConcepts(); // get manufacter
        closeLoadingModal();
    });

    // INDICADORES DE CARGA DE PRODUCTOS
    const modalWindowLoading = ref<HTMLDialogElement | null>(null);

    const openLoadingModal = () => {
        modalWindowLoading.value?.showModal();
    };
    const closeLoadingModal = () => {
        modalWindowLoading.value?.close();
    };

    function handleAddToCart(product) {
        productStore.addToCart(product);
        cartStore.addToCart2(product);
    }

    // PAGINACION REACTIVA
    const currentPage = ref(productStore.getCurrentPage || 1);
    const itemsPerPage = ref(productStore.getPerPage || 10);
    const totalProducts = computed(() => productStore.getAllProducts || []);

    // CALCULANDO PAGINACION
    const totalPages = computed(() => {
        return totalProducts.value ? Math.ceil(totalProducts.value.length / itemsPerPage.value) : 0;
    });

    const paginatedProducts = computed(() => {
        // VALIDANDO QUE totalProducts SEA DIFERENTE A UNA ARRAY VACIO PARA EVITAR ERRORES
        if (!totalProducts.value) return [];

        const startIndex = (currentPage.value - 1) * itemsPerPage.value;
        const endIndex = startIndex + itemsPerPage.value;
        return totalProducts.value.slice(startIndex, endIndex);
    });

    // MANEJANDO PAGINACION
    const prevPage = () => {
        if (currentPage.value > 1) return currentPage.value--;
    };

    const nextPage = () => {
        if (currentPage.value < totalPages.value) return currentPage.value++;
    };

    const goToPage = (page: number) => (currentPage.value = page);

    const showPageButton = (page: number) => {
        // MOSTRAR SIEMPRE PRIMERA Y ULTIMA PAGINA ("1" ... 4 5 6 ... "10")
        if (page === 1 || page === totalPages.value) return true;
        // MUESTRA LAS PAGINAS CERCANAS A LA ACTUAL (SI ESTAS EN LA PAGINA 2, MUESTRA PAG 1 Y 3 POR EJEMPLO)
        const nDelta = 1;
        // MUESTRA LA PAGINA ACTUAL
        return Math.abs(page - currentPage.value) <= nDelta;
    };
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }
</style>
