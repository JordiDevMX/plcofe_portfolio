import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { Cart, CartState } from '@/types/cart';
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
