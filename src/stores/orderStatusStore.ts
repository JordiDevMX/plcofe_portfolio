import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { orderStatusState, orderStatusData, orderStatusFilters, orderStatus } from '@/types/orders-status';
const { solicitudServidor } = authFunctions();

export const useOrderStatusStore = defineStore('Estados de Orden', {
    state: (): orderStatusState => ({
        orderStatus: {} as orderStatusData,
        filters: { descripcion: '' } as orderStatusFilters,
        isLoading: true,
        url: '/api/conceptos/estados-orden',
    }),
    getters: {
        getAll: (state): orderStatus[] => state.orderStatus?.data,
        getTotal: (state): number => state.orderStatus?.total,
        getPerPage: (state): number => state.orderStatus?.perPage,
        getCurrentPage: (state): number => state.orderStatus?.currentPage,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
    },
    actions: {
        async read(): Promise<void> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });
                this.orderStatus = response.data;
                this.isLoading = false;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async addNew(descripcion: string): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: { descripcion: descripcion },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear el estado de orden' };
            }
        },
        async delete(id: number): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id}`,
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al eliminar el estado de orden' }; // Returns a default error message
            }
        },
        async edit(state: { idEstadoOrden: number; descripcionEstadoOrden: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${state.idEstadoOrden}`,
                    data: { descripcion: state.descripcionEstadoOrden },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar el estado de orden' };
            }
        },
    },
});
