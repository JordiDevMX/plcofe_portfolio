import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { orderTypesState, orderTypesData, orderTypesFilters, orderTypes } from '@/types/order-types';
const { solicitudServidor } = authFunctions();

export const useOrderTypesStore = defineStore('orderTypes', {
    state: (): orderTypesState => ({
        orderTypes: {} as orderTypesData,
        filters: { nombre: '' } as orderTypesFilters,
        isLoading: true,
        url: '/api/conceptos/tipos-orden',
    }),
    getters: {
        getAll: (state): orderTypes[] => state.orderTypes?.data,
        getTotal: (state): number => state.orderTypes?.total,
        getCurrentPage: (state): number => state.orderTypes?.current_page,
        getPerPage: (state): number => state.orderTypes?.per_page,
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
                this.orderTypes = response.data;
                this.isLoading = false;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async addNew(nombre: string): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: { nombre: nombre },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear el tipo de orden' };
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
                return { message: 'Error al eliminar el tipo de orden' }; // Returns a default error message
            }
        },
        async edit(state: { idTipoOrden: number; nombreTipoOrden: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/conceptos/tipos-orden/${state.idTipoOrden}`,
                    data: { nombre: state.nombreTipoOrden },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar el tipo de orden' };
            }
        },
    },
});
