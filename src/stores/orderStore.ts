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
            const url = `ordenes/${id}/vista-previa`;
            console.log(url);
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: url,
                });
                console.log(response);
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
            const url = `ordenes/${id}/pdf`;
            console.log(url);
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: url,
                });
                console.log(response);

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
