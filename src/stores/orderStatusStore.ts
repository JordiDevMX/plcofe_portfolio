import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { orderStatusState, orderStatusData, orderStatusFilters, orderStatus, ApiResponse } from '@/types/orders-status';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';

export const useOrderStatusStore = defineStore('Estados de Orden', {
    state: (): orderStatusState => ({
        orderStatus: {} as orderStatusData,
        filters: { descripcion: '' } as orderStatusFilters,
        isLoading: true,
        url: '/api/conceptos/estados-orden',
    }),
    getters: {
        getAll: (state): orderStatus[] => state.orderStatus?.data,
        getTotal: (state): number => state.orderStatus?.total,
        getPerPage: (state): number => state.orderStatus?.perPage,
        getCurrentPage: (state): number => state.orderStatus?.currentPage,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
        getConceptStore: (): any => {
            const conceptStore = useConceptStore();
            return conceptStore.dataConcepts.orderStatus;
        },
    },
    actions: {
        /**
         * Obtiene la lista de estados de orden
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (lista de estados de orden paginada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Obtener la lista de estados de orden
         * const resultado = await orderStatusStore.read();
         */
        async read(): Promise<ApiResponse<orderStatus>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });

                this.orderStatus = response;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Estados de orden obtenidos correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al cargar los estados de orden',
                };
            }
        },
        /**
         * Crea un nuevo estado de orden en el sistema.
         *
         * @param descripcion - Descripción del estado de orden a crear
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (nuevo estado de orden creado)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Crear un nuevo estado de orden
         * const resultado = await orderStatusStore.create('Nuevo estado de orden');
         */
        async create(descripcion: string): Promise<ApiResponse<orderStatus>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: { descripcion },
                });

                // Envia el estado de orden agregado al array de estados de orden de conceptStore para que la lista de
                // estados de orden disponibles se actualice en toda la pagina
                this.getConceptStore.push(response.resultado);
                this.orderStatus.data.push(response.resultado);
                this.orderStatus.total = this.orderStatus.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Estado de orden creado correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al crear el estado de orden',
                };
            }
        },
        /**
         * Elimina un estado de orden en el sistema.
         *
         * @param id - ID del estado de orden a eliminar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (estado de orden eliminado)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Eliminar un estado de orden
         * const resultado = await orderStatusStore.delete(id_estado_orden);
         */
        async delete(id: number): Promise<ApiResponse<orderStatus>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id}`,
                });

                // Elimina el estado de orden del array de estados de orden de conceptStore para que la lista de
                // estados de orden disponibles se actualice en toda la pagina
                this.getConceptStore.splice(
                    this.getConceptStore.findIndex((item: any) => item.id_estado_orden === id),
                    1,
                );
                this.orderStatus.data.splice(
                    this.orderStatus.data.findIndex((item: any) => item.id_estado_orden === id),
                    1,
                );
                this.orderStatus.total = this.orderStatus.data.length;
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Estado de orden eliminado correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al eliminar el estado de orden',
                };
            }
        },
        /**
         * Edita un estado de orden en el sistema.
         *
         * @param orderStatus - Objeto con los datos del estado de orden a editar:
         * - id_estado_orden: ID del estado de orden a editar
         * - descripcion: Descripción del estado de orden a editar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (estado de orden editado)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Editar un estado de orden
         * const resultado = await orderStatusStore.edit(orderStatus);
         */
        async edit(orderStatus: orderStatus): Promise<ApiResponse<orderStatus>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${orderStatus.id_estado_orden}`,
                    data: { descripcion: orderStatus.descripcion },
                });

                const indexOrderStatusForConceptStore = this.getConceptStore.findIndex(
                    (item: orderStatus) => item.id_estado_orden === orderStatus.id_estado_orden,
                );
                if (indexOrderStatusForConceptStore !== -1) this.getConceptStore[indexOrderStatusForConceptStore] = response;

                const indexOrderStatusForOrderStatusStore = this.orderStatus.data.findIndex(
                    (item: orderStatus) => item.id_estado_orden === orderStatus.id_estado_orden,
                );
                if (indexOrderStatusForOrderStatusStore !== -1) this.orderStatus.data[indexOrderStatusForOrderStatusStore] = response;

                this.orderStatus.total = this.orderStatus.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Estado de orden editado correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al editar el estado de orden',
                };
            }
        },
    },
});
