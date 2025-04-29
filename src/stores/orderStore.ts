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
            fecha_inicio: '2023-01-01',
            fecha_fin: '2025-01-01',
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
                this.orders = response;
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al cargar las órdenes',
                };
            }
        },
        async view(id: string): Promise<any> {
            const url = `${URLOrders.value}/${id}/vista-previa`;
            try {
                await solicitudServidor({
                    method: 'GET',
                    url: url,
                });
                window.open(url, '_blank');
                // LA API RESPONSE HABITUAL NO ESTA AQUI PORQUE PROVOCA QUE 
                // NO SE ABRA UNA NUEVA VENTANA CON LA ORDEN EN ALGUNAS OCASIONES
            } catch (error: any) {
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al abrir el PDF',
                };
            }
        },
        async download(id: string): Promise<any> {
            const url = `${URLOrders.value}/${id}/pdf`;
            try {
                await solicitudServidor({
                    method: 'GET',
                    url: url,
                });
                window.open(url, '_blank');
                return {
                    ok: true,
                    status: 200,
                    data: null,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al descargar el PDF',
                };
            }
        },
    },
});
