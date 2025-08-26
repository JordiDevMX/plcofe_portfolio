<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <router-link to="/" class="text-primary hover:underline">Productos</router-link>
        </li>
        <li class="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
            <span>{{ route.name === 'EditarProducto' ? 'Editar Producto' : 'Nuevo Producto' }}</span>
        </li>
    </ul>

    <section class="panel my-5 p-5 border-2">
        <form @submit.prevent="handleSaveChanges(route)" class="grid gap-3">
            <div class="row-span-1">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div class="mb-5 md:col-span-1">
                        <h1 class="font-semibold text-lg dark:text-white-light uppercase">
                            {{ route.name === 'EditarProducto' ? 'Editar Producto' : 'Nuevo Producto' }}
                        </h1>
                    </div>
                </div>
            </div>

            <!-- Formulario para ingresar los detalles del producto -->
            <!-- Sección 1 -->
            <!-- Fila 1 (N° Parte, Nombre, Serie, Fabricante) -->
            <div class="row-span-1">
                <div class="border border-[#0d0f39] dark:border-white-dark p-2 text-[#0d0f39] dark:text-white-light text-center rounded-xl uppercase mb-4">
                    Datos Generales
                </div>
                <div class="grid grid-cols-4 gap-3">
                    <div class="mb-5">
                        <label>N° Parte</label>
                        <input type="text" class="form-input border-2" v-model="oProduct.numero_parte" />
                    </div>
                    <div class="mb-5">
                        <label>Nombre</label>
                        <input type="text" class="form-input border-2" v-model="oProduct.nombre" />
                    </div>
                    <div class="mb-5">
                        <label>Selecciona una Serie:</label>
                        <select v-model="oProduct.id_serie" class="form-select border-2">
                            <option v-for="series in series" :key="series.id_serie" :value="series.id_serie">
                                {{ series.nombre }}
                            </option>
                        </select>
                    </div>
                    <div class="mb-5">
                        <label>Selecciona un Fabricante:</label>
                        <select v-model="oProduct.id_fabricante" class="form-select border-2">
                            <option v-for="manufacturer in manufacturer" :value="manufacturer.id_fabricante">
                                {{ manufacturer.nombre }}
                            </option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- Fila 2 (Categoría, Subcategoría, Revisión, Condición) -->
            <div class="row-span-1">
                <div class="grid grid-cols-4 gap-3">
                    <div class="mb-5">
                        <label>Selecciona una Categoría:</label>
                        <select v-model="oProduct.id_categoria" class="form-select border-2">
                            <option v-for="category in category" :value="category.id_categoria">
                                {{ category.nombre }}
                            </option>
                        </select>
                    </div>
                    <div class="mb-5">
                        <label>Selecciona una Subcategoría:</label>
                        <select v-model="oProduct.id_subcategoria" class="form-select border-2">
                            <option v-for="subcategory in subcategory" :value="subcategory.id_categoria">
                                {{ subcategory.nombre }}
                            </option>
                        </select>
                    </div>
                    <div class="mb-5">
                        <label>Revisión</label>
                        <input type="text" class="form-input border-2" v-model="oProduct.revision" />
                    </div>
                    <div class="mb-5">
                        <label>Selecciona una Condición:</label>
                        <select v-model="oProduct.id_condicion" class="form-select border-2">
                            <option v-for="condition in condition" :value="condition.id_condicion">
                                {{ condition.nombre }}
                            </option>
                        </select>
                    </div>
                </div>
            </div>

            <!-- Fila 3 (Descripción) -->
            <div class="row-span-1">
                <div class="mb-5">
                    <label>Descripción</label>
                    <textarea
                        id="ctnTextarea"
                        rows="2"
                        class="form-textarea border-2 resize-none overflow-hidden"
                        placeholder="Descripción..."
                        v-model="oProduct.descripcion"
                    ></textarea>
                </div>
            </div>

            <!-- Sección 2 -->
            <!-- Fila 4 (Cantidad, Costo, Precio, Ubicación) -->
            <div class="row-span-1">
                <div class="border border-[#0d0f39] dark:border-white-dark p-2 text-[#0d0f39] dark:text-white-light text-center rounded-xl uppercase mb-4">
                    Cantidades y Seriales
                </div>
                <div class="grid grid-cols-4 gap-3">
                    <div class="mb-5">
                        <label>Cantidad</label>
                        <input type="number" class="form-input border-2" min="1" v-model="oProduct.inventario" />
                    </div>
                    <div class="mb-5">
                        <label>Costo</label>
                        <div class="flex">
                            <div
                                class="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                            >
                                $
                            </div>
                            <input
                                type="number"
                                class="form-input ltr:rounded-l-none rtl:rounded-r-none flex-1 border-2"
                                min="0"
                                v-model="oProduct.costo"
                                step="0.01"
                            />
                        </div>
                    </div>
                    <div class="mb-5">
                        <label>Precio</label>
                        <div class="flex">
                            <div
                                class="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                            >
                                $
                            </div>
                            <input
                                type="number"
                                class="form-input ltr:rounded-l-none rtl:rounded-r-none flex-1 border-2"
                                min="0"
                                v-model="oProduct.precio"
                                step="0.01"
                            />
                        </div>
                    </div>
                    <div class="mb-5">
                        <label>Ubicación</label>
                        <input type="text" class="form-input border-2" v-model="oProduct.ubicacion" />
                    </div>
                </div>
            </div>

            <!-- Fila 2 - Seriales y SKU -->
            <div class="grid grid-cols-2 gap-3">
                <div class="mb-5">
                    <label>Seriales</label>
                    <input type="text" class="form-input border-2" v-model="oProduct.seriales" />
                </div>
                <div class="mb-5">
                    <label>SKU</label>
                    <input type="text" class="form-input border-2" v-model="oProduct.sku" />
                </div>
            </div>

            <!-- Fila 3 - Comentarios -->
            <div class="row-span-1">
                <div class="mb-5">
                    <label>Comentarios</label>
                    <textarea id="ctnTextarea" rows="2" class="form-textarea border-2 resize-none overflow-hidden" v-model="oProduct.comentarios"></textarea>
                </div>
            </div>

            <!-- Fila 4 - Subir a Ebay y plcco.com.mx -->
            <div class="row-span-1 w-full">
                <div class="mb-5">
                    <div class="grid grid-cols-1">
                        <template v-if="oProduct.ebay_listing_id">
                            <span>
                                Subido a Ebay:
                                <a
                                    :href="`https://www.ebay.com/itm/${oProduct.ebay_listing_id}`"
                                    class="font-bold text-primary"
                                    rel="noreferrer noopener"
                                    target="_blank"
                                >
                                    {{ `https://www.ebay.com/itm/${oProduct.ebay_listing_id}` }}
                                </a>
                            </span>
                        </template>
                        <template v-else>
                            <label class="flex items-center cursor-pointer w-2/12">
                                <input type="checkbox" name="custom_radio2" class="form-radio border-2" v-model="oProduct.subir_ebay" />
                                <span>Subir a Ebay</span>
                            </label>
                        </template>
                    </div>
                </div>
                <div class="mb-5">
                    <div class="grid grid-cols-1">
                        <template v-if="oProduct.woocommerce_url">
                            <span>
                                Subido a WooCommerce:
                                <a :href="oProduct.woocommerce_url" class="font-bold text-primary" rel="noreferrer noopener" target="_blank">
                                    {{ oProduct.woocommerce_url }}
                                </a>
                            </span>
                        </template>
                        <template v-else>
                            <label class="flex items-center cursor-pointer w-2/12">
                                <input type="checkbox" name="custom_radio2" class="form-radio border-2" v-model="oProduct.subir_woocommerce" />
                                <span>Subir a plcco.com.mx</span>
                            </label>
                        </template>
                    </div>
                </div>
            </div>

            <!-- Fila 5 - Sección de carga de imágenes -->
            <div class="mb-5 flex">
                <button
                    class="btn mr-4 border-none min-w-fit bg-primary shadow-inherit text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-4 py-2 rounded-md flex items-center justify-center text-sm"
                    @click.prevent="triggerFileInput"
                >
                    <IconGallery class="mr-2" />
                    Añadir Imágenes
                </button>
                <input ref="fileInput" type="file" class="hidden" multiple accept="image/*" @change="handleFileUpload" />
                <div class="flex justify-end items-center w-full">
                    <router-link to="/" class="flex items-center">
                        <button
                            class="btn mr-4 border-none bg-white-light shadow-inherit text-black hover:bg-gray-400 active:bg-white-dark px-4 py-2 rounded-md flex items-center justify-center text-sm"
                        >
                            <IconX class="mr-2" />
                            Cancelar
                        </button>
                    </router-link>
                    <button
                        type="submit"
                        class="btn border-none bg-primary shadow-inherit text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-4 py-2 rounded-md flex items-center justify-center text-sm"
                        @click.prevent="handleSaveChanges(route)"
                    >
                        <IconSave class="mr-2" />
                        {{ sIdProducto ? 'Actualizar' : 'Guardar' }}
                    </button>
                </div>
            </div>

            <!-- Fila 6 - Mostrar imágenes seleccionadas -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div v-for="(image, index) in oProduct.imagenes" :key="index" class="product-imgs-container relative group">
                    <img
                        :src="image.url"
                        alt="Imagen"
                        :class="`${image.pivot.es_principal ? 'main-img' : ''} product-imgs rounded-md border border-gray-300 w-full h-40 object-cover`"
                    />
                    <!-- OVERLAY CON ACCIONES -->
                    <div class="image-actions" @click.prevent="handleMainImg($event)">
                        <!-- BOTON PARA MARCAR COMO PRINCIPAL -->
                        <button
                            class="set-principal-btn absolute top-1 left-1 transition"
                            :title="image.pivot.es_principal === 1 ? 'Imagen principal' : 'Establecer como principal'"
                        >
                            <IconStar
                                v-if="image.pivot.es_principal === 1"
                                class="text-yellow-300 fill-yellow-300 [filter:drop-shadow(0_0_1px_white)_drop-shadow(0_0_1px_white)]"
                            />

                            <IconStar
                                v-else
                                class="set-main-img opacity-0 group-hover:opacity-100 text-white [filter:drop-shadow(0_0_1px_black)_drop-shadow(0_0_1px_black)]"
                            ></IconStar>
                        </button>
                        <button class="absolute top-1 right-1 transition" @click.prevent="removeImage(index)">
                            <IconX class="text-white [filter:drop-shadow(0_0_1px_black)_drop-shadow(0_0_1px_black)]"></IconX>
                        </button>
                    </div>
                </div>
            </div>
        </form>
    </section>
    <!-- INDICADOR DE CARGA GENERAL-->
    <ModalWindow ref="modalLoading" is-loading-modal="true" />
    <!-- INDICADOR DE CARGA DE IMAGENES -->
    <ModalWindow ref="modalLoadingImgs" is-loading-modal="true" loading-text="Cargando Imágenes..." />
</template>

<script setup lang="ts">
    // ICONOS
    import IconGallery from '@/components/icon/icon-gallery.vue';
    import IconSave from '@/components/icon/icon-save.vue';
    import IconX from '@/components/icon/icon-x.vue';
    import IconStar from '@/components/icon/icon-star.vue';

    // STORES
    import { useConceptStore } from '@/stores/conceptStore';
    import { useProductsStore } from '@/stores/productStore';

    // VUE
    import { computed, onMounted, reactive, ref } from 'vue';
    import { RouteLocation, useRoute, useRouter } from 'vue-router';

    // OTROS
    import { customSwal, showActionTakenModal } from '@/mixins/generalfunctions';
    import ModalWindow from '@/components/ModalWindow.vue';
    import type { Product } from '@/types/products';

    const conceptStore = useConceptStore();
    const productStore = useProductsStore();
    const route = useRoute();
    const router = useRouter();
    const sIdProducto = route.params.id as string;

    // Datos obtenidos de la API
    const series = computed(() => conceptStore.getSeries);
    const manufacturer = computed(() => conceptStore.getManufacturers);
    const category = computed(() => conceptStore.getCategories);
    const subcategory = computed(() => conceptStore.getSubcategories);
    const condition = computed(() => conceptStore.getConditions);

    // VARIABLES GENERALES PARA MANEJO DE RESPUESTAS DE API
    let msg: string;
    let icon: any;

    onMounted(async () => {
        openLoadingModal();
        // VALIDACION PARA SABER SI VOY A EDITAR
        if (route.name === 'EditarProducto') {
            // SI SE RECIBE UN ID DE PRODUCTO, SE CARGAN LOS DATOS DEL PRODUCTO A EDITAR
            if (!sIdProducto) return console.error('No se recibio el ID del producto a editar');
            handleUpdateProduct(sIdProducto as string);
        }
        await conceptStore.readAllConcepts();
        closeLoadingModal();
    });

    // ----> MANEJO DE IMAGENES <----

    // VARIABLES PARA GUARDAR IMAGENES
    const fileInput = ref<HTMLInputElement | null>(null);
    const uploadImages = ref<{ url: string; file: File; id_imagen?: number; thumbnail_url?: string; es_principal: number }[]>([]);

    // INDICADOR DE CARGA GENERAL
    const modalLoading = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openLoadingModal = () => modalLoading.value?.open();
    const closeLoadingModal = () => modalLoading.value?.close();

    // INDICADOR DE CARGA DE IMAGENES
    const modalLoadingImgs = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openLoadingImgsModal = () => modalLoadingImgs.value?.open();
    const closeLoadingImgsModal = () => modalLoadingImgs.value?.close();

    // CARGA DE ARCHIVOS DE IMAGENES
    const triggerFileInput = () => fileInput.value?.click();

    // INTERFAZ DE TYPESCRIPT PARA QUE DEJE DE LLORAR >:C
    interface ProductImgs {
        id_imagen: number;
        id_producto: number;
        url: string;
        file?: File; // OPCIONAL PORQUE NO SIEMPRE SE RECIBE UN ARCHIVO
        pivot: {
            es_principal: number;
        };
        thumbnail_url: string;
    }

    const handleFileUpload = (event: Event) => {
        const files = (event.target as HTMLInputElement).files;

        if (route.name === 'EditarProducto') {
            handleImageUpload(files);
        } else {
            handleRenderImage(files);
        }

        // REESTABLECER EL VALOR DEL INPUT FILE PARA PERMITIR SUBIR LAS MISMAS IMAGENES
        (event.target as HTMLInputElement).value = '';
    };

    async function handleImageUpload(files: any) {
        if (files) {
            openLoadingImgsModal();

            const fileArray = Array.from(files);

            try {
                // PARA EVITAR USAR .THEN, DEFINO LOS RESULTADOS DE ACUERDO A LO QUE
                // REGRESE LA PROMESA
                const results = await Promise.all(
                    fileArray.map(
                        (file: any) =>
                            new Promise<{ url: string; file: File }>((resolve, reject) => {
                                const reader = new FileReader();
                                reader.onload = (e) =>
                                    resolve({
                                        url: e?.target?.result as string,
                                        file: file,
                                    });
                                reader.onerror = reject;
                                reader.readAsDataURL(file);
                            }),
                    ),
                );

                results.forEach((oResult) => {
                    uploadImages.value.push({ url: oResult.url, file: oResult.file, es_principal: 0 });
                });

                const response = await productStore.addImage(sIdProducto as string, uploadImages);

                handleRenderImage(fileArray);
                if (response) {
                    // SE VUELVEN A CARGAR LAS IMAGENES DEL PRODUCTO PARA FACILITAR EL MANEJO
                    // DE IMAGENES
                    await handleUpdateProduct(sIdProducto);
                }

                customSwal({
                    title: response?.data?.message || 'Imágenes subidas con éxito',
                    icon: `${response ? 'success' : 'error'}`,
                });
            } catch (error: any) {
                console.error('Error en el proceso de carga:', error);
                customSwal({
                    title: error?.error || 'Error al cargar las imágenes',
                    icon: 'error',
                });
            } finally {
                // VACIANDO EL CONTENIDO DE uploadImages PARA EVITAR QUE LAS IMAGENES SUBIDAS
                // ANTES SE GUARDEN CONTINUAMENTE AHI
                uploadImages.value = [];
                closeLoadingImgsModal();
            }
        }
    }

    const handleRenderImage = (files: any) => {
        if (files) {
            Array.from(files).forEach((file: any) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    // Estructura compatible con ProductImgs
                    const imgObj = {
                        id_imagen: Date.now(), // id temporal único
                        id_producto: 0, // 0 porque aún no existe en BD
                        url: e.target?.result as string,
                        file,
                        pivot: { es_principal: oProduct.imagenes.length === 0 ? 1 : 0 }, // la primera imagen subida se convierte en principal
                        thumbnail_url: e.target?.result as string,
                    };
                    oProduct.imagenes.push(imgObj);
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const removeImage = async (index: number) => {
        let imagenPorEliminar;
        customSwal({
            title: '¿Estás seguro de que quieres eliminar esta imagen?',
            icon: 'question',
            confirmButtonText: 'Sí, quiero eliminarla',
            showDenyButton: true,
            thenFunction: async (result) => {
                if (result.isConfirmed) {
                    openLoadingImgsModal();
                    imagenPorEliminar = oProduct.imagenes[index];

                    switch (true) {
                        // Si la imagen es principal, no se puede eliminar
                        case index < oProduct.imagenes.length && imagenPorEliminar.pivot.es_principal === 1:
                            if (imagenPorEliminar.pivot.es_principal === 1) {
                                msg = 'No puedes eliminar la imagen principal. Convierte otra imagen en principal e intentalo de nuevo';
                                icon = 'error';
                            }
                            break;
                        // Si la imagen no tiene id_producto, significa que no ha sido guardada en la base de datos,
                        case !imagenPorEliminar.id_producto:
                            oProduct.imagenes.splice(index, 1);
                            msg = 'Imagen Eliminada';
                            icon = 'success';
                            break;
                        default:
                            try {
                                // Si la imagen ya existe en la base de datos, hacer API call
                                const response = await productStore.deleteImg(imagenPorEliminar.id_producto, imagenPorEliminar.id_imagen);
                                if (response.ok) oProduct.imagenes.splice(index, 1);
                                msg = response?.data?.message || 'Imagen eliminada con éxito';
                                icon = 'success';
                            } catch (error: any) {
                                msg = error?.error || 'Error al eliminar la imagen';
                                icon = 'error';
                            }
                            break;
                    }

                    closeLoadingImgsModal();
                    customSwal({
                        title: msg,
                        icon: icon,
                    });
                }
            },
        });
    };

    function handleMainImg(e: Event) {
        const setImgBtn = (e.target as HTMLElement)?.closest('.set-principal-btn');
        if (!setImgBtn) return;

        const imgsContainer = (e.target as HTMLElement)?.closest('.product-imgs-container');
        if (!imgsContainer) return;

        if (imgsContainer) {
            // CONSIGUIENDO EL INDICE DE LA IMAGEN SELECCIONADA
            const imgIndex = Array.from(imgsContainer.parentElement?.children || []).indexOf(imgsContainer);
            // INICIO DEL MANEJO DEL ESTADO PRINCIPAL DE LA IMAGEN
            const imgToSet = oProduct.imagenes[imgIndex];

            customSwal({
                title: 'Quieres establecer esta imagen como principal?',
                icon: 'question',
                confirmButtonText: 'Si, establecerla como principal',
                showDenyButton: true,
                thenFunction: async (result) => {
                    if (result.isConfirmed) {
                        openLoadingImgsModal();

                        switch (true) {
                            // Si la imagen ya es principal, no hacer nada
                            case imgToSet.pivot.es_principal === 1:
                                msg = 'Esta imagen ya es la principal';
                                icon = 'info';
                                break;
                            // Si la imagen no tiene id_producto, significa que no ha sido guardada en la base de datos,
                            // asi que solo se cambia la clase
                            case !imgToSet.id_producto:
                                imgToSet.pivot.es_principal = 1;
                                oProduct.imagenes.forEach((img) => {
                                    if (img.id_imagen !== imgToSet.id_imagen) img.pivot.es_principal = 0;
                                });

                                msg = 'Imagen establecida como principal';
                                icon = 'success';
                                break;
                            // Cambiar el estado de la imagen seleccionada a principal
                            default:
                                try {
                                    const response = await productStore.setMainImg(imgToSet.id_producto, imgToSet.id_imagen);
                                    if (response.ok) await handleUpdateProduct(sIdProducto);
                                    msg = response?.data?.message || 'Imagen establecida como principal';
                                    icon = 'success';
                                    break;
                                } catch (error: any) {
                                    msg = error?.message || 'Error al establecer la imagen como principal';
                                    icon = 'error';
                                }
                                break;
                        }

                        closeLoadingImgsModal();
                        customSwal({
                            title: msg,
                            icon: icon,
                        });
                    }
                },
            });
        }
    }

    // ----> MANEJO DE INFO DE PRODUCTO <----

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
        revision: '',
        ubicacion: '',
        comentarios: '',
        inventario: 0,
        costo: 0,
        precio: 0,
        precio_venta: 0,
        seriales: '',
        subir_ebay: false,
        subir_woocommerce: false,
        fecha_alta: new Date().toISOString().split('T')[0],
        imagenes: [] as ProductImgs[],
        imagen_principal: '',
        woocommerce_url: '',
        ebay_listing_id: '',
    });

    // VALIDACION DE DATOS DE LA FORM
    const formDataValidation = () => {
        const requiredFields = {
            nombre: 'Nombre',
            id_fabricante: 'Fabricante',
            id_categoria: 'Categoría',
            id_subcategoria: 'Subcategoría',
            id_condicion: 'Condición',
            inventario: 'Cantidad',
            costo: 'Costo',
            precio: 'Precio',
        };

        for (const field in requiredFields) {
            if (!oProduct[field] || oProduct[field] <= 0) {
                customSwal({
                    title: `Revisa que el campo ${requiredFields[field]} esté bien llenado`,
                    icon: 'error',
                });
                return false;
            }
        }

        // Validar que el input de imágenes no esté vacío
        if (!oProduct.imagenes || oProduct.imagenes.length === 0) {
            customSwal({
                title: 'Debes agregar al menos una imagen del producto',
                icon: 'error',
            });
            return false;
        }

        // Validar que todas las imágenes sean menores a 5MB
        // 5 * 1024 * 1024 = 5,242,880 bytes (5 MB en bytes)
        if (oProduct.imagenes.length > 0 && oProduct.imagenes.some((img) => img.file && img.file.size > 5 * 1024 * 1024)) {
            customSwal({
                title: 'Todas las imágenes deben ser menores a 5MB',
                icon: 'error',
            });
            return false;
        }
        return true;
    };

    async function handleSaveChanges(oModo: RouteLocation) {
        const idProducto = oModo.params.id;
        // SOLO CONTINUA SI TODOS LOS CAMPOS OBLIGATORIOS TIENEN DATOS VALIDOS
        const response = formDataValidation();
        if (response) {
            openLoadingModal();
            try {
                // SI SE ESTA EDITANDO UN PRODUCTO:
                if (oModo.name === 'EditarProducto') {
                    const productData = {
                        ...oProduct,
                        imagenes: oProduct.imagenes.map((image) => image.url),
                    };
                    await productStore.editProduct(idProducto as string, productData);
                }
                // SI SE ESTA CREANDO UN PRODUCTO:
                if (oModo.name === 'NuevoProducto') {
                    // Construir FormData para enviar archivos correctamente
                    const formData = new FormData();
                    // Lista de campos a agregar dinámicamente
                    const campos = [
                        'nombre',
                        'numero_parte',
                        'descripcion',
                        'revision',
                        'ubicacion',
                        'comentarios',
                        'inventario',
                        'costo',
                        'precio',
                        'precio_venta',
                        'seriales',
                        'ebay_listing_id',
                        'fecha_alta',
                        'id_fabricante',
                        'id_categoria',
                        'id_subcategoria',
                        'id_condicion',
                        'id_serie',
                        'sku',
                    ];
                    campos.forEach((campo) => {
                        const valor = oProduct[campo];
                        if (valor !== undefined && valor !== null && valor !== '') {
                            formData.append(campo, String(valor));
                        }
                    });
                    formData.append('subir_woocommerce', oProduct.subir_woocommerce ? '1' : '0');
                    formData.append('subir_ebay', oProduct.subir_ebay ? '1' : '0');

                    // Agrega las imágenes como 'imagenes[]' (sin índice)
                    oProduct.imagenes.forEach((img) => {
                        if (img.file) formData.append('imagenes[]', img.file);
                    });
                    // Agrega la imagen principal solo una vez (como en Insomnia)
                    const principal = oProduct.imagenes.find((img) => img.pivot?.es_principal === 1 && img.file);
                    if (principal && principal.file) formData.append('imagen_principal', principal.file);

                    await productStore.newProduct(formData);
                }
                showActionTakenModal({
                    title: `Producto ${oModo.name === 'NuevoProducto' ? 'creado' : 'editado'} con éxito`,
                    icon: 'success',
                });
                // REGRESA AL USUARIO A LA PAGINA PRODUCTOS
                router.push('/');
            } catch (error: any) {
                customSwal({
                    title: error?.error || 'Ocurrió un error al guardar el producto',
                    icon: 'error',
                });
            } finally {
                closeLoadingModal();
            }
        }
    }

    // ----> EDITANDO PRODUCTOS <----

    const handleUpdateProduct = async (id: string) => {
        try {
            const response = await productStore.readDetailedProduct(id);

            oProduct.nombre = response?.data?.nombre || '';
            oProduct.numero_parte = response?.data?.numero_parte || '';
            oProduct.id_categoria = response?.data?.id_categoria || null;
            oProduct.id_subcategoria = response?.data?.id_subcategoria || null;
            oProduct.id_fabricante = response?.data?.id_fabricante || null;
            oProduct.id_condicion = response?.data?.id_condicion || null;
            oProduct.id_serie = response?.data?.id_serie || null;
            oProduct.sku = response?.data?.sku || '';
            oProduct.descripcion = response?.data?.descripcion || '';
            oProduct.revision = response?.data?.revision || '';
            oProduct.ubicacion = response?.data?.ubicacion || '';
            oProduct.comentarios = response?.data?.comentarios || '';
            oProduct.inventario = response?.data?.inventario || null;
            oProduct.costo = response?.data?.costo || null;
            oProduct.precio = response?.data?.precio || null;
            oProduct.precio_venta = response?.data?.precio_venta || null;
            oProduct.seriales = response?.data?.seriales || '';
            oProduct.subir_ebay = response?.data?.subir_ebay || false;
            oProduct.fecha_alta = response?.data?.fecha_alta || '';
            oProduct.imagenes = response?.data?.imagenes || [];
            oProduct.imagen_principal = response?.data?.imagen_principal || '';
            oProduct.woocommerce_url = response?.data?.woocommerce_url || '';
            oProduct.ebay_listing_id = response?.data?.ebay_listing_id || '';
        } catch (error: any) {
            console.error('Error al obtener los datos del producto:', error);
            customSwal({
                title: error?.error || 'Error al obtener los datos del producto',
                icon: 'error',
            });
        }
    };
</script>

<style scoped>
    .modal {
        border: none;
        padding: 20px;
        background-color: white;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        border-radius: 8px;
    }

    .hidden {
        display: none;
    }
</style>
