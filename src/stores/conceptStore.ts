import { defineStore } from 'pinia';
import {
    ConceptState,
    Serie,
    Fabricante,
    Categoria,
    Subcategoria,
    Condicion,
    TiposDeOrden,
    CuentaBancaria,
    Empresa,
    Idioma,
    Cdfis,
    Paqueteria,
    OrderStatus,
    Clientes,
} from '@/types/concept';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';
import { ApiResponse } from '@/types/concept';
const { solicitudServidor } = authFunctions();

export const useConceptStore = defineStore('concept', {
    state: (): ConceptState => ({
        dataConcepts: {
            serie: [] as Serie[],
            manufacturer: [] as Fabricante[],
            category: [] as Categoria[],
            subcategory: [] as Subcategoria[],
            condition: [] as Condicion[],
            order_type: [] as TiposDeOrden[],
            bank_accounts: [] as CuentaBancaria[],
            companies: [] as Empresa[],
            languages: [] as Idioma[],
            cdfis: [] as Cdfis[],
            orderStatus: [] as OrderStatus[],
            clients: [] as Clientes[],
            couriers: [] as Paqueteria[],
        },
    }),
    getters: {
        getSeries: (state): Serie[] => state.dataConcepts.serie,
        getManufacturers: (state): Fabricante[] => state.dataConcepts.manufacturer,
        getCategories: (state): Categoria[] => state.dataConcepts.category,
        getSubcategories: (state): Subcategoria[] => state.dataConcepts.subcategory,
        getConditions: (state): Condicion[] => state.dataConcepts.condition,
        getOrderTypes: (state): TiposDeOrden[] => state.dataConcepts.order_type,
        getBankAccounts: (state): CuentaBancaria[] => state.dataConcepts.bank_accounts,
        getCompanies: (state): Empresa[] => state.dataConcepts.companies,
        getLanguages: (state): Idioma[] => state.dataConcepts.languages,
        getCouriers: (state): Paqueteria[] => state.dataConcepts.couriers,
        getCdfis: (state): Cdfis[] => state.dataConcepts.cdfis,
        getClients: (state): Clientes[] => state.dataConcepts.clients,
    },
    actions: {
        async readAllConcepts(): Promise<ApiResponse<any>> {
            const modalStore = useModalStore();
            //TODO: cambiar por redis en BACKEND
            if (this.dataConcepts.languages.length > 0)
                return { ok: true, status: 200, data: null, error: null, message: 'Conceptos ya cargados anteriormente' };
            try {
                const response = await solicitudServidor({
                    method: 'get',
                    url: '/api/conceptos',
                });
                modalStore.showHideDialog('hide');
                this.dataConcepts.serie = response.series || [];
                this.dataConcepts.manufacturer = response.fabricantes || [];
                this.dataConcepts.category = response.categorias || [];
                this.dataConcepts.subcategory = response.subcategorias || [];
                this.dataConcepts.condition = response.condiciones || [];
                this.dataConcepts.order_type = response.tipos_orden || [];
                this.dataConcepts.bank_accounts = response.cuentas || [];
                this.dataConcepts.companies = response.empresas || [];
                this.dataConcepts.languages = response.idiomas || [];
                this.dataConcepts.couriers = response.paqueterias || [];
                this.dataConcepts.cdfis = response.cdfis || [];
                this.dataConcepts.orderStatus = response.estados_orden || [];
                this.dataConcepts.clients = response.clientes || [];

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    message: response.message || 'Conceptos obtenidos correctamente',
                };
            } catch (error: any) {
                console.error('Error al obtener fabricantes:', error?.response?.data || 'Error desconocido');
                modalStore.showHideDialog('hide');
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al obtener los conceptos',
                };
            }
        },
    },
});
