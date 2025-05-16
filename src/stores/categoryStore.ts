import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { categoriesData, categoriesState, categoriesFilters, categories, ApiResponse } from '@/types/categories';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';

export const useCategoriesStore = defineStore('categories', {
    state: (): categoriesState => ({
        categories: {} as categoriesData,
        filters: {
            nombre: '',
            page: 1,
        } as categoriesFilters,
        isLoading: true,
        url: '/api/conceptos/categorias',
    }),
    getters: {
        getAll: (state): categories[] => state.categories?.data,
        getTotal: (state): number => state.categories?.total,
        getCurrentPage: (state): number => state.categories?.current_page,
        getPerPage: (state): number => state.categories?.per_page,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
        getConceptStore: (): any => {
            const conceptStore = useConceptStore();
            return conceptStore.dataConcepts.category;
        },
    },
    actions: {
        /**
         * Obtiene la lista de categorías o el detalle de una categoría específica.
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (lista de categorías paginada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Obtener la lista de categorías
         * const resultado = await categoriesStore.read();
         */
        async read(): Promise<ApiResponse<categoriesData | categories>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });

                this.categories = response;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: 'Categorías cargadas correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al cargar las categorías',
                };
            }
        },

        /**
         * Crea una nueva categoría en el sistema.
         *
         * @param nombre - Nombre de la categoría a crear
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (nueva categoría creada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Crear una nueva categoría
         * const resultado = await categoriesStore.create('Nueva categoría');
         */
        async create(nombre: string): Promise<ApiResponse<categoriesData | categories>> {
            if (!nombre) {
                throw new Error('El nombre no fue recibido');
            }
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: { nombre },
                });

                // Envia la categoria agregada al array de categorias de conceptStore para que la lista de
                // categorias disponibles se actualice en toda la pagina
                const conceptStore = this.getConceptStore;
                conceptStore.push(response.resultado);
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.data.message || 'Categoría creada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al agregar la categoría',
                };
            }
        },

        /**
         * Elimina una categoría existente en el sistema.
         *
         * @param id - ID de la categoría a eliminar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (categoría eliminada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Eliminar una categoría
         * const resultado = await categoriesStore.delete(123);
         */
        async delete(id: number): Promise<ApiResponse<categories>> {
            if (!id) {
                throw new Error('El id no fue recibido');
            }

            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id}`,
                });

                // Elimina la categoria del array de categorias de conceptStore para que la lista de
                // categorias disponibles se actualice en toda la pagina
                this.isLoading = false;
                const conceptStore = this.getConceptStore;
                conceptStore.splice(
                    conceptStore.findIndex((item: any) => item.id_categoria === id),
                    1,
                );

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.data.message || 'Categoría eliminada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al eliminar la categoría',
                };
            }
        },

        /**
         * Edita (actualiza) una categoría existente en el sistema.
         *
         * @param state - Objeto con los datos de la categoría a editar:
         *   - idCategoria: ID de la categoría a modificar
         *   - nombreCategoria: Nuevo nombre de la categoría
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (categoría actualizada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Editar una categoría existente
         * const resultado = await categoriesStore.edit({ idCategoria: 123, nombreCategoria: 'Nuevo nombre' });
         */
        async edit(state: { idCategoria: number; nombreCategoria: string }): Promise<ApiResponse<categories>> {
            if (!state.idCategoria || !state.nombreCategoria) {
                throw new Error('idCategoria y nombreCategoria no fueron recibidos');
            }
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${state.idCategoria}`,
                    data: { nombre: state.nombreCategoria },
                });
                // Envia la categoria editada al array de categorias de conceptStore para que la lista de
                // categorias disponibles se actualice en toda la pagina
                const conceptStore = this.getConceptStore;
                conceptStore[conceptStore.findIndex((item: any) => item.id_categoria === state.idCategoria)].nombre = state.nombreCategoria;

                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.data.message || 'Categoría editada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al editar la categoría',
                };
            }
        },
    },
});
