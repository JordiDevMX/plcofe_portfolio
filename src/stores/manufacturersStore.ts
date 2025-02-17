import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { manufacturersState, manufacturersData, manufacturersFilters, manufacturers } from '@/types/manufacturers';
const { solicitudServidor } = authFunctions();

export const useManufacturersStore = defineStore('fabricantes', {
    state: (): manufacturersState => ({
        manufacturers: {} as manufacturersData,
        filters: { nombre: '' } as manufacturersFilters,
        isLoading: true,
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
        async readManufacturers(): Promise<void> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'GET',
                    url: '/api/conceptos/fabricantes',
                    params: this.filters,
                });
                this.manufacturers = data;
                this.isLoading = false;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async addNewManufacturer(nombre: string): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'POST',
                    url: '/api/conceptos/fabricantes',
                    data: { nombre: nombre },
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear el fabricante' };
            }
        },
        async deleteManufacturer(id: number): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'DELETE',
                    url: `/api/conceptos/fabricantes/${id}`,
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al eliminar el fabricante' }; // Returns a default error message
            }
        },
        async editManufacturers(state: { idManufacturer: number; nombreFabricante: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/conceptos/fabricantes/${state.idManufacturer}`,
                    data: { nombre: state.nombreFabricante },
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar el fabricante' };
            }
        },
    },
});
