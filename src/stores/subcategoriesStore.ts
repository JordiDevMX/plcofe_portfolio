import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { subcategoriesData, subcategoriesState, subcategoriesFilters, subcategories } from '@/types/subcategories';
const { solicitudServidor } = authFunctions();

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
                this.subcategories = response.data;
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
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
        async addNew(idCategoria: number, nombreSubcategoria: string): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: {
                        id_categoria: idCategoria,
                        nombre: nombreSubcategoria,
                    },
                });
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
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
        async delete(idSubCategoria: number): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${idSubCategoria}`,
                });
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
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
        async edit(state: { idCategoria: number; idSubcategoria: number; nombreSubcategoria: string }): Promise<any> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${state.idSubcategoria}`,
                    data: {
                        id_categoria: state.idCategoria,
                        nombre: state.nombreSubcategoria,
                    },
                });
                this.isLoading = false;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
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
