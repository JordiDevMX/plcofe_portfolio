import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { categoriesData, categoriesState, categoriesFilters, categories, ApiResponse } from '@/types/categories';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';
import { Categoria } from '@/types/concept';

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
         * Obtiene la lista de categorías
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
        async read(): Promise<ApiResponse<categories>> {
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
                    message: response.message || 'Categorías cargadas correctamente',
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
                    url: this.url,
                    data: { nombre },
                });

                // Envia la categoria agregada al array de categorias de conceptStore para que la lista de
                // categorias disponibles se actualice en toda la pagina
                this.getConceptStore.push(response.resultado);
                this.categories.data.push(response.resultado);
                this.categories.total = this.categories.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Categoría creada correctamente',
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
         * @param id_categoria - ID de la categoría a eliminar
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
         * const resultado = await categoriesStore.delete(categoria.id_categoria);
         */
        async delete(id_categoria: number): Promise<ApiResponse<categories>> {
            if (!id_categoria) {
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
                    url: `${this.url}/${id_categoria}`,
                });

                // Elimina la categoria del array de categorias de conceptStore para que la lista de
                // categorias disponibles se actualice en toda la pagina
                this.getConceptStore.splice(
                    this.getConceptStore.findIndex((item: any) => item.id_categoria === id_categoria),
                    1,
                );
                this.categories.data.splice(
                    this.categories.data.findIndex((item: any) => item.id_categoria === id_categoria),
                    1,
                );
                this.categories.total = this.categories.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Categoría eliminada correctamente',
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
         * @param categoria - Objeto con los datos de la categoría a editar:
         *   - id_categoria: ID de la categoría a modificar
         *   - nombre: Nuevo nombre de la categoría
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
         * const resultado = await categoriesStore.edit(categoria);
         */
        async edit(categoria: Categoria): Promise<ApiResponse<categories>> {
            if (!categoria.id_categoria || !categoria.nombre) {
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
                    url: `${this.url}/${categoria.id_categoria}`,
                    data: { nombre: categoria.nombre },
                });

                // Envia la categoria editada al array de categorias de conceptStore para que la lista de
                // categorias disponibles se actualice en toda la pagina
                const indexCategoryForConceptStore = this.getConceptStore.findIndex((item: categories) => item.id_categoria === categoria.id_categoria);
                if (indexCategoryForConceptStore !== -1) Object.assign(this.getConceptStore[indexCategoryForConceptStore], categoria);

                const indexCategoryForCategoryStore = this.categories.data.findIndex((item: categories) => item.id_categoria === categoria.id_categoria);
                if (indexCategoryForCategoryStore !== -1) Object.assign(this.categories.data[indexCategoryForCategoryStore], categoria);

                this.categories.total = this.categories.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Categoría editada correctamente',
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
