import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ordersData, OrderState, ordersFilters, Order } from '@/types/orders';
const { solicitudServidor } = authFunctions();

export const useOrdersStore = defineStore('orders', {
    state: (): OrderState => ({
        dataOrders: {
            orders: {} as ordersData,
        },
        filters: {
            per_page: 10,
            page: 1,
            numero_orden: '',
            nombre_cliente: '',
            id_tipo_orden: '',
            fecha_inicio: '',
            fecha_fin: '',
        } as ordersFilters,
        isLoading: true,
    }),
    getters: {
        getAllOrders: (state): Order[] => state.dataOrders?.orders.data,
        getTotalOrders: (state): number => state.dataOrders?.orders.total,
        getCurrentPage: (state): number => state.dataOrders?.orders.current_page,
        getPerPage: (state): number => state.dataOrders?.orders.per_page,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
    },
    actions: {
        //Obtener Listado de Ordenes
        async readOrders(): Promise<void> {
            try {
                this.isLoading = true
                const data = await solicitudServidor({
                    method: 'get',
                    url: '/api/ordenes',
                    params: this.filters,
                });
                this.dataOrders.orders = data;
                this.isLoading = false
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        
    },
});
