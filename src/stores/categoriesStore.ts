import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { categoriesData, categoriesState, categoriesFilters, categories } from '@/types/categories';
const { solicitudServidor } = authFunctions();

export const useCategoriesStore = defineStore('catalogs', {
    state: (): categoriesState => ({
        categories: {} as categoriesData,
        filters: { nombre: '' } as categoriesFilters,
        isLoading: true,
    }),
    getters: {
        getAllCategories: (state): categories[] => state.categories?.data,
        getTotalCategories: (state): number => state.categories?.total,
        getCurrentPage: (state): number => state.categories?.current_page,
        getPerPage: (state): number => state.categories?.per_page,
        getFilters: (state): object => state.filters,
        getIsLoading: (state): boolean => state.isLoading,
        getCategoryName: (state): string => state.filters?.nombre,
    },
    actions: {
        async readCategories(): Promise<void> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'GET',
                    url: '/api/conceptos/categorias',
                    params: this.filters,
                });
                this.categories = data;
                this.isLoading = false;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async addNewCategory(nombre: string): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                // Llamada a la función solicitudServidor
                const data = await solicitudServidor({
                    method: 'POST',
                    url: '/api/conceptos/categorias', // Endpoint para crear una categoría
                    data: { nombre: nombre }, // El cuerpo de la solicitud
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear la categoría' };
            }
        },
        async deleteCategory(id: number): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'DELETE',
                    url: `/api/conceptos/categorias/${id}`,
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al eliminar la categoría' }; // Return a default error message
            }
        },
        async editCategory(state: { idCategoria: number; nombreCategoria: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/conceptos/categorias/${state.idCategoria}`,
                    data: { nombre: state.nombreCategoria },
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar la categoría' };
            }
        },
    },
});
