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
        async read(): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });
                this.orderTypes = response.data;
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
                    error: error?.response?.data?.message || 'Error al cargar los tipos de orden',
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
                    error: error?.response?.data?.message || 'Error al crear el tipo de orden',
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
                    error: error?.response?.data?.message || 'Error al eliminar el tipo de orden',
                };
            }
        },
        async edit(state: { idTipoOrden: number; nombreTipoOrden: string }): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/conceptos/tipos-orden/${state.idTipoOrden}`,
                    data: { nombre: state.nombreTipoOrden },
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
                    error: error?.response?.data?.message || 'Error al editar el tipo de orden',
                };
            }
        },
    },
});
