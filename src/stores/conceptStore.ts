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
        async readAllConcepts(): Promise<void> {
            const modalStore = useModalStore();
            try {
                const data = await solicitudServidor({
                    method: 'get',
                    url: '/api/conceptos',
                });
                modalStore.showHideDialog('hide');

                this.dataConcepts.serie = data.series || [];
                this.dataConcepts.manufacturer = data.fabricantes || [];
                this.dataConcepts.category = data.categorias || [];
                this.dataConcepts.subcategory = data.subcategorias || [];
                this.dataConcepts.condition = data.condiciones || [];
                this.dataConcepts.order_type = data.tipos_orden || [];
                this.dataConcepts.bank_accounts = data.bank_accounts || [];
                this.dataConcepts.companies = data.companies || [];
                this.dataConcepts.languages = data.languages || [];
                this.dataConcepts.couriers = data.couriers || [];
            } catch (error: any) {
                console.error('Error al obtener fabricantes:', error?.response?.data || error.message || 'Error desconocido');
                modalStore.showHideDialog('hide');
            }
        },
    },
});
