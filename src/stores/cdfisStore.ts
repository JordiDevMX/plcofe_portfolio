import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { cdfisData, cdfisState, cdfisFilters, cdfis, ApiResponse } from '@/types/cdfis';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';

export const useCdfisStore = defineStore('cdfis', {
    state: (): cdfisState => ({
        cdfis: {} as cdfisData,
        filters: {
            clave: '',
            descripcion: '',
            page: 1,
            perPage: 10,
        } as cdfisFilters,
        isLoading: true,
        url: '/api/conceptos/cdfis',
    }),
    getters: {
        getAll: (state): cdfis[] => state.cdfis?.data,
        getTotal: (state): number => state.cdfis?.total,
        getCurrentPage: (state): number => state.cdfis?.currentPage,
        getPerPage: (state): number => state.cdfis?.perPage,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
        getConceptStore: (): any => {
            const conceptStore = useConceptStore();
            return conceptStore.dataConcepts.cdfis;
        },
    },
    actions: {
        /**
         * Obtiene la lista de CDFIS
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (lista de CDFIS paginada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Obtener la lista de CDFIS
         * const resultado = await cdfisStore.read();
         */
        async read(): Promise<ApiResponse<cdfis>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });

                this.cdfis = response;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'CDFIS obtenidos correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al cargar las CDFIS',
                };
            }
        },
        /**
         * Crea una nueva CDFIS en el sistema.
         *
         * @param clave - Clave de la CDFIS a crear
         * @param descripcion - Descripción de la CDFIS a crear
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (nueva CDFIS creada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Crear una nueva CDFIS
         * const resultado = await cdfisStore.create(CDFI);
         */
        async create(cdfi: cdfis): Promise<ApiResponse<cdfis>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: {
                        clave: cdfi.clave,
                        descripcion: cdfi.descripcion,
                    },
                });

                // Envia la cdfis agregada al array de cdfis de conceptStore para que la lista de
                // cdfis disponibles se actualice en toda la pagina
                this.getConceptStore.push(response.resultado);
                this.cdfis.data.push(response.resultado);
                this.cdfis.total = this.cdfis.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'CDFIS agregada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al agregar la CDFIS',
                };
            }
        },
        /**
         * Elimina una CDFIS existente en el sistema.
         *
         * @param id - ID de la CDFIS a eliminar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (CDFIS eliminada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Eliminar una CDFIS
         * const resultado = await cdfisStore.delete(id_cdfi);
         */
        async delete(id: number): Promise<ApiResponse<cdfis>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id}`,
                });

                // Elimina la CDFIS del array de CDFIS de conceptStore para que la lista de
                // CDFIS disponibles se actualice en toda la página
                this.getConceptStore.splice(
                    this.getConceptStore.findIndex((item: any) => item.id_cdfis === id),
                    1,
                );
                this.cdfis.data.splice(
                    this.cdfis.data.findIndex((item: any) => item.id_cdfis === id),
                    1,
                );
                this.cdfis.total = this.cdfis.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'CDFIS eliminada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al eliminar la CDFIS',
                };
            }
        },
        /**
         * Edita una CDFIS existente en el sistema.
         *
         * @param cdfis - Objeto con los datos del CDFI a editar:
         * - id_cdfis: ID de la CDFIS a editar
         * - clave: Clave de la CDFIS a editar
         * - descripcion: Descripción de la CDFIS a editar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (CDFIS editada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Editar una CDFIS
         * const resultado = await cdfisStore.edit(CDFI);
         */
        async edit(cdfi: cdfis): Promise<ApiResponse<cdfis>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${cdfi.id_cdfi}`,
                    data: {
                        clave: cdfi.clave,
                        descripcion: cdfi.descripcion,
                    },
                });

                // Elimina la CDFIS del array de CDFIS de conceptStore para que la lista de
                // CDFIS disponibles se actualice en toda la página
                const indexCdfisForConceptStore = this.getConceptStore.findIndex((item: cdfis) => item.id_cdfi === cdfi.id_cdfi);
                if (indexCdfisForConceptStore !== -1) Object.assign(this.getConceptStore[indexCdfisForConceptStore], cdfi);

                const indexCdfisForCdfisStore = this.cdfis.data.findIndex((item: cdfis) => item.id_cdfi === cdfi.id_cdfi);
                if (indexCdfisForCdfisStore !== -1) Object.assign(this.cdfis.data[indexCdfisForCdfisStore], cdfi);

                this.cdfis.total = this.cdfis.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'CDFIS editada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al editar la CDFIS',
                };
            }
        },
    },
});
