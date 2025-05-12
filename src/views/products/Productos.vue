<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="text-primary hover:underline">Productos</a>
        </li>
    </ul>

    <div class="dark:bg-black p-4 my-5 rounded-md shadow-md transition-colors duration-200">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-1 mb-6 text-white dark:text-white">
            <!-- Contenedor de los inputs, select y botones -->
            <div class="flex flex-col md:flex-row items-start sm:items-center justify-start md:col-span-3 gap-4 w-full mb-6 md:mb-0">
                <!-- Búsqueda -->
                <div class="relative w-full">
                    <div class="relative border border-white-dark/20 rounded-md flex items-center w-full shadow-sm">
                        <input
                            type="text"
                            v-model="filters.nombre"
                            placeholder="Buscar Producto"
                            class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                            @keyup.enter="handleSelectionFilter(filters.nombre, 'nombre')"
                        />

                        <button
                            class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                            @click="handleSelectionFilter(filters.nombre, 'nombre')"
                        >
                            <IconSearch />
                        </button>
                    </div>
                </div>
                <!-- Select de fabricantes -->
                <div class="relative w-full">
                    <select
                        v-model="filters.id_fabricante"
                        @change="handleSelectionFilter(filters.id_fabricante, 'id_fabricante')"
                        class="form-select border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                    >
                        <option value="">Selecciona un Fabricante</option>
                        <option v-for="manufacturer in manufacturer" :key="manufacturer.id_fabricante" :value="manufacturer.id_fabricante">
                            {{ manufacturer.nombre }}
                        </option>
                    </select>
                </div>
            </div>

            <!-- Contenedor de los botones -->
            <div class="flex justify-end md:col-span-1">
                <div class="flex gap-3 items-center w-full md:w-min">
                    <!-- Botón de carrito -->
                    <router-link
                        to="/ListadoCompras"
                        class="flex justify-center w-full md:w-min px-4 py-3 rounded-md text-white bg-primary hover:bg-blues_plcco relative active:bg-blue_plcco-light"
                    >
                        <IconShoppingCart />
                        <span
                            v-if="cartStore.getCartCount > 0"
                            class="absolute top-[-6px] right-[-4px] h-6 w-6 bg-red-500 text-white text-xs font-bold flex items-center justify-center rounded-full"
                        >
                            {{ cartStore.getCartCount }}
                        </span>
                        <p class="md:hidden ml-2">Ir al carrito</p>
                    </router-link>
                    <!-- Botón de nuevo producto -->
                    <router-link to="/NuevoProducto" class="hidden lg:flex items-center">
                        <button class="px-4 py-3 rounded-md bg-primary hover:bg-blues_plcco relative active:bg-blue_plcco-light">
                            <IconPlus class="text-white" />
                        </button>
                    </router-link>
                </div>
            </div>
        </div>

        <!-- TABLA VERSION ESCRITORIO -->
        <div class="overflow-x-auto hidden md:block transition-colors duration-200">
            <table class="w-full text-left bg-white dark:bg-black shadow-md rounded-md">
                <thead class="bg-white-light dark:bg-dark text-dark dark:text-white-dark text-sm font-semibold rounded-t-lg sticky top-0 z-10">
                    <!-- Encabezado de la tabla -->
                    <tr>
                        <th class="p-2 hidden xl:table-cell">Imagen</th>
                        <th class="p-2 hidden xl:table-cell">N° Parte</th>
                        <th class="p-2">Nombre</th>
                        <th class="p-2 cursor-pointer select-none" @click="toggleInventorySort">
                            Inventario
                            <span v-if="sortDirection === 'asc'">▲</span>
                            <span v-else-if="sortDirection === 'desc'">▼</span>
                            <span v-else class="opacity-30">▲▼</span>
                        </th>
                        <th class="p-2">Fabricante</th>
                        <th class="p-2">Condición</th>
                        <th class="p-2 text-center">Precio</th>
                        <th class="p-2 hidden xl:table-cell">Ubicación</th>
                        <th class="p-2 text-center">Acciones</th>
                    </tr>
                </thead>

                <!-- CUERPO DE LA TABLA -->
                <tbody class="text-sm text-black dark:text-white-dark">
                    <tr v-if="paginatedProducts.length === 0">
                        <td colspan="9" class="text-center">No se encontraron productos disponibles</td>
                    </tr>
                    <tr v-for="oProduct in paginatedProducts" :key="oProduct.id_producto" class="hover:bg-white-light/40 dark:hover:bg-dark/40 transition">
                        <!-- IMAGEN -->
                        <td class="p-3 hidden xl:table-cell">
                            <img :src="oProduct.imagen_url" alt="Imagen del Producto" class="w-16 h-16 object-cover rounded-md shadow-sm" />
                        </td>
                        <!-- N° DE PARTE -->
                        <td class="p-3 hidden xl:table-cell">{{ oProduct.numero_parte }}</td>
                        <!-- NOMBRE -->
                        <td class="p-3">{{ oProduct.nombre }}</td>
                        <!-- INVENTARIO -->
                        <td class="p-3">
                            <template v-if="editingProductId === oProduct.id_producto">
                                <input
                                    type="number"
                                    v-model.number="oProduct.inventario"
                                    :key="oProduct.id_producto"
                                    class="form-input w-20 border-4 border-primary dark:border-primary rounded-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4"
                                    @blur="cancelEditInventario()"
                                    @keyup.esc="cancelEditInventario()"
                                    @keyup.enter="saveEditInventario(oProduct)"
                                    min="0"
                                    autofocus
                                />
                            </template>
                            <template v-else>
                                <span @click="startEditInventario(oProduct)" class="cursor-pointer hover:underline">
                                    {{ oProduct.inventario }}
                                </span>
                            </template>
                        </td>
                        <!-- FABRICANTE -->
                        <td class="p-3">{{ oProduct.fabricante.nombre }}</td>
                        <!-- CONDICION -->
                        <td class="p-3">{{ oProduct.condicion.nombre }}</td>
                        <!-- PRECIO -->
                        <td class="text-right p-3 font-medium text-primary">{{ formatMoney(oProduct.precio) }}</td>
                        <!-- UBICACION -->
                        <td class="p-3 hidden xl:table-cell">{{ oProduct.ubicacion }}</td>
                        <!-- ACCIONES -->
                        <td class="p-2 text-center">
                            <div class="flex justify-center gap-2">
                                <!-- EDITAR -->
                                <router-link
                                    :to="{ name: 'EditarProducto', params: { id: oProduct.id_producto } }"
                                    class="flex items-center justify-center w-8 h-8 rounded-full dark:bg-dark/40 hover:bg-gray-100 dark:hover:bg-slate-600"
                                    title="Editar"
                                >
                                    <IconEdit class="text-yellow_plcco" />
                                </router-link>
                                <!-- ETIQUETA -->
                                <button
                                    @click="openEtiquetarModal(oProduct)"
                                    :disabled="oProduct.inventario === 0"
                                    class="flex items-center justify-center w-8 h-8 rounded-full dark:bg-dark/40 hover:bg-gray-100 dark:hover:bg-slate-600"
                                    title="Etiquetar"
                                >
                                    <IconTag class="text-green_plcco" />
                                </button>
                                <!-- CARRITO -->
                                <button
                                    class="flex items-center justify-center w-8 h-8 rounded-full dark:bg-dark/40 hover:bg-gray-100 dark:hover:bg-slate-600"
                                    @click="handleAddToCart(oProduct)"
                                    title="Añadir al carrito"
                                >
                                    <IconShoppingCart class="text-skyblue_plcco hover:bg-gray-100 dark:hover:bg-slate-600" />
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
                v-if="paginatedProducts.length === 0"
                class="bg-white dark:bg-black shadow-md rounded-lg mb-4 p-4 border border-gray-100 dark:border-slate-700"
            >
                <p class="text-center text-gray-500 dark:text-gray-400">No se encontraron productos disponibles</p>
            </div>
            <div
                v-for="oProduct in paginatedProducts"
                :key="oProduct.id_producto"
                class="bg-white dark:bg-black shadow-md rounded-lg mb-6 overflow-hidden border border-gray-100 dark:border-slate-700"
            >
                <!-- CABECERA DE LA CARD CON IMAGEN -->
                <div class="flex justify-between items-center p-4 bg-gray-50 dark:bg-slate-700 border-b border-gray-100 dark:border-slate-600">
                    <img :src="oProduct.imagen_url" alt="Imagen del Producto" class="w-16 h-16 object-cover rounded-md shadow-sm" />
                    <div class="ml-4 flex-grow">
                        <h3 class="font-semibold text-lg text-gray-800 dark:text-white">{{ oProduct.nombre }}</h3>
                        <p class="text-primary">{{ oProduct.fabricante.nombre }}</p>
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
                        <div class="bg-gray-50 dark:bg-slate-700 p-3 rounded-md flex items-center font-medium text-primary dark:text-white">
                            <span>{{ formatMoney(oProduct.precio) }}</span>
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
        <div class="mt-6 flex justify-center text-black">
            <div class="flex space-x-1 items-center">
                <!-- First Page Button -->
                <button
                    @click="goToPage(1)"
                    :disabled="currentPage === 1"
                    :class="{ 'opacity-50 cursor-not-allowed': currentPage === 1 }"
                    class="px-3 py-1 rounded-md md:rounded-full bg-gray-200 hover:bg-gray-300 active:bg-blues_plcco-light"
                    aria-label="Primera página"
                >
                    &lt;&lt;
                </button>

                <!-- Previous Page Button -->
                <button
                    @click="prevPage"
                    :disabled="currentPage === 1"
                    :class="{ 'opacity-50 cursor-not-allowed': currentPage === 1 }"
                    class="px-3 py-1 rounded-md md:rounded-full bg-gray-200 hover:bg-gray-300 active:bg-blues_plcco-light"
                    aria-label="Página anterior"
                >
                    &lt;
                </button>

                <!-- Numbered Page Buttons with Ellipsis Logic -->
                <template v-for="(page, index) in displayedPages" :key="'page-' + page + '-' + index">
                    <span v-if="page === '...'" class="px-3 py-1 text-gray-500">...</span>
                    <button
                        v-else
                        @click="goToPage(Number(page))"
                        :class="{
                            'bg-primary text-white': currentPage === Number(page),
                            'bg-gray-200  hover:bg-gray-300 ': currentPage !== Number(page),
                        }"
                        class="px-3 py-1 rounded-md md:rounded-full active:bg-blues_plcco-light min-w-[36px] text-center"
                    >
                        {{ page }}
                    </button>
                </template>

                <!-- Next Page Button -->
                <button
                    @click="nextPage"
                    :disabled="currentPage === totalPages || totalPages === 0"
                    :class="{ 'opacity-50 cursor-not-allowed': currentPage === totalPages || totalPages === 0 }"
                    class="px-3 py-1 rounded-md md:rounded-full bg-gray-200 hover:bg-gray-300 active:bg-blues_plcco-light"
                    aria-label="Página siguiente"
                >
                    &gt;
                </button>

                <!-- Last Page Button -->
                <button
                    @click="goToPage(totalPages)"
                    :disabled="currentPage === totalPages || totalPages === 0"
                    :class="{ 'opacity-50 cursor-not-allowed': currentPage === totalPages || totalPages === 0 }"
                    class="px-3 py-1 rounded-md md:rounded-full bg-gray-200 hover:bg-gray-300 active:bg-blues_plcco-light"
                    aria-label="Última página"
                >
                    &gt;&gt;
                </button>
            </div>
        </div>
    </div>
    <!-- INDICADOR DE CARGA -->
    <ModalWindow ref="modalLoading" is-loading-modal="true" />
    <!-- MODAL DE ETIQUETAR PRODUCTO -->
    <ModalWindow ref="modalEtiquetar">
        <div class="flex flex-col gap-4">
            <p class="text-center">¿Cuántas etiquetas desea imprimir?</p>
            <div class="flex justify-center items-center gap-4">
                <input type="number" v-model="etiquetasImprimir" class="border border-gray-300 rounded-md px-4 py-2 w-24" min="1" max="100" />
                <span class="text-gray-500">Etiquetas</span>
            </div>
            <div class="flex justify-center gap-4">
                <button @click="handleTagProduct(productoEtiquetar, etiquetasImprimir)" class="bg-primary text-white px-4 py-2 rounded-md">Etiquetar</button>
                <button @click="closeEtiquetarModal" class="bg-gray-200 text-gray-700 px-4 py-2 rounded-md">Cancelar</button>
            </div>
        </div>
    </ModalWindow>
</template>

<script lang="ts" setup>
    // Vue
    import { ref, onMounted, reactive, computed } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import ModalWindow from '@/components/ModalWindow.vue';
    import { customSwal, formatMoney } from '@/mixins/generalfunctions';
    import router from '@/router';
    import { Product } from '@/types/products';

    // STORES
    import { useProductsStore } from '@/stores/productStore';
    import { useConceptStore } from '@/stores/conceptStore';
    import { useCartStore } from '@/stores/cartStore';

    // ICONS
    import IconShoppingCart from '@/components/icon/icon-shopping-cart.vue';
    import IconPlus from '@/components/icon/icon-plus.vue';
    import IconEdit from '@/components/icon/icon-edit.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import IconTag from '@/components/icon/icon-tag.vue';
    import IconBookmark from '@/components/icon/icon-bookmark.vue';

    // Otros
    import { useMeta } from '@/composables/use-meta';
    import { formatMoney, customSwal } from '@/mixins/generalfunctions';
    import ModalWindow from '@/components/ModalWindow.vue';
    import { Product } from '@/types/products';


    // Métodos
    const productStore = useProductsStore();
    const conceptStore = useConceptStore();
    const cartStore = useCartStore();

    // Computed para obtener categorías desde el store
    const manufacturer = computed(() => conceptStore.getManufacturers);

    // Variables
    const etiquetasImprimir = ref<number>(0);
    const productoEtiquetar = ref<Product>({} as Product);

    const filters = reactive({
        nombre: '',
        id_fabricante: '',
        page: 1,
    });

    // Meta
    useMeta({ title: 'Productos' });

    // ---- MODALES ----
    // INDICADORES DE CARGA DE PRODUCTOS
    const modalLoading = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openLoadingModal = () => modalLoading.value?.open();
    const closeLoadingModal = () => modalLoading.value?.close();

    // MODAL DE ETIQUETAR PRODUCTO
    const modalEtiquetar = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openEtiquetarModal = (producto: Product) => {
        modalEtiquetar.value?.open();
        productoEtiquetar.value = producto;
    };
    const closeEtiquetarModal = () => {
        modalEtiquetar.value?.close();
        etiquetasImprimir.value = 0;
    };

    const handleTagProduct = (producto: Product, numEtiquetas: number) => {
        let title: string = 'Error';
        let msg: string = '';
        let icon: any = 'error';
        let errorOccurred: boolean = false;

        switch (true) {
            case numEtiquetas > producto.inventario:
                msg = 'No se puede imprimir más etiquetas que el inventario disponible del producto';
                errorOccurred = true;
                break;
            case numEtiquetas <= 0:
                msg = 'El número de etiquetas debe ser mayor a 0';
                errorOccurred = true;
                break;
            default:
                closeEtiquetarModal();
                openLoadingModal();
                productStore.printLabels(producto.id_producto, numEtiquetas);
                closeLoadingModal();
                break;
        }

        if (errorOccurred) {
            closeEtiquetarModal();
            customSwal({
                title: title,
                message: msg,
                icon: icon,
                thenFunction: (result) => {
                    if (result.isConfirmed || result.isDismissed) {
                        return openEtiquetarModal(producto);
                    }
                },
            });
            return;
        }
    };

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
        currentPage.value = 1;
        // Retrieve the data from the server using the filters
        openLoadingModal();
        await productStore.readProducts(filters);
        closeLoadingModal();
    };

    // OnMounted
    onMounted(async () => {
        openLoadingModal();
        try {
            const fetch = await productStore.readProducts(filters);
            await conceptStore.readAllConcepts(); // get manufacturer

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
            closeLoadingModal();
        }
    });

    const handleAddToCart = (product: Product) => cartStore.addToCart(product);

    // PAGINACION REACTIVA
    const currentPage = ref(productStore.getCurrentPage || 1);
    const itemsPerPage = ref(productStore.getPerPage || 10);
    const AllProducts = computed(() => productStore.getAll || []);
    const totalProducts = computed(() => productStore.getTotal || 0);

    // CALCULANDO PAGINACION
    const totalPages = computed(() => {
        return totalProducts.value && itemsPerPage.value > 0 ? Math.ceil(totalProducts.value / itemsPerPage.value) : 0;
    });

    const paginatedProducts = computed(() => {
        // VALIDANDO QUE totalProducts SEA DIFERENTE A UNA ARRAY VACIO PARA EVITAR ERRORES
        if (!AllProducts.value) return [];
        return AllProducts.value ? [...AllProducts.value] : [];
    });

    // MANEJANDO PAGINACION
    const prevPage = async () => {
        if (currentPage.value > 1) {
            try {
                openLoadingModal();
                currentPage.value--;
                productStore.filters.page = currentPage.value;
                await productStore.readProducts(productStore.filters);
            } catch (error: any) {
                customSwal({
                    title: error?.error || 'No se pudo cargar la página anterior. Intente de nuevo más tarde',
                    icon: 'error',
                });
            } finally {
                closeLoadingModal();
            }
        }
    };

    const nextPage = async () => {
        if (currentPage.value < totalPages.value) {
            try {
                openLoadingModal();
                currentPage.value++;
                productStore.filters.page = currentPage.value;
                await productStore.readProducts(productStore.filters);
            } catch (error: any) {
                customSwal({
                    title: error?.error || 'No se pudo cargar la siguiente página. Intente de nuevo más tarde',
                    icon: 'error',
                });
            } finally {
                closeLoadingModal();
            }
        }
    };

    const goToPage = async (page: number) => {
        if (page >= 1 && page <= totalPages.value) {
            try {
                openLoadingModal();
                currentPage.value = page;
                productStore.filters.page = currentPage.value;
                await productStore.readProducts(productStore.filters);
            } catch (error: any) {
                customSwal({
                    title: error?.error || 'No se pudo cargar la página seleccionada. Intente de nuevo más tarde',
                    icon: 'error',
                });
            } finally {
                closeLoadingModal();
            }
        }
    };

    const displayedPages = computed(() => {
        const current = currentPage.value;
        const last = totalPages.value;
        const delta = 1; // How many pages to show around the current page
        const left = current - delta;
        const right = current + delta + 1;
        const range: number[] = []; // Explicitly typed as number[]
        const rangeWithDots: (number | string)[] = [];
        let l: number | undefined;

        if (last <= 1) {
            // If only 0 or 1 page, no need for complex logic
            if (last === 1) range.push(1);
            return range;
        }

        for (let i = 1; i <= last; i++) {
            if (i === 1 || i === last || (i >= left && i < right)) {
                range.push(i);
            }
        }

        for (const i of range) {
            if (l !== undefined) {
                if (i - l === 2) {
                    rangeWithDots.push(l + 1);
                } else if (i - l !== 1) {
                    rangeWithDots.push('...');
                }
            }
            rangeWithDots.push(i);
            l = i;
        }
        return rangeWithDots;
    });

    // EDITAR INVENTARIO
    const editingProductId = ref<number | null>(null);
    const originalInventarioValueOnEdit = ref<number | null>(null);
    const inputRefs = ref<Record<number, HTMLInputElement | null>>({});

    const startEditInventario = (oProduct: Product) => {
        originalInventarioValueOnEdit.value = oProduct.inventario;
        editingProductId.value = oProduct.id_producto;

        const input = inputRefs.value[oProduct.id_producto];
        if (input) input.focus();
    };

    const cancelEditInventario = () => {
        editingProductId.value = null;
        originalInventarioValueOnEdit.value = null;
    };

    const saveEditInventario = async (oProduct: Product) => {
        try {
            openLoadingModal();
            await productStore.editProductInventory(oProduct.id_producto, oProduct.inventario);
            editingProductId.value = null;
            originalInventarioValueOnEdit.value = null;
        } catch (error: any) {
            customSwal({
                title: error?.error || 'No se pudo actualizar el inventario. Intente de nuevo más tarde.',
                icon: 'error',
            });
        } finally {
            closeLoadingModal();
        }
    };

    // ORDENAR POR INVENTARIO
    const sortDirection = ref<'asc' | 'desc' | null>(null);

    const toggleInventorySort = async () => {
        if (sortDirection.value === 'asc') sortDirection.value = 'desc';
        else if (sortDirection.value === 'desc') sortDirection.value = null;
        else sortDirection.value = 'asc';

        try {
            openLoadingModal();

            const params = {
                page: currentPage.value,
                perPage: itemsPerPage.value,
                ordenar_por: 'inventario',
                direccion: sortDirection.value,
            };
            await productStore.readProducts(params);
        } catch (error: any) {
            customSwal({
                title: error?.error || 'No se pudo ordenar los productos. Intente de nuevo más tarde.',
                icon: 'error',
            });
        } finally {
            closeLoadingModal();
        }
    };
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }
</style>
