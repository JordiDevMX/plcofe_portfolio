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
        async readConditions(): Promise<void> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'GET',
                    url: '/api/conceptos/condiciones',
                    params: this.filters,
                });
                this.conditions = data;
                this.isLoading = false;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async addNewCondition(nombre: string, abreviacion: string, descripcion: string): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'POST',
                    url: '/api/conceptos/condiciones',
                    data: {
                        nombre: nombre,
                        abreviacion: abreviacion,
                        descripcion: descripcion,
                    },
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear la condicion' };
            }
        },
        async deleteCondition(id: number): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'DELETE',
                    url: `/api/conceptos/condiciones/${id}`,
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al eliminar la condicion' }; // Returns a default error message
            }
        },
        async editCondition(state: { idCondicion: number; nombreCondicion: string; abreviacion: string; descripcion: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'PUT',
                    url: `/api/conceptos/condiciones/${state.idCondicion}`,
                    data: {
                        nombre: state.nombreCondicion,
                        abreviacion: state.abreviacion,
                        descripcion: state.descripcion,
                    },
                });
                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar la condicion' };
            }
        },
    },
});
