import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { categoriesData, categoriesState, categoriesFilters, categories } from '@/types/categories';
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
        async read(): Promise<any> {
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
                    error: null,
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
        async create(nombre: string): Promise<any> {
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
                    error: null,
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
        async delete(id: number): Promise<any> {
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
                    error: null,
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
        async edit(state: { idCategoria: number; nombreCategoria: string }): Promise<any> {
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
                    error: null,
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
