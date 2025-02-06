import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';
import { ordersData, ordersFilters, OrderState } from '@/types/orders';
const { solicitudServidor } = authFunctions();

export const useOrdersStore = defineStore('orders', {
    state: (): OrderState => ({
        dataOrders: {
            orders: {} as ordersData,
        },
        filters: {
            per_page: 10,
            page: 1,
            nombre_cliente: '',
            id_tipo_orden: '',
            fecha_inicio: '',
            fecha_fin: ''
        } as ordersFilters,
        
    }),
    getters: {
        getAllOrders: (state) :any => state.dataOrders?.orders.data,
        getTotalOrders: (state) :number => state.dataOrders?.orders.total,
        getCurrentPage: (state) :number => state.dataOrders?.orders.current_page,
        getPerPage: (state) :number => state.dataOrders?.orders.per_page,
        getFilters: (state) :object => state.filters
    },
    actions: {
        //Obtener Listado de Ordenes
        async readOrders(event: any): Promise<void> {
            console.log(event);
            console.log(event.current_page);
            // FIXME:
            this.filters.page = event.current_page
            try {
                const modalStore = useModalStore();
                const data = await solicitudServidor({ 
                    method: 'get', 
                    url: '/api/ordenes',
                    params: this.filters
                });
                modalStore.showHideDialog('hide');
                this.dataOrders.orders = data;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`)
            }
        },  
        // async readOrders(): Promise<void> {
            
        //     try {
        //         const modalStore = useModalStore();
        //         const data = await solicitudServidor({ 
        //             method: 'get', 
        //             url: '/api/ordenes',
        //             params: this.filters
        //         });
        //         modalStore.showHideDialog('hide');
        //         this.dataOrders.orders = data;
        //     } catch (error) {
        //         console.error(`Un error ha ocurrido: ${error}`)
        //     }
        // },  
        // async readCurrentTableEntries (page: number): Promise<void> {
        //     const modalStore = useModalStore();
        //     const oData = await solicitudServidor({ 
        //         method: 'get', 
        //         url: '/api/ordenes', 
        //         params: `?/per_page=${this.getPerPage}&page=${page}` ,
        //     });
        //     modalStore.showHideDialog('hide');
        //     this.dataOrders.orders = oData;
        //     console.log(this.dataOrders.orders);
        // }
        // //Obtener Listado de Ordenes
        // async readOrders(filters = {}): Promise<void> {
        //     const modalStore = useModalStore();
        //     const data = await solicitudServidor({ 
        //         method: 'get', 
        //         url: '/api/ordenes', 
        //         params: { ...filters },
        //     });
        //     modalStore.showHideDialog('hide');
        //     this.dataOrders.orders = data;
        // },  
        // async readCurrentTableEntries (page: number): Promise<void> {
        //     const modalStore = useModalStore();
        //     const oData = await solicitudServidor({ 
        //         method: 'get', 
        //         url: '/api/ordenes', 
        //         params: `?/per_page=${this.getPerPage}&page=${page}` ,
        //     });
        //     modalStore.showHideDialog('hide');
        //     this.dataOrders.orders = oData;
        //     console.log(this.dataOrders.orders);
        // }
    },
});
