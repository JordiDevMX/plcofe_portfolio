<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="color-blue_plcco hover:underline">Productos</a>
        </li>
    </ul>

    <div class="bg-white p-4 my-5 rounded-md shadow-md">
        <!-- Primera línea: botones y título -->
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-1 mb-6 text-white">
            <!-- Contenedor de los inputs y select -->
            <div class="flex items-center justify-start sm:col-span-3 gap-2 w-full">
                <!-- Búsqueda -->
                <div class="relative w-full max-w-md">
                    <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
                        <input
                            type="text"
                            placeholder="Buscar Producto"
                            v-model="filters.nombre"
                            class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco placeholder:tracking-wider focus:outline-none py-2 px-2 w-full"
                            @keyup.enter="handleSelectionFilter(filters.nombre, 'nombre')"
                        />
                        <button class="text-blue_plcco p-2 flex items-center justify-center" @click="handleSelectionFilter(filters.nombre, 'nombre')">
                            <IconSearch />
                        </button>
                    </div>
                </div>
                <!-- Select de fabricantes -->
                <div class="relative w-full max-w-md">
                    <select
                        v-model="filters.id_fabricante"
                        @change="handleSelectionFilter(filters.id_fabricante, 'id_fabricante')"
                        class="form-select text-white-dark border-2 w-full"
                    >
                        <option value=" ">Selecciona una opción</option>
                        <option v-for="manufacturer in manufacturer" :key="manufacturer.id_fabricante" :value="manufacturer.id_fabricante">
                            {{ manufacturer.nombre }}
                        </option>
                    </select>
                </div>
            </div>

            <!-- Contenedor de los botones -->
            <div class="flex justify-end sm:col-span-1">
                <div class="flex gap-3 items-center">
                    <!-- Botón de carrito -->
                    <router-link to="/ListadoCompras" class="flex items-center">
                        <button type="button" class="px-4 py-3 rounded-md bg-blue_plcco dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 relative">
                            <IconShoppingCart />
                            <span
                                v-if="productStore.getCartCount > 0"
                                class="absolute top-[-6px] right-[-4px] h-6 w-6 bg-red-500 text-white text-xs font-bold flex items-center justify-center rounded-full"
                            >
                                {{ productStore.getCartCount }}
                            </span>
                        </button>
                    </router-link>
                    <!-- Botón de nuevo producto -->
                    <router-link to="/NuevoProducto" class="flex items-center">
                        <button type="button" class="px-4 py-3 rounded-md bg-skyblue_plcco dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600">
                            <IconPlus class="text-white" />
                        </button>
                    </router-link>
                </div>
            </div>
        </div>

        <!-- Tabla -->
        <div class="pb-0 mt-8 overflow-x-auto">
            <div class="datatable">
                <vue3-datatable
                    :rows="productStore.getAllProducts"
                    :columns="cols"
                    :totalRows="productStore.getAllProducts?.length"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    paginationClass="bg-blue_plcco"
                >
                    <!-- Imagen -->
                    <template #imagen="data">
                        <img :src="data.value.image" alt="Imagen del Producto" class="w-16 h-16 object-cover rounded" />
                    </template>

                    <!-- Acciones -->
                    <template #acciones="data">
                        <div class="grid grid-cols-3 gap-4">
                            <router-link
                                :to="{ name: 'EditarProducto', params: { id: data.value.id_producto } }"
                                class="flex items-center w-fit p-2 rounded-full border-amarillo text-yellow_plcco hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-dark/60"
                            >
                                <IconEdit />
                            </router-link>
                            <button
                                type="button"
                                @click="modal1 = true"
                                class="w-fit p-2 rounded-full border-verde text-green_plcco hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-dark/60"
                            >
                                <IconBookmark />
                            </button>
                            <div
                                class="w-fit p-2 rounded-full border-skyblue_plcco text-[#61A3BA] hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-dark/60"
                                @click="addToCart(data)"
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
    import { ref, onMounted, reactive, computed } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { useAppStore } from '@/stores/index';
    import { useProductsStore } from '@/stores/productStore';
    import { useConceptStore } from '@/stores/conceptStore';
    import { Fabricante } from '@/types/concept';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import IconShoppingCart from '@/components/icon/icon-shopping-cart.vue';
    import IconPlus from '@/components/icon/icon-plus.vue';
    import IconEdit from '@/components/icon/icon-edit.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import IconBookmark from '@/components/icon/icon-bookmark.vue';
    import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue';
    import { useRouter } from 'vue-router';

    import '@bhplugin/vue3-datatable/dist/style.css';

    //Métodos
    const productStore = useProductsStore();
    const conceptStore = useConceptStore();
    const selectedManufacturer = ref<Fabricante | null>(null);
    const router = useRouter();

    // Computed para obtener categorías desde el store
    const manufacturer = computed(() => conceptStore.getAllManufacturers);

    // Variables
    const store = useAppStore();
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
        await productStore.readProducts(filters);
    };

    // OnMounted
    onMounted(async () => {
        await productStore.readProducts(filters); // get data
        await conceptStore.readAllConcepts(); // get manufacter
    });

    const addToCart = (data) => {
        productStore.addToCart(data); // Agregar el producto al carrito
    };

    // Columnas y filas de la tabla
    const cols = ref([
        { field: 'imagenes.imagen_url', title: 'Imagen' },
        { field: 'numero_parte', title: 'N° Parte' },
        { field: 'nombre', title: 'Nombre' },
        { field: 'inventario', title: 'Cant.' },
        { field: 'fabricante.nombre', title: 'Fabricante' },
        { field: 'condicion.nombre', title: 'Cond.' },
        { field: 'precio', title: 'Precio' },
        { field: 'ubicacion', title: 'Ubic.' },
        { field: 'acciones', title: 'Acciones' },
    ]);

    // ----> EDITAR PRODUCTO <----

    const oProduct = reactive({
        nombre: '',
        numero_parte: '',
        id_categoria: null,
        id_subcategoria: null,
        id_fabricante: null,
        id_condicion: null,
        id_serie: null,
        sku: '',
        descripcion: '',
        revision: 0,
        ubicacion: '',
        comentarios: '',
        inventario: 0,
        costo: 0,
        precio: 0,
        precio_venta: 0,
        seriales: '',
        ebay_listing_id: 0,
        fecha_alta: new Date().toISOString().split('T')[0],
    });

    // const handleEditProduct = (data: any) => {
    //     oProduct.nombre = data?.value?.nombre || '';
    //     oProduct.numero_parte = data?.value?.numero_parte || '';
    //     oProduct.id_categoria = data?.value?.id_categoria || null;
    //     oProduct.id_subcategoria = data?.value?.id_subcategoria || null;
    //     oProduct.id_fabricante = data?.value?.id_fabricante || null;
    //     oProduct.id_condicion = data?.value?.id_condicion || null;
    //     oProduct.id_serie = data?.value?.id_serie || null;
    //     oProduct.sku = data?.value?.sku || '';
    //     oProduct.descripcion = data?.value?.descripcion || '';
    //     oProduct.revision = data?.value?.revision || null;
    //     oProduct.ubicacion = data?.value?.ubicacion || '';
    //     oProduct.comentarios = data?.value?.comentarios || '';
    //     oProduct.inventario = data?.value?.inventario || null;
    //     oProduct.costo = data?.value?.costo || null;
    //     oProduct.precio = data?.value?.precio || null;
    //     oProduct.precio_venta = data?.value?.precio_venta || null;
    //     oProduct.seriales = data?.value?.seriales || '';
    //     oProduct.ebay_listing_id = data?.value?.ebay_listing_id || null;
    //     oProduct.fecha_alta = data?.value?.fecha_alta || '';
    // };
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }
</style>
