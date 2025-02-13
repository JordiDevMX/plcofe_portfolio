import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';
import { Categoria, ConceptState, Condicion, Fabricante, Serie, Subcategoria } from '@/types/concept';

const { solicitudServidor } = authFunctions();

export const useConceptStore = defineStore('conceptos', {
    state: (): ConceptState => ({
        dataConceps: {
            serie: [],             
            manufacturer: [],       
            category: [],           
            subcategory: [],        
            condition: [],
            type: [],          
        },
    }),
    getters: {
        getAllSeries: (state) => state.dataConceps.serie,
        getAllManufacturers: (state) => state.dataConceps.manufacturer,
        getAllCategories: (state) => state.dataConceps.category,
        getAllSubcategories: (state) => state.dataConceps.subcategory,
        getAllConditions: (state) => state.dataConceps.condition,
        getAllTypes: (state) => state.dataConceps.type,
    },
    actions: {
        async readManufacturer(): Promise<void> {
            const modalStore = useModalStore();
            try {
                const data = await solicitudServidor({ 
                    method: 'get', 
                    url: '/api/conceptos',
                });
                modalStore.showHideDialog('hide');

                this.dataConceps.serie = data.series || [];
                this.dataConceps.manufacturer = data.fabricantes || [];
                this.dataConceps.category = data.categorias || [];
                this.dataConceps.subcategory = data.subcategorias || [];
                this.dataConceps.condition = data.condiciones || [];
                this.dataConceps.type = data.tipos_orden || [];
                console.log("data", data)

            } catch (error: any) {
                console.error('Error al obtener fabricantes:', error?.response?.data || error.message);
                modalStore.showHideDialog('hide');
            }
        }    
    },
});
