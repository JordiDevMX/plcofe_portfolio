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
        async read(): Promise<void> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });
                this.categories = data;
                this.isLoading = false;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async addNew(nombre: string): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                // Llamada a la función solicitudServidor
                const data = await solicitudServidor({
                    method: 'POST',
                    url: this.url, // Endpoint para crear una categoría
                    data: { nombre: nombre }, // El cuerpo de la solicitud
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear la categoría' };
                return { message: 'Error al crear la categoría' };
            }
        },
        async delete(id: number): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id}`,
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al eliminar la categoría' }; // Returns a default error message
            }
        },
        async edit(state: { idCategoria: number; nombreCategoria: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${state.idCategoria}`,
                    data: { nombre: state.nombreCategoria },
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar la categoría' };
                return { message: 'Error al editar la categoría' };
            }
        },
    },
});
