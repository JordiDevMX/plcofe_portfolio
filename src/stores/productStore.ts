import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ProductState, productsData, productsFilters } from '@/types/products';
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
            perPage: 10,
            ordenar_por: '',
        } as productsFilters,
        url: '/api/productos',
    }),
    getters: {
        getAll: (state): any => state.dataProducts?.products.data,
        getTotal: (state): number => state.dataProducts?.products.total,
        getCurrentPage: (state): number => state.dataProducts?.products.currentPage,
        getPerPage: (state): number => state.dataProducts?.products.perPage,
        getFilters: (state): object => state.filters,
    },
    actions: {
        // Obtener Listado de Productos
        async readProducts(filters = {}): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: { ...filters },
                });
                this.dataProducts.products = response;
                this.filters = {
                    ...this.filters,
                    ...filters,
                };
                console.log(filters);
                console.log(response);
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error inesperado',
                };
            }
        },
        // Crear nuevo Producto
        async newProduct(producto: any): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: producto,
                    responseType: 'blob',
                });

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al crear el producto',
                };
            }
        },
        async readDetailedProduct(id: string): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/${id}`,
                });
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al obtener el detalle del producto',
                };
            }
        },
        async editProduct(id: string, oProduct: { imagenes: Array<string>; imagen_principal: string; [key: string]: any }): Promise<any> {
            // SE ESTA HACIENDO LA DECONSTRUCCION PARA CREAR UN NUEVO OBJETO SIN IMAGENES
            const { imagenes, imagen_principal, ...oProductoSinImagenes } = oProduct;
            try {
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${id}`,
                    data: oProductoSinImagenes,
                });
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al editar el producto',
                };
            }
        },
        async addImage(id: string, newImages: Ref): Promise<any> {
            // EXTRAYENDO SOLO LAS NUEVAS IMAGENES
            const imgsToUpload = newImages.value.filter((img: any) => img.file).map((img) => img.file);
            // GUARDANDO LAS NUEVAS IMAGENES EN LA FORM
            const formImgs = new FormData();
            imgsToUpload.forEach((img) => formImgs.append(`imagenes[]`, img));
            try {
                const response = await solicitudServidor({
                    method: 'POST',
                    url: `${this.url}/${id}/add-images`,
                    data: formImgs,
                });
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al agregar las imágenes del producto',
                };
            }
        },
        async deleteImg(id_producto: string, id_imagen: string): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id_producto}/imagen/${id_imagen}`,
                });
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al borrar las imágenes del producto',
                };
            }
        },
        async setMainImg(id_producto: number, id_img: number): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${id_producto}/set-imagen-principal/${id_img}`,
                });
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al seleccionar la imagen como principal',
                };
            }
        },
        printLabels(id_producto: number, cantidad: number): void {
            if (!id_producto || !cantidad) return;
            window.open(`${import.meta.env.VITE_API_ENDPOINT}/api/productos/etiquetas/${id_producto}/${cantidad}`, '_blank');
        },
        async editProductInventory(id: number, inventario: number): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${id}`,
                    data: { inventario },
                });
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al editar el inventario del producto',
                };
            }
        },
    },
});
