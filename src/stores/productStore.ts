import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';
import { ProductState, Product, productsData } from '@/types/products';
import { Ref } from 'vue';
const { solicitudServidor } = authFunctions();

export const useProductsStore = defineStore('products', {
    state: (): ProductState => ({
        dataProducts: {
            products: {} as productsData,
        },
        cartProducts: [] as (Ref<Product> & { quantity: number })[],
    }),
    getters: {
        getAllProducts: (state): any => state.dataProducts?.products.data,
        getCartProducts: (state): any => state.cartProducts,
        getCartCount: (state): any => state.cartProducts.reduce((total, item) => total + item.quantity, 0),
    },
    actions: {
        // Obtener Listado de Productos
        async readProducts(filters = {}): Promise<void> {
            const modalStore = useModalStore();
            const data = await solicitudServidor({
                method: 'get',
                url: `/api/productos`,
                params: { ...filters },
            });
            modalStore.showHideDialog('hide');
            this.dataProducts.products = data;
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
        addToCart(product: Ref<Product>) {
            const existingProduct = this.cartProducts.find((item) => item.value.id_producto === product.value.id_producto);

            if (existingProduct) {
                console.log('Producto existente:', existingProduct);
                // Si el producto ya está en el carrito, incrementamos la cantidad
                console.log('Producto actualizado:', existingProduct);
                return (existingProduct.quantity += 1);
            } else {
                // Si el producto no existe, lo agregamos con cantidad 1
                console.log('Producto agregado al carrito:', product);
                return this.cartProducts.push({ ...product, quantity: 1 });
            }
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
    },
});
