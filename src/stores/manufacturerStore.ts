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
        async read(): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });
                this.manufacturers = response.data;
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al cargar los fabricantes',
                };
            }
        },
        async addNew(nombre: string): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: { nombre },
                });
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al crear el fabricante',
                };
            }
        },
        async delete(id: number): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id}`,
                });
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al eliminar el fabricante',
                };
            }
        },
        async edit(state: { idManufacturer: number; nombreFabricante: string }): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${state.idManufacturer}`,
                    data: { nombre: state.nombreFabricante },
                });
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al editar el fabricante',
                };
            }
        },
    },
});
