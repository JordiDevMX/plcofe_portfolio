import {defineStore} from 'pinia';
import authFunctions from '@/mixins/authFunction';
import {categoriesData, categoriesState, categoriesFilters, categories} from "@/types/categories"
const { solicitudServidor} = authFunctions()

export const useCategoriesStore = defineStore('catalogs', {
    state: (): categoriesState => ({
        dataCategories: {
            categories: {} as categoriesData,
        },
        filters: {nombre: ''} as categoriesFilters,
        // dataConditions: {
            // conditions: {} as conditionsData
        // }
        // dataFabricantes: {
            // fabricantes: {} as fabricantesData
        // }
        isLoading: true,
    }),
    getters: {
        getAllCategories: (state): categories[] => state.dataCategories?.categories.data,
        getCategoryName: (state): string => state.filters?.nombre,
        getIsLoading: (state): boolean => state.isLoading
    },
    actions: {
        async readCategories(): Promise<void> {
            try {
                this.isLoading = true
                const data = await solicitudServidor({
                    method: 'get',
                    url: '/api/conceptos/categorias',
                    params: this.filters,
                });
                this.dataCategories.categories = data;
                this.isLoading = false
                console.log(data);
                console.log(this.dataCategories.categories);
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
            }
        },
    }
})