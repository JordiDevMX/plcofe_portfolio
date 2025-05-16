import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { seriesState, seriesData, seriesFilters, series, ApiResponse } from '@/types/series';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';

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
        getConceptStore: (): any => {
            const conceptStore = useConceptStore();
            return conceptStore.dataConcepts.serie;
        },
    },
    actions: {
        /**
         * Obtiene la lista de series
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (lista de series paginada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Obtener la lista de series
         * const resultado = await seriesStore.read();
         */
        async read(): Promise<ApiResponse<seriesData | series>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: '/api/conceptos/series',
                    params: this.filters,
                });

                this.series = response;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Series obtenidas correctamente',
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
        /**
         * Crea una nueva serie en el sistema.
         *
         * @param nombre - Nombre de la serie a crear
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (nueva serie creada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Crear una nueva serie
         * const resultado = await seriesStore.create('Nueva serie');
         */
        async create(nombre: string): Promise<ApiResponse<seriesData | series>> {
            if (!nombre) {
                throw {
                    ok: false,
                    status: 400,
                    data: null,
                    error: 'Todos los campos son obligatorios',
                };
            }
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: '/api/conceptos/series',
                    data: { nombre },
                });

                // Envia la serie agregada al array de series de conceptStore para que la lista de
                // series disponibles se actualice en toda la página
                this.getConceptStore.push(response.resultado);
                this.series.data.push(response.resultado);
                this.series.total = this.series.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Serie creada correctamente',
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
        /**
         * Elimina una serie del sistema.
         *
         * @param id - ID de la serie a eliminar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (serie eliminada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Eliminar una serie
         * const resultado = await seriesStore.delete(id_serie);
         */
        async delete(id: number): Promise<ApiResponse<seriesData | series>> {
            if (!id) {
                throw {
                    ok: false,
                    status: 400,
                    data: null,
                    error: 'Todos los campos son obligatorios',
                };
            }
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `/api/conceptos/series/${id}`,
                });

                // Envia la serie eliminada al array de series de conceptStore para que la lista de
                // series disponibles se actualice en toda la pagina
                this.getConceptStore.splice(
                    this.getConceptStore.findIndex((item: any) => item.id_serie === id),
                    1,
                );
                this.series.data.splice(
                    this.series.data.findIndex((item: any) => item.id_serie === id),
                    1,
                );
                this.series.total = this.series.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Serie eliminada correctamente',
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
        /**
         * Edita una serie en el sistema.
         *
         * @param series - Objeto que contiene el ID de la serie y el nuevo nombre
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (serie editada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Editar una serie
         * const resultado = await seriesStore.edit(serie);
         */
        async edit(serie: series): Promise<ApiResponse<seriesData | series>> {
            if (!serie.id_serie || !serie.nombre) {
                throw {
                    ok: false,
                    status: 400,
                    data: null,
                    error: 'Todos los campos son obligatorios',
                };
            }
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/conceptos/series/${serie.id_serie}`,
                    data: { nombre: serie.nombre },
                });

                // Envia la serie editada al array de series de conceptStore para que la lista de
                // series disponibles se actualice en toda la pagina
                const indexSeriesForConceptStore = this.getConceptStore.findIndex((item: series) => item.id_serie === serie.id_serie);
                if (indexSeriesForConceptStore !== -1) Object.assign(this.getConceptStore[indexSeriesForConceptStore], serie);

                const indexSeriesForSeriesStore = this.series.data.findIndex((item: series) => item.id_serie === serie.id_serie);
                if (indexSeriesForSeriesStore !== -1) Object.assign(this.series.data[indexSeriesForSeriesStore], serie);

                this.series.total = this.series.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Serie editada correctamente',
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
        },
    },
});
