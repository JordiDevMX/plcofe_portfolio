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
        async read(): Promise<void> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'GET',
                    url: this.url,
                    params: this.filters,
                });
                this.subcategories = response.data;
                this.isLoading = false;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async addNew(idCategoria: number, nombreSubcategoria: string): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                // Llamada a la función solicitudServidor
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url, // Endpoint para crear una categoría
                    data: {
                        id_categoria: idCategoria,
                        nombre: nombreSubcategoria,
                    }, // El cuerpo de la solicitud
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear la subcategoría' };
            }
        },
        async delete(idSubCategoria: number): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${idSubCategoria}`,
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al eliminar la subcategoría' }; // Returns a default error message
            }
        },
        async edit(state: { idCategoria: number; idSubcategoria: number; nombreSubcategoria: string }): Promise<{ message: string }> {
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
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar la subcategoría' };
            }
        },
    },
});
