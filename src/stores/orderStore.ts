import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';
import { ordersData, OrderState } from '@/types/orders';
const { solicitudServidor } = authFunctions();

export const useOrdersStore = defineStore('orders', {
    state: (): OrderState => ({
        dataOrders: {
            orders: {} as ordersData,
        },
    }),
    getters: {
        getAllOrders: (state) :any => state.dataOrders?.orders.data,
    },
    actions: {
        //Obtener Listado de Ordenes
        async readOrders(filters = {}): Promise<void> {
            const modalStore = useModalStore();
            const data = await solicitudServidor({ 
                method: 'get', 
                url: '/api/ordenes', 
                params: { ...filters },
            });
            modalStore.showHideDialog('hide');
            this.dataOrders.orders = data;
        },  
        
    },
});
