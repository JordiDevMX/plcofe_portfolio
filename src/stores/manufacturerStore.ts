import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { manufacturersState, manufacturersData, manufacturersFilters, manufacturers } from '@/types/manufacturers';
const { solicitudServidor } = authFunctions();

export const useManufacturersStore = defineStore('fabricantes', {
    state: (): manufacturersState => ({
        manufacturers: {} as manufacturersData,
        filters: { nombre: '' } as manufacturersFilters,
        isLoading: true,
        url: '/api/conceptos/fabricantes',
    }),
    getters: {
        getAll: (state): manufacturers[] => state.manufacturers?.data,
        getTotal: (state): number => state.manufacturers?.total,
        getPerPage: (state): number => state.manufacturers?.perPage,
        getCurrentPage: (state): number => state.manufacturers?.currentPage,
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
                this.manufacturers = response.data;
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
                return { message: 'Error al crear el fabricante' };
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
                return { message: 'Error al eliminar el fabricante' }; // Returns a default error message
            }
        },
        async edit(state: { idManufacturer: number; nombreFabricante: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${state.idManufacturer}`,
                    data: { nombre: state.nombreFabricante },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar el fabricante' };
            }
        },
    },
});
