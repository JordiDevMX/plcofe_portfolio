import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { conditionsData, conditionsState, conditionsFilters, conditions } from '@/types/conditions';
const { solicitudServidor } = authFunctions();

export const useConditionsStore = defineStore('conditions', {
    state: (): conditionsState => ({
        conditions: {} as conditionsData,
        filters: {
            nombre: '',
            abreviacion: '',
            descripcion: '',
            page: 1,
            perPage: 10,
        } as conditionsFilters,
        isLoading: true,
        url: '/api/conceptos/condiciones',
    }),
    getters: {
        getAll: (state): conditions[] => state.conditions?.data,
        getTotal: (state): number => state.conditions?.total,
        getCurrentPage: (state): number => state.conditions?.currentPage,
        getPerPage: (state): number => state.conditions?.perPage,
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
        this.conditions = response.data;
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
            error: error?.response?.data?.message || 'Error al cargar las condiciones',
        };
    }
},
        async addNew(nombre: string, abreviacion: string, descripcion: string): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'POST',
            url: this.url,
            data: {
                nombre,
                abreviacion,
                descripcion,
            },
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
            error: error?.response?.data?.message || 'Error al crear la condición',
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
            error: error?.response?.data?.message || 'Error al eliminar la condición',
        };
    }
},
        async edit(state: { idCondicion: number; nombreCondicion: string; abreviacion: string; descripcion: string }): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'PUT',
            url: `${this.url}/${state.idCondicion}`,
            data: {
                nombre: state.nombreCondicion,
                abreviacion: state.abreviacion,
                descripcion: state.descripcion,
            },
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
            error: error?.response?.data?.message || 'Error al editar la condición',
        };
    }
}
    },
});
