import { defineStore } from "pinia";
import authFunctions from "@/mixins/authFunction";
import { conditionsData, conditionsState, conditionsFilters, conditions } from "@/types/conditions";
const { solicitudServidor} = authFunctions()

export const useConditionsStore = defineStore('conditions', {
    state: (): conditionsState => ({
        conditions: {} as conditionsData,
        filters: {
            nombre: '',
            descripcion: '',
            page: 1,
            perPage: 10
        } as conditionsFilters,
        isLoading: true,
    }),
    getters: {
        
    },
    actions: {
        async readConditions(): Promise<void>{
            try {
                this.isLoading = true
                const data = await solicitudServidor({
                    method: 'GET',
                    url: '/api/conceptos/condiciones',
                    params: this
                })
            } catch (error) {
                
            }
        }
    }
})
