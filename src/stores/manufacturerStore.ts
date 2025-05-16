import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { manufacturersState, manufacturersData, manufacturersFilters, manufacturers, ApiResponse } from '@/types/manufacturers';
const { solicitudServidor } = authFunctions();
import { useConceptStore } from './conceptStore';

export const useManufacturersStore = defineStore('fabricantes', {
    state: (): manufacturersState => ({
        manufacturers: {} as manufacturersData,
        filters: { nombre: '' } as manufacturersFilters,
        isLoading: true,
        url: '/api/conceptos/fabricantes',
    }),
    getters: {
        getAll: (state): manufacturers[] => state.manufacturers?.data,
        getTotal: (state): number => state.manufacturers?.total,
        getPerPage: (state): number => state.manufacturers?.perPage,
        getCurrentPage: (state): number => state.manufacturers?.currentPage,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
        getConceptStore: (): any => {
            const conceptStore = useConceptStore();
            return conceptStore.dataConcepts.manufacturer;
        },
    },
    actions: {
        /**
         * Obtiene la lista de fabricantes
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (lista de fabricantes paginada)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Obtener la lista de fabricantes
         * const resultado = await manufacturersStore.read();
         */
        async read(): Promise<ApiResponse<manufacturers>> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });

                this.manufacturers = response;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Fabricantes cargados correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al cargar los fabricantes',
                };
            }
        },
        /**
         * Crea un nuevo fabricante en el sistema.
         *
         * @param nombre - Nombre del fabricante a crear
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (nuevo fabricante creado)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Crear un nuevo fabricante
         * const resultado = await manufacturersStore.create('Nuevo fabricante');
         */
        async create(nombre: string): Promise<ApiResponse<manufacturers>> {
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

                // Envia el fabricante agregado al array de fabricantes de conceptStore para que la lista de
                // fabricantes disponibles se actualice en toda la página
                // const conceptStore = this.getConceptStore;
                this.getConceptStore.push(response.resultado);
                this.manufacturers.data.push(response.resultado);
                this.manufacturers.total = this.manufacturers.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Fabricante creado correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al crear el fabricante',
                };
            }
        },
        /**
         * Elimina un fabricante existente en el sistema.
         *
         * @param id_fabricante - ID del fabricante a eliminar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (fabricante eliminado)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Eliminar un fabricante
         * const resultado = await manufacturersStore.delete(id_fabricante);
         */
        async delete(id_fabricante: number): Promise<ApiResponse<manufacturers>> {
            if (!id_fabricante) {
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
                    url: `${this.url}/${id_fabricante}`,
                });

                // Elimina el fabricante del array de fabricantes de conceptStore para que la lista de
                // fabricantes disponibles se actualice en toda la página
                this.getConceptStore.splice(
                    this.getConceptStore.findIndex((item: any) => item.id_fabricante === id_fabricante),
                    1,
                );
                this.manufacturers.data.splice(
                    this.manufacturers.data.findIndex((item: any) => item.id_fabricante === id_fabricante),
                    1,
                );
                this.manufacturers.total = this.manufacturers.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Fabricante eliminado correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al eliminar el fabricante',
                };
            }
        },
        /**
         * Edita un fabricante existente en el sistema.
         *
         * @param manufacturer - Objeto que contiene el ID del fabricante y el nombre a editar
         *
         * @returns Un objeto con la siguiente estructura:
         *   - ok: true si la operación fue exitosa, false si hubo error
         *   - status: Código de estado HTTP de la respuesta
         *   - data: Contenido de la respuesta de la API (fabricante editado)
         *   - message: Mensaje de éxito
         *   - error: Mensaje de error en caso de fallo
         *
         * @throws Lanza un error con información detallada si la operación falla
         *
         * @example
         * // Editar un fabricante
         * const resultado = await manufacturersStore.edit(Objeto Fabricante);
         */
        async edit(manufacturer: manufacturers): Promise<ApiResponse<manufacturers>> {
            if (!manufacturer.id_fabricante || !manufacturer.nombre) {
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
                    url: `${this.url}/${manufacturer.id_fabricante}`,
                    data: { nombre: manufacturer.nombre },
                });

                // Envia el fabricante editado al array de fabricantes de conceptStore para que la lista de
                // fabricantes disponibles se actualice en toda la página
                const indexManufacturerForConceptStore = this.getConceptStore.findIndex(
                    (item: manufacturers) => item.id_fabricante === manufacturer.id_fabricante,
                );
                if (indexManufacturerForConceptStore !== -1) Object.assign(this.getConceptStore[indexManufacturerForConceptStore], manufacturer);

                const indexManufacturerForManufacturerStore = this.manufacturers.data.findIndex(
                    (item: manufacturers) => item.id_fabricante === manufacturer.id_fabricante,
                );
                if (indexManufacturerForManufacturerStore !== -1) Object.assign(this.manufacturers.data[indexManufacturerForManufacturerStore], manufacturer);

                this.manufacturers.total = this.manufacturers.data.length;
                this.isLoading = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Fabricante editado correctamente',
                };
            } catch (error: any) {
                this.isLoading = false;
                console.error(`Ah ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al editar el fabricante',
                };
            }
        },
    },
});
