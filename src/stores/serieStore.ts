import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { seriesState, seriesData, seriesFilters, series } from '@/types/series';
const { solicitudServidor } = authFunctions();

export const useSeriesStore = defineStore('series', {
    state: (): seriesState => ({
        series: {} as seriesData,
        filters: { nombre: '' } as seriesFilters,
        isLoading: true,
    }),
    getters: {
        getAll: (state): series[] => state.series?.data,
        getTotal: (state): number => state.series?.total,
        getPerPage: (state): number => state.series?.perPage,
        getCurrentPage: (state): number => state.series?.currentPage,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
    },
    actions: {
        async read(): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'GET',
            url: '/api/conceptos/series',
            params: this.filters,
        });
        this.series = response.data;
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
            error: error?.response?.data?.message || 'Error al cargar las series',
        };
    }
},
        async addNew(nombre: string): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'POST',
            url: '/api/conceptos/series',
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
            error: error?.response?.data?.message || 'Error al crear la serie',
        };
    }
},
        async delete(id: number): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'DELETE',
            url: `/api/conceptos/series/${id}`,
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
            error: error?.response?.data?.message || 'Error al eliminar la serie',
        };
    }
},
        async edit(state: { idSerie: number; nombreSerie: string }): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'PUT',
            url: `/api/conceptos/series/${state.idSerie}`,
            data: { nombre: state.nombreSerie },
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
            error: error?.response?.data?.message || 'Error al editar la serie',
        };
    }
}
    },
});
