import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { orderTypesState, orderTypesData, orderTypesFilters, orderTypes, ApiResponse } from '@/types/order-types';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';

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
        getConceptStore: (): any => {
            const conceptStore = useConceptStore();
            return conceptStore.dataConcepts.order_type;
        },
    },
    actions: {
        /**
         * Obtiene la lista de tipos de orden
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (lista de tipos de orden paginada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Obtener la lista de tipos de ordenes
         * const resultado = await orderTypesStore.read();
         */
        async read(): Promise<ApiResponse<orderTypes>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });

                this.orderTypes = response;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Tipos de orden obtenidos correctamente',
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
        /**
         * Crea un nuevo tipo de orden
         *
         * @param nombre - Nombre del tipo de orden
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (tipo de orden creado)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Crear un nuevo tipo de orden
         * const resultado = await orderTypesStore.create('Nuevo tipo de orden');
         */
        async create(nombre: string): Promise<ApiResponse<orderTypes>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: { nombre },
                });

                // Envia el tipo de orden agregado al array de tipos de ordenes de conceptStore para que la lista de
                // tipos de ordenes disponibles se actualice en toda la página
                this.getConceptStore.push(response.resultado);
                this.orderTypes.data.push(response.resultado);
                this.orderTypes.total = this.orderTypes.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Tipo de orden creado correctamente',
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
        /**
         * Elimina un tipo de orden
         *
         * @param id - ID del tipo de orden a eliminar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (tipo de orden eliminado)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Eliminar un tipo de orden
         * const resultado = await orderTypesStore.delete(1);
         */
        async delete(id: number): Promise<ApiResponse<orderTypes>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id}`,
                });

                // Envia el tipo de orden eliminado al array de tipos de ordenes de conceptStore para que la lista de
                // tipos de ordenes disponibles se actualice en toda la página
                this.getConceptStore.splice(
                    this.getConceptStore.findIndex((item: any) => item.id_tipo_orden === id),
                    1,
                );
                this.orderTypes.data.splice(
                    this.orderTypes.data.findIndex((item: any) => item.id_tipo_orden === id),
                    1,
                );
                this.orderTypes.total = this.orderTypes.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Tipo de orden eliminado correctamente',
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
        /**
         * Edita un tipo de orden
         *
         * @param orderType - Objeto con los datos del tipo de orden a editar:
         * - id_tipo_orden: ID del tipo de orden a editar
         * - nombre: Nombre del tipo de orden a editar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (tipo de orden editado)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Editar un tipo de orden
         * const resultado = await orderTypesStore.edit(orderType);
         */
        async edit(orderType: orderTypes): Promise<ApiResponse<orderTypes>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/conceptos/tipos-orden/${orderType.id_tipo_orden}`,
                    data: { nombre: orderType.nombre },
                });

                // Envia el tipo de orden editado al array de tipos de ordenes de orderTypeStore para que la lista de
                // tipos de ordenes disponibles se actualice en toda la pagina
                const indexOrderTypeForConceptStore = this.getConceptStore.findIndex((item: orderTypes) => item.id_tipo_orden === orderType.id_tipo_orden);
                if (indexOrderTypeForConceptStore !== -1) Object.assign(this.getConceptStore[indexOrderTypeForConceptStore], orderType);
                const indexOrderTypeForOrderTypeStore = this.orderTypes.data.findIndex((item: orderTypes) => item.id_tipo_orden === orderType.id_tipo_orden);
                if (indexOrderTypeForOrderTypeStore !== -1) Object.assign(this.orderTypes.data[indexOrderTypeForOrderTypeStore], orderType);
                this.orderTypes.total = this.orderTypes.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Tipo de orden editado correctamente',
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
