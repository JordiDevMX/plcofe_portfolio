import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { Cart, CartState, Order } from '@/types/cart';
const { solicitudServidor } = authFunctions();

export const useCartStore = defineStore('cart', {
    state: (): CartState => ({
        cartProducts: [] as Cart[],
        isLoading: false,
    }),
    getters: {
        getCartProducts: (state): any => state.cartProducts,
        getCartCount: (state): any => state.cartProducts.reduce((acc: number, product: { cantidad: number }) => acc + product.cantidad, 0),
    },
    actions: {
        addToCart(product: any) {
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
                id_fabricante: product.fabricante,
            });
        },
        /**
         * Crea una nueva orden o edita una existente en el sistema.
         *
         * @param orden - Objeto con todos los datos de la orden: productos, datos del cliente, información de envío, etc.
         * @param id - ID de la orden a modificar. Si no se proporciona, se creará una nueva orden.
         *
         * @returns Un objeto con la siguiente estructura:
         *   - data: Contiene la respuesta directa de la API con los datos de la orden creada/modificada
         *   - response: Objeto con información sobre la respuesta HTTP (status: 200 para éxito)
         *
         * @throws Lanza un error con un mensaje descriptivo si la operación falla
         *
         * @example
         * // Crear una nueva orden
         * const nuevaOrden = await cartStore.createOrEditOrder(datosOrden);
         *
         * // Editar una orden existente
         * const ordenEditada = await cartStore.createOrEditOrder(datosOrden, '123');
         *
         * @remarks
         * La función maneja internamente la selección del método HTTP (POST para crear, PUT para editar)
         * y construye la URL adecuada según se proporcione o no un ID.
         */
        async createOrEditOrder(orden: Order, id?: string): Promise<any> {
            
            // orden.detalles.forEach((detalle) => {
            //     if (detalle.id_producto !== null || detalle.id_producto !== undefined){
            //         detalle.id_producto = 1;
            //     }
            // });
            try {
                const response = await solicitudServidor({
                    method: id ? 'PUT' : 'POST',
                    url: id ? `api/ordenes/${id}` : 'api/ordenes',
                    data: orden,
                });
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al crear o editar la orden',
                };
            }
        },
    },
});
