import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { orderStatusState, orderStatusData, orderStatusFilters, orderStatus } from '@/types/orders-status';
const { solicitudServidor } = authFunctions();

export const useOrderStatusStore = defineStore('Estados de Orden', {
    state: (): orderStatusState => ({
        orderStatus: {} as orderStatusData,
        filters: { descripcion: '' } as orderStatusFilters,
        isLoading: true,
        url: '/api/conceptos/estados-orden',
    }),
    getters: {
        getAll: (state): orderStatus[] => state.orderStatus?.data,
        getTotal: (state): number => state.orderStatus?.total,
        getPerPage: (state): number => state.orderStatus?.perPage,
        getCurrentPage: (state): number => state.orderStatus?.currentPage,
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
        this.orderStatus = response.data;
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
            error: error?.response?.data?.message || 'Error al cargar los estados de orden',
        };
    }
},
        async addNew(descripcion: string): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'POST',
            url: this.url,
            data: { descripcion },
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
            error: error?.response?.data?.message || 'Error al crear el estado de orden',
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
            error: error?.response?.data?.message || 'Error al eliminar el estado de orden',
        };
    }
},
        async edit(state: { idEstadoOrden: number; descripcionEstadoOrden: string }): Promise<any> {
    try {
        this.isLoading = true;
        const response = await solicitudServidor({
            method: 'PUT',
            url: `${this.url}/${state.idEstadoOrden}`,
            data: { descripcion: state.descripcionEstadoOrden },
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
            error: error?.response?.data?.message || 'Error al editar el estado de orden',
        };
    }
}
    },
});
