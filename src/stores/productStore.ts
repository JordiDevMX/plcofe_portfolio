import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';
import { ProductState, Product, productsData, productsFilters, CartProduct } from '@/types/products';
import { Ref } from 'vue';
const { solicitudServidor } = authFunctions();

export const useProductsStore = defineStore('products', {
    state: (): ProductState => ({
        dataProducts: {
            products: {} as productsData,
        },
        filters: {
            nombreProducto: '',
            page: 1,
            per_page: 10,
        } as productsFilters,
        cartProducts: [] as CartProduct[],
        isLoading: false,
    }),
    getters: {
        getAllProducts: (state): any => state.dataProducts?.products.data,
        getCartProducts: (state): any => state.cartProducts,
        getCartCount: (state): any => state.cartProducts.reduce((total, item) => total + item.cantidad, 0),
        getCurrentPage: (state): number => state.dataProducts?.products.current_page,
        getPerPage: (state): number => state.dataProducts?.products.per_page,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
    },
    actions: {
        // Obtener Listado de Productos
        async readProducts(filters = {}): Promise<void> {
            try {
                this.isLoading = true;
                const modalStore = useModalStore();
                const data = await solicitudServidor({
                    method: 'get',
                    url: `/api/productos`,
                    params: { ...filters },
                });
                modalStore.showHideDialog('hide');
                this.isLoading = false;
                this.dataProducts.products = data;
            } catch (error) {}
        },
        // Crear nuevo Producto
        async newProduct(data: any): Promise<any> {
            const response = await solicitudServidor({
                method: 'post',
                url: '/api/productos',
                data: data,
            });
        },

        // Agregar el producto al carrito
        addToCart(product: Product) {
            console.log(product);
            const existingProduct = this.cartProducts.find((item) => item.id_producto === product.id_producto);
            if (existingProduct) return;

            this.cartProducts.push({
                id_producto: product.id_producto,
                nombre: product.nombre,
                numero_parte: product.numero_parte,
                precio: product.precio,
                precio_venta: product.precio_venta,
                inventario: product.inventario,
                imagen_url: product.imagen_url,
                seriales: product.seriales,
                cantidad: 1,
            });
        },
        async readDetailedProduct(id: string): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: `/api/productos/${id}`,
                });
                return response;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async editProduct(id: string, oProduct: { imagenes: Array<string>; imagen_principal: string; [key: string]: any }): Promise<any> {
            // SE ESTA HACIENDO LA DECONSTRUCCION PARA CREAR UN NUEVO OBJETO SIN IMAGENES
            const { imagenes, imagen_principal, ...oProductoSinImagenes } = oProduct;

            try {
                const data = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/productos/${id}`,
                    data: oProductoSinImagenes,
                });
                return data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar el producto' };
            }
        },
        async addImage(id: string, newImages: Ref) {
            // EXTRAYENDO SOLO LAS NUEVAS IMAGENES
            const imgsToUpload = newImages.value.filter((img: any) => img.file).map((img) => img.file);

            // GUARDANDO LAS NUEVAS IMAGENES EN LA FORM
            const formImgs = new FormData();
            imgsToUpload.forEach((img) => formImgs.append(`imagenes[]`, img));

            try {
                const data = await solicitudServidor({
                    method: 'POST',
                    url: `/api/productos/${id}/add-images`,
                    data: formImgs,
                });

                return data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                return { message: 'Error al agregar las imágenes del producto' };
            }
        },
        async deleteImg(id_producto: string, id_imagen: string) {
            try {
                const data = await solicitudServidor({
                    method: 'DELETE',
                    url: `/api/productos/${id_producto}/imagen/${id_imagen}`,
                });

                return { data, status: '200' };
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                return { message: 'Error al borrar las imágenes del producto' };
            }
        },
        async setMainImg(id_producto: number, id_img: number) {
            try {
                const data = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/productos/${id_producto}/set-imagen-principal/${id_img}`,
                });

                return data;
            } catch (error) {
                console.error(`Ha ocurrido un error: `);
                return { message: 'Error al seleccionar la imagen como principal' };
            }
        },
        async createOrder(orden: {
            id_cliente: number;
            id_tipo_orden: number;
            fecha: string;
            cantidad: number;
            detalles: Array<object>;
            nombre_cliente: string;
            id_empresa: number;
            id_idioma: number;
            valor_tipo_cambio: number;
            id_paqueteria: number;
            numero_guia: string;
            terminos_pago: string;
            terminos_entrega: string;
            id_tipo_moneda: number;
            iva: number;
            envio: number;
            descuento: number;
            comentarios: string;
            id_cuenta_bancaria: number;
            orden_especial: boolean;
            id_estado_orden: number;
            fecha_entrega: string;
            email_cliente: string;
            direccion1: string;
            direccion2: string;
            telefono: string;
            codigo_postal: string;
            referencia: string;
            entre_calles: string;
            ciudad: string;
            estado: string;
            enviar_confirmacion_email: boolean;
        }): Promise<any> {
            // CODIGO TEMPORAL PARA ASIGNAR ID DE PRODUCTO A NUEVOS PRODUCTOS
            // CREADOS EN EL CARRITO
            orden.detalles.find((producto: { id_producto?: number }, i) => {
                if (!producto.id_producto) producto.id_producto = i + 10;
            });

            try {
                const response = await solicitudServidor({
                    method: 'POST',
                    url: '/api/ordenes',
                    data: orden,
                });
                return response;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                return { message: 'Error al crear la orden' };
            }
        },
    },
});
