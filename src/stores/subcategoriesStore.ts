import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { subcategoriesData, subcategoriesState, subcategoriesFilters, subcategories, ApiResponse } from '@/types/subcategories';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';

export const useSubcategoriesStore = defineStore('subcategories', {
    state: (): subcategoriesState => ({
        subcategories: {} as subcategoriesData,
        filters: { nombre: '' } as subcategoriesFilters,
        isLoading: true,
        url: '/api/conceptos/subcategorias',
    }),
    getters: {
        getAll: (state): subcategories[] => state.subcategories?.data,
        getTotal: (state): number => state.subcategories?.total,
        getCurrentPage: (state): number => state.subcategories?.current_page,
        getPerPage: (state): number => state.subcategories?.per_page,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
        getConceptStore: (): any => {
            const conceptStore = useConceptStore();
            return conceptStore.dataConcepts.subcategory;
        },
    },
    actions: {
        /**
         * Obtiene la lista de subcategorias
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (lista de subcategorias paginada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Obtener la lista de subcategorias
         * const resultado = await subcategoriesStore.read();
         */
        async read(): Promise<ApiResponse<subcategories>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });

                this.subcategories = response;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Subcategorias cargadas correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al cargar las subcategorías',
                };
            }
        },
        /**
         * Crea una nueva subcategoria en el sistema.
         *
         * @param id_categoria - ID de la categoria a la que pertenece la subcategoria
         * @param nombre - Nombre de la subcategoria a crear
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (nueva subcategoria creada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Crear una nueva subcategoria
         * const resultado = await subcategoriesStore.create(id_categoria, 'Nueva subcategoria');
         */
        async create(id_categoria: number, nombre: string): Promise<ApiResponse<subcategories>> {
            if (!id_categoria || !nombre) {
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
                    data: {
                        id_categoria: id_categoria,
                        nombre: nombre,
                    },
                });

                // Envía la subcategoria agregada al array de subcategorias de conceptStore para que la lista de
                // subcategorias disponibles se actualice en toda la página
                this.getConceptStore.push(response.resultado);
                this.subcategories.data.push(response.resultado);
                this.subcategories.total = this.subcategories.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Subcategoria agregada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al crear la subcategoría',
                };
            }
        },
        /**
         * Elimina una subcategoria del sistema.
         *
         * @param id_subcategoria - ID de la subcategoria a eliminar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (subcategoria eliminada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Eliminar una subcategoria
         * const resultado = await subcategoriesStore.delete(id_subcategoria);
         */
        async delete(id_subcategoria: number): Promise<ApiResponse<subcategories>> {
            if (!id_subcategoria) {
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
                    url: `${this.url}/${id_subcategoria}`,
                });

                // Elimina la subcategoria del array de subcategorias de conceptStore para que la lista de
                // subcategorias disponibles se actualice en toda la página
                this.getConceptStore.splice(
                    this.getConceptStore.findIndex((item: any) => item.id_subcategoria === id_subcategoria),
                    1,
                );
                this.subcategories.data.splice(
                    this.subcategories.data.findIndex((item: any) => item.id_subcategoria === id_subcategoria),
                    1,
                );
                this.subcategories.total = this.subcategories.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Subcategoria eliminada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al eliminar la subcategoría',
                };
            }
        },
        /**
         * Edita una subcategoria en el sistema.
         *
         * @param subcategoria - Objeto que contiene los datos de la subcategoria a editar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (subcategoria editada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Editar una subcategoria
         * const resultado = await subcategoriesStore.edit(subcategoria);
         */
        async edit(subcategoria: subcategories): Promise<ApiResponse<subcategories>> {
            if (!subcategoria.id_categoria || !subcategoria.id_subcategoria || !subcategoria.nombre) {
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
                    url: `${this.url}/${subcategoria.id_subcategoria}`,
                    data: {
                        id_categoria: subcategoria.id_categoria,
                        nombre: subcategoria.nombre,
                    },
                });

                // Envia la subcategoria editada al array de subcategorias de conceptStore para que la lista de
                // subcategorias disponibles se actualice en toda la página
                const indexSubcategoryForConceptStore = this.getConceptStore.findIndex(
                    (item: subcategories) => item.id_subcategoria === subcategoria.id_subcategoria,
                );
                if (indexSubcategoryForConceptStore !== -1) Object.assign(this.getConceptStore[indexSubcategoryForConceptStore], subcategoria);

                const indexSubcategoryForSubcategoriesStore = this.subcategories.data.findIndex(
                    (item: subcategories) => item.id_subcategoria === subcategoria.id_subcategoria,
                );
                if (indexSubcategoryForSubcategoriesStore !== -1) Object.assign(this.subcategories.data[indexSubcategoryForSubcategoriesStore], subcategoria);

                this.subcategories.total = this.subcategories.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Subcategoria editada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al editar la subcategoría',
                };
            }
        },
    },
});
