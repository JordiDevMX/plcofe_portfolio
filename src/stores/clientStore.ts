import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { clientsState, clientsData, clientsFilters, clients, ApiResponse } from '@/types/clients';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';

export const useClientStore = defineStore('clients', {
    state: (): clientsState => ({
        clients: {} as clientsData,
        filters: {
            nombre_completo: '',
            page: 1,
        } as clientsFilters,
        isLoading: true,
        url: '/api/clientes',
    }),
    getters: {
        getAll: (state): clients[] => state.clients?.data,
        getTotal: (state): number => state.clients?.total,
        getCurrentPage: (state): number => state.clients?.current_page,
        getPerPage: (state): number => state.clients?.per_page,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
        getConceptStore: (): any => {
            const conceptStore = useConceptStore();
            return conceptStore.dataConcepts.clients;
        },
    },
    actions: {
        /**
         * Obtiene la lista de clientes o el detalle de un cliente específico.
         *
         * @param id_cliente - (Opcional) ID del cliente a consultar. Si se proporciona, se obtiene el detalle de ese cliente.
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (lista de clientes paginada o cliente individual)
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Obtener la lista de clientes
         * const resultado = await clientsStore.read();
         *
         * // Obtener el detalle de un cliente
         * const resultado = await clientsStore.read(123);
         *
         * @remarks
         * Si se proporciona un id_cliente, se obtiene el detalle de ese cliente (GET /:id_cliente).
         * Si no se proporciona, se realiza una consulta GET para obtener la lista de clientes.
         */
        async read(id_cliente?: number): Promise<ApiResponse<clientsData | clients>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: id_cliente ? `${this.url}/${id_cliente}` : this.url,
                    params: !id_cliente ? { ...this.filters } : undefined,
                });

                this.clients = response;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Clientes cargados correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al cargar los clientes',
                };
            }
        },
        /**
         * Edita (actualiza) un cliente existente en el sistema.
         *
         * @param cliente - Objeto con los datos a actualizar del cliente:
         * - id_cliente: ID del cliente a modificar
         * - nombre_completo: Nombre completo del cliente
         * - telefono: Teléfono del cliente
         * - correo: Correo electrónico del cliente
         * - direccion: Dirección del cliente
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (cliente actualizado)
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Editar un cliente existente
         * const resultado = await clientsStore.edit(clienteEditado);
         *
         * @remarks
         * La función envía un PUT request a la URL de la API para actualizar el cliente con el objeto dado.
         */
        async edit(cliente: clients): Promise<ApiResponse<clients>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${cliente.id_cliente}`,
                    data: cliente,
                });

                // Envia la cliente editada al array de clientes de conceptStore para que la lista de
                // clientes disponibles se actualice en toda la pagina
                const idx = this.getConceptStore.findIndex((item: any) => item.id_cliente === cliente.id_cliente);
                if (idx !== -1) Object.assign(this.getConceptStore[idx], cliente);
                const idx2 = this.clients.data.findIndex((item: any) => item.id_cliente === cliente.id_cliente);
                if (idx2 !== -1) Object.assign(this.clients.data[idx2], cliente);

                this.clients.total = this.clients.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Cliente editado correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al editar el cliente',
                };
            }
        },
        /**
         * Crea un nuevo cliente en el sistema.
         *
         * @param cliente - Objeto con los datos del cliente a crear
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (nuevo cliente creado)
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Crear un nuevo cliente
         * const resultado = await clientsStore.addNew(nuevoCliente);
         *
         * @remarks
         * La función envía un POST request a la URL de la API para crear un nuevo cliente.
         */
        async create(cliente: clients): Promise<ApiResponse<clients>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: cliente,
                });

                this.getConceptStore.push(response);
                this.clients.data.push(response);
                this.clients.total = this.clients.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Cliente creado correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al crear el cliente',
                };
            }
        },
        /**
         * Elimina un cliente existente en el sistema.
         *
         * @param id - ID del cliente a eliminar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (cliente eliminado)
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Eliminar un cliente
         * const resultado = await clientsStore.delete(123);
         *
         * @remarks
         * La función envía un DELETE request a la URL de la API para eliminar el cliente con el ID dado.
         */
        async delete(id: number): Promise<ApiResponse<clients>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id}`,
                });

                this.getConceptStore.splice(
                    this.getConceptStore.findIndex((item: any) => item.id_cliente === id),
                    1,
                );
                this.clients.data.splice(
                    this.clients.data.findIndex((item: any) => item.id_cliente === id),
                    1,
                );
                this.clients.total = this.clients.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Cliente eliminado correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al eliminar el cliente',
                };
            }
        },
    },
});
