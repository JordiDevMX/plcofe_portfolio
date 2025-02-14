import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { conditionsData, conditionsState, conditionsFilters, conditions } from '@/types/conditions';
const { solicitudServidor } = authFunctions();

export const useConditionsStore = defineStore('conditions', {
    state: (): conditionsState => ({
        conditions: {} as conditionsData,
        filters: {
            nombre: '',
            descripcion: '',
            page: 1,
            perPage: 10,
        } as conditionsFilters,
        isLoading: true,
    }),
    getters: {
        getAll: (state): conditions[] => state.conditions?.data,
        getTotal: (state): number => state.conditions?.total,
        getCurrentPage: (state): number => state.conditions?.currentPage,
        getPerPage: (state): number => state.conditions?.perPage,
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
                this.conditions = data;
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
