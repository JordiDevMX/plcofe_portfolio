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
    Paqueteria,
} from '@/types/concept';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';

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
    },
    actions: {
        async readAllConcepts(): Promise<any> {
            const modalStore = useModalStore();
            try {
                const response = await solicitudServidor({
                    method: 'get',
                    url: '/api/conceptos',
                });
                modalStore.showHideDialog('hide');
                this.dataConcepts.serie = response.data.series || [];
                this.dataConcepts.manufacturer = response.data.fabricantes || [];
                this.dataConcepts.category = response.data.categorias || [];
                this.dataConcepts.subcategory = response.data.subcategorias || [];
                this.dataConcepts.condition = response.data.condiciones || [];
                this.dataConcepts.order_type = response.data.tipos_orden || [];
                this.dataConcepts.bank_accounts = response.data.cuentas || [];
                this.dataConcepts.companies = response.data.empresas || [];
                this.dataConcepts.languages = response.data.idiomas || [];
                this.dataConcepts.couriers = response.data.paqueterias || [];
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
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
