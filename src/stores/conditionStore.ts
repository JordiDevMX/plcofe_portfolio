import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { conditionsData, conditionsState, conditionsFilters, conditions, ApiResponse } from '@/types/conditions';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';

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
        getConceptStore: (): any => {
            const conceptStore = useConceptStore();
            return conceptStore.dataConcepts.condition;
        },
    },
    actions: {
        /**
         * Obtiene la lista de condiciones
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (lista de condiciones paginada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Obtener la lista de condiciones
         * const resultado = await conditionsStore.read();
         */
        async read(): Promise<ApiResponse<conditions>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });

                this.conditions = response;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Condiciones obtenidas correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);

                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.error || 'Error al cargar las condiciones',
                };
            }
        },

        /**
         * Crea una nueva condición en el sistema.
         *
         * @param condicion - Objeto con los datos de la condición a crear
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (nueva condición creada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Crear una nueva condición
         * const resultado = await conditionsStore.create('Nueva condición');
         */
        async create(condicion: conditions): Promise<ApiResponse<conditions>> {
            if (!condicion.nombre || !condicion.abreviacion || !condicion.descripcion) {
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
                        nombre: condicion.nombre,
                        abreviacion: condicion.abreviacion,
                        descripcion: condicion.descripcion,
                    },
                });

                // Envia la condición agregada al array de condiciones de conceptStore para que la lista de
                // condiciones disponibles se actualice en toda la página
                this.getConceptStore.push(response.resultado);
                this.conditions.data.push(response.resultado);
                this.conditions.total = this.conditions.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Condición agregada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.error || 'Error al crear la condición',
                };
            }
        },

        /**
         * Elimina una condición existente en el sistema.
         *
         * @param id_condicion - ID de la condición a eliminar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (condición eliminada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Eliminar una condición
         * const resultado = await conditionsStore.delete(id_condicion);
         */
        async delete(id_condicion: number): Promise<ApiResponse<conditions>> {
            if (!id_condicion) {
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
                    url: `${this.url}/${id_condicion}`,
                });

                // Elimina la condición del array de condiciones de conceptStore para que la lista de
                // condiciones disponibles se actualice en toda la página
                this.getConceptStore.splice(
                    this.getConceptStore.findIndex((item: any) => item.id_condicion === id_condicion),
                    1,
                );
                this.conditions.data.splice(
                    this.conditions.data.findIndex((item: any) => item.id_condicion === id_condicion),
                    1,
                );
                this.conditions.total = this.conditions.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Condición eliminada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.error || 'Error al eliminar la condición',
                };
            }
        },

        /**
         * Edita (actualiza) una condición existente en el sistema.
         *
         * @param condicion - Objeto con los datos de la condición a editar:
         *   - id_condicion: ID de la condición a modificar
         *   - nombre: Nuevo nombre de la condición
         *   - abreviacion: Nueva abreviación de la condición
         *   - descripcion: Nueva descripción de la condición
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (condición actualizada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Editar una condición existente
         * const resultado = await conditionsStore.edit(condicion);
         */
        async edit(condicion: conditions): Promise<ApiResponse<conditions>> {
            if (!condicion.id_condicion || !condicion.nombre || !condicion.abreviacion || !condicion.descripcion) {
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
                    url: `${this.url}/${condicion.id_condicion}`,
                    data: {
                        nombre: condicion.nombre,
                        abreviacion: condicion.abreviacion,
                        descripcion: condicion.descripcion,
                    },
                });

                // Envia la condición editada al array de condiciones de conceptStore para que la lista de
                // condiciones disponibles se actualice en toda la página
                const indexConditionForConceptStore = this.getConceptStore.findIndex((item: any) => item.id_condicion === condicion.id_condicion);
                if (indexConditionForConceptStore !== -1) Object.assign(this.getConceptStore[indexConditionForConceptStore], condicion);
                
                const indexConditionForConditionStore = this.conditions.data.findIndex((item: any) => item.id_condicion === condicion.id_condicion);
                if (indexConditionForConditionStore !== -1) Object.assign(this.conditions.data[indexConditionForConditionStore], condicion);

                this.conditions.total = this.conditions.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Condición editada correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.error || 'Error al editar la condición',
                };
            }
        },
    },
});
