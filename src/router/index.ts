import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import { useAppStore } from '@/stores/index';
import appSetting from '@/app-setting';

import login from '../views/auth/boxed-login.vue';
import HomeView from '../views/index.vue';
import Productos from '@/views/products/Productos.vue';
import NuevoProducto from '@/views/products/NuevoProducto.vue';
import ListadoCompras from '@/views/products/ListadoCompras.vue';
import Ordenes from '@/views/orders/Ordenes.vue';
import OrdenesEspeciales from '@/views/orders/OrdenesEspeciales.vue';
import Categorias from '@/views/catalogs/Categorias.vue';
import Condiciones from '@/views/catalogs/Condiciones.vue';
import Fabricantes from '@/views/catalogs/Fabricantes.vue';
import Series from '@/views/catalogs/Series.vue';
import Clientes from '@/views/catalogs/Clientes.vue';
import Usuarios from '@/views/catalogs/Usuarios.vue';
import Cdfis from '@/views/catalogs/Cdfis.vue';
import EstadosOrden from '@/views/catalogs/Estados-orden.vue';
import Subcategorias from '@/views/catalogs/Subcategorias.vue';
import TiposOrdenes from '@/views/catalogs/TiposOrdenes.vue';
import chat from '@/views/apps/chat.vue';
import AITraining from '@/views/apps/AITraining.vue';

const routes: RouteRecordRaw[] = [
    // dashboard
    { path: '/', name: 'home', component: HomeView },
    {
        path: '/auth/login',
        name: 'login',
        component: login,
        meta: { layout: 'auth' },
    },
    {
        path: '/Productos',
        name: 'Productos',

        component: Productos,
    },
    {
        path: '/NuevoProducto',
        name: 'NuevoProducto',

        component: NuevoProducto,
    },
    {
        path: '/EditarProducto/:id',
        name: 'EditarProducto',

        component: NuevoProducto,
    },
    {
        path: '/ListadoCompras',
        name: 'ListadoCompras',

        component: ListadoCompras,
    },
    {
        path: '/Ordenes',
        name: 'Ordenes',

        component: Ordenes,
    },
    {
        path: '/OrdenesEspeciales',
        name: 'OrdenesEspeciales',

        component: OrdenesEspeciales,
    },
    {
        path: '/Catalog/Categorias',
        name: 'Categorias',

        component: Categorias,
    },
    {
        path: '/Catalog/Conditions',
        name: 'Conditions',

        component: Condiciones,
    },
    {
        path: '/Catalog/Manufacturer',
        name: 'Manufacturer',

        component: Fabricantes,
    },
    {
        path: '/Catalog/Series',
        name: 'Series',

        component: Series,
    },
    {
        path: '/Catalog/Cdfis',
        name: 'Cdfis',
        component: Cdfis,
    },
    {
        path: '/Catalog/Order-Status',
        name: 'order-status',
        component: EstadosOrden,
    },
    {
        path: '/Catalog/Subcategories',
        name: 'Subcategories',
        component: Subcategorias,
    },
    {
        path: '/Catalog/Order-Types',
        name: 'order-types',
        component: TiposOrdenes,
    },
    {
        path: '/Apps/Chats',
        name: 'Chats',
        component: chat,
    },
    {
        path: '/Apps/AITraining',
        name: 'AITraining',
        component: AITraining,
    },
];

const router = createRouter({
    history: createWebHistory(),
    linkExactActiveClass: 'active',
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        } else {
            return { left: 0, top: 0 };
        }
    },
});

router.beforeEach((to, from, next) => {
    const store = useAppStore();

    if (to?.meta?.layout == 'auth') {
        store.setMainLayout('auth');
    } else {
        store.setMainLayout('app');
    }
    next(true);
});
router.afterEach((to, from, next) => {
    appSetting.changeAnimation();
});
export default router;
