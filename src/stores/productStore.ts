import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';
import { ProductState } from '@/types/stores';
const { solicitudServidor } = authFunctions();

export const useProductsStore = defineStore('products', {
    state: (): ProductState => ({
        products: [],
    }),
    getters: {
        getProducts: (state) => state.products,
    },
    actions: {
        async getProducts() {
            const modalStore = useModalStore();
            const data = await solicitudServidor({ method: 'get', url: '/api/productos', params: { page: 1, per_page: 10 } });
            modalStore.showHideDialog('hide');
            this.products = data;
        },
    },
});
