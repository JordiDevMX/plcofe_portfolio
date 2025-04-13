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
        async read(): Promise<void> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: '/api/conceptos/series',
                    params: this.filters,
                });
                this.series = response.data;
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
                    url: '/api/conceptos/series',
                    data: { nombre: nombre },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear la serie' };
            }
        },
        async delete(id: number): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `/api/conceptos/series/${id}`,
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al eliminar la serie' }; // Returns a default error message
            }
        },
        async edit(state: { idSerie: number; nombreSerie: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/conceptos/series/${state.idSerie}`,
                    data: { nombre: state.nombreSerie },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar la serie' };
            }
        },
    },
});
