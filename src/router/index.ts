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
import CatalagoCategorias from '@/views/auth/CatalagoCategorias.vue';
import CatalagoCondiciones from '@/views/auth/CatalagoCondiciones.vue';
import CatalagoFabricantes from '@/views/auth/CatalagoFabricantes.vue';
import CatalagoSeries from '@/views/catalogs/CatalagoSeries.vue';
import CatalagoClientes from '@/views/catalogs/CatalagoClientes.vue';
import CatalagoUsuarios from '@/views/catalogs/CatalagoUsuarios.vue';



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
        path: "/Productos",
        name: "Productos",
   
        component: Productos,
    },
    {
        path: "/NuevoProducto",
        name: "NuevoProducto",
   
        component: NuevoProducto,
    },
    {
        path: "/ListadoCompras",
        name: "ListadoCompras",
   
        component: ListadoCompras,
    },
    {
        path: "/Ordenes",
        name: "Ordenes",
   
        component: Ordenes,
    },
    {
        path: "/OrdenesEspeciales",
        name: "OrdenesEspeciales",
   
        component: OrdenesEspeciales,
    },
    {
        path: "/CatalagoCategorias",
        name: "CatalagoCategorias",
   
        component: CatalagoCategorias,
    },
    {
        path: "/CatalagoCondiciones",
        name: "CatalagoCondiciones",
   
        component: CatalagoCondiciones,
    },
    {
        path: "/CatalagoFabricantes",
        name: "CatalagoFabricantes",
   
        component: CatalagoFabricantes,
    },
    {
        path: "/CatalagoSeries",
        name: "CatalagoSeries",
   
        component: CatalagoSeries,
    },
    {
        path: "/CatalagoClientes",
        name: "CatalagoClientes",
   
        component: CatalagoClientes,
    },
    {
        path: "/CatalagoUsuarios",
        name: "CatalagoUsuarios",
   
        component: CatalagoUsuarios,
    }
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
