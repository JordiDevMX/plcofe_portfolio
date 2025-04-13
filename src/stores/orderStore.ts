import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ordersData, OrderState, ordersFilters, Order } from '@/types/orders';
import { ref } from 'vue';

const { solicitudServidor } = authFunctions();
const URLOrders = ref(import.meta.env.VITE_ORDERS);

export const useOrdersStore = defineStore('orders', {
    state: (): OrderState => ({
        orders: {} as ordersData,
        filters: {
            per_page: 10,
            page: 1,
            numero_orden: '',
            nombre_cliente: '',
            id_tipo_orden: '',
            rango_fechas: '04-01-2023 to 04-06-2024',
        } as ordersFilters,
        isLoading: true,
    }),
    getters: {
        getAll: (state): Order[] => state.orders.data,
        getTotal: (state): number => state.orders.total,
        getCurrentPage: (state): number => state.orders.current_page,
        getPerPage: (state): number => state.orders.per_page,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
    },
    actions: {
        async read(id?: string): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: id ? `/api/ordenes/${id}` : '/api/ordenes',
                    params: id ? {} : this.filters,
                });
                this.orders = response.data;
                this.isLoading = false;
                return {data: response.data as Order[], response: {status: 200}};
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return { message: 'Error al enviar el mensaje' };
            }
        },
        async view(id: string): Promise<any> {
            const url = `${URLOrders.value}/${id}/vista-previa`
            try {
                const data = await solicitudServidor({
                    method: 'GET',
                    url: url,
                });
                
                window.open(url, '_blank');
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                throw { message: 'Error al abrir el PDF' };
            }
        },
        async download(id: string): Promise<any> {
            const url = `${URLOrders.value}/${id}/pdf`
            try {
                const data = await solicitudServidor({
                    method: 'GET',
                    url: url,
                });
                window.open(url, '_blank');
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                throw { message: 'Error al descargar el PDF' };
            }
        }
    },
});
