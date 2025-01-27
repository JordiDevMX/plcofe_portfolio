import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';
import { ProductState, Product, productsData } from '@/types/products';
const { solicitudServidor } = authFunctions();

export const useProductsStore = defineStore('products', {
    state: (): ProductState => ({
        dataProducts: {
            products: {} as productsData,
        },
        cartProducts: [] as Product[],
    }),
    getters: {
        getAllProducts: (state) :any => state.dataProducts?.products.data,
        getCartProducts: (state) => state.cartProducts,
    },
    actions: {
        async readProducts() {
            const modalStore = useModalStore();
            const data = await solicitudServidor({ method: 'get', url: '/api/productos', params: { page: 1, per_page: 10 } });
            modalStore.showHideDialog('hide');
            this.dataProducts.products = data;
        },
        addToCart(product: Product) {
            const exists = this.cartProducts.find((item) => item.id === product.id);
            if (!exists) {
              this.cartProducts.push(product); // Agregar al carrito si no existe
            }
        },
    },
});
