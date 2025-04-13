import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { conditionsData, conditionsState, conditionsFilters, conditions } from '@/types/conditions';
const { solicitudServidor } = authFunctions();

export const useConditionsStore = defineStore('conditions', {
    state: (): conditionsState => ({
        conditions: {} as conditionsData,
        filters: {
            nombre: '',
            abreviacion: '',
            descripcion: '',
            page: 1,
            perPage: 10,
        } as conditionsFilters,
        isLoading: true,
        url: '/api/conceptos/condiciones',
    }),
    getters: {
        getAll: (state): conditions[] => state.conditions?.data,
        getTotal: (state): number => state.conditions?.total,
        getCurrentPage: (state): number => state.conditions?.currentPage,
        getPerPage: (state): number => state.conditions?.perPage,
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
                this.conditions = response.data;
                this.isLoading = false;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async addNew(nombre: string, abreviacion: string, descripcion: string): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: {
                        nombre: nombre,
                        abreviacion: abreviacion,
                        descripcion: descripcion,
                    },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear la condicion' };
            }
        },
        async delete(id: number): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${id}`,
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al eliminar la condicion' }; // Returns a default error message
            }
        },
        async edit(state: { idCondicion: number; nombreCondicion: string; abreviacion: string; descripcion: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${state.idCondicion}`,
                    data: {
                        nombre: state.nombreCondicion,
                        abreviacion: state.abreviacion,
                        descripcion: state.descripcion,
                    },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar la condicion' };
            }
        },
    },
});
