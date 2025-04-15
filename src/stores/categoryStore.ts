import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { categoriesData, categoriesState, categoriesFilters, categories } from '@/types/categories';
const { solicitudServidor } = authFunctions();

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
        this.categories = response.data;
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
            error: error?.response?.data?.message || 'Error al cargar las categorías',
        };
    }
},
        async addNew(nombre: string): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'POST',
            url: this.url,
            data: { nombre },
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
            error: error?.response?.data?.message || 'Error al agregar la categoría',
        };
    }
},
        async delete(id: number): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'DELETE',
            url: `${this.url}/${id}`,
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
            error: error?.response?.data?.message || 'Error al eliminar la categoría',
        };
    }
},
        async edit(state: { idCategoria: number; nombreCategoria: string }): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'PUT',
            url: `${this.url}/${state.idCategoria}`,
            data: { nombre: state.nombreCategoria },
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
            error: error?.response?.data?.message || 'Error al editar la categoría',
        };
    }
}
    },
});
