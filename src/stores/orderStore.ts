import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ordersData, OrderState, ordersFilters, Order } from '@/types/orders';

const { solicitudServidor } = authFunctions();

export const useOrdersStore = defineStore('orders', {
    state: (): OrderState => ({
        orders: {} as ordersData,
        filters: {
            per_page: 10,
            page: 1,
            numero_orden: '',
            nombre_cliente: '',
            id_tipo_orden: '',
            fecha_inicio: '2000-12-31',
            fecha_fin: '2025-12-31',
        } as ordersFilters,
        isLoading: true,
        url: import.meta.env.VITE_API_ENDPOINT,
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
            if (!id) return;
            window.open(`${this.url}/ordenes/${id}/vista-previa`, '_blank');
        },
        async download(id: string): Promise<any> {
            if (!id) return;
            window.open(`${this.url}/ordenes/${id}/pdf`, '_blank');
        },
        async readSpecials(id?: string): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: id ? `/api/ordenes/${id}` : '/api/ordenes',
                    params: id ? { orden_especial: 1 } : { ...this.filters, orden_especial: 1 },
                });
                this.orders = response;
                this.isLoading = false;
                console.log(`response ordenes especiales: `, response);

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
    },
});
