import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { cdfisData, cdfisState, cdfisFilters, cdfis } from '@/types/cdfis';
const { solicitudServidor } = authFunctions();

export const useCdfisStore = defineStore('cdfis', {
    state: (): cdfisState => ({
        cdfis: {} as cdfisData,
        filters: {
            clave: '',
            descripcion: '',
            page: 1,
            perPage: 10,
        } as cdfisFilters,
        isLoading: true,
        url: '/api/conceptos/cdfis',
    }),
    getters: {
        getAll: (state): cdfis[] => state.cdfis?.data,
        getTotal: (state): number => state.cdfis?.total,
        getCurrentPage: (state): number => state.cdfis?.currentPage,
        getPerPage: (state): number => state.cdfis?.perPage,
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
                this.cdfis = response.data;
                this.isLoading = false;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
        async addNew(clave: string, descripcion: string): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'POST',
                    url: this.url,
                    data: {
                        clave: clave,
                        descripcion: descripcion,
                    },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ha ocurrido un error: ${error}`);
                this.isLoading = false;
                return { message: 'Error al crear la CDFIS' };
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
                return { message: 'Error al eliminar la CDFIS' }; // Returns a default error message
            }
        },
        async edit(state: { idCdfis: number; clave: string; descripcion: string }): Promise<{ message: string }> {
            try {
                this.isLoading = true;
                const response = await solicitudServidor({
                    method: 'PUT',
                    url: `${this.url}/${state.idCdfis}`,
                    data: {
                        clave: state.clave,
                        descripcion: state.descripcion,
                    },
                });
                this.isLoading = false;
                return response.data;
            } catch (error) {
                console.error(`Ah ocurrido un error: ${error}`);
                return { message: 'Error al editar la CDFIS' };
            }
        },
    },
});
