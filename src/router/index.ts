import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import appSetting from '@/app-setting';
import { useAppStore } from '@/stores/index';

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
import Cdfis from '@/views/catalogs/Cdfis.vue';
import EstadosOrden from '@/views/catalogs/Estados-orden.vue';
import Subcategorias from '@/views/catalogs/Subcategorias.vue';
import TiposOrdenes from '@/views/catalogs/TiposOrdenes.vue';
import chat from '@/views/apps/chat.vue';
import AITraining from '@/views/apps/AITraining.vue';
import { useAuthStore } from '@/stores/authStore';
import error404 from '@/views/pages/error404.vue';
import error500 from '@/views/pages/error500.vue';
import error503 from '@/views/pages/error503.vue';
import maintenance from '@/views/pages/maintenance.vue';
import Clientes from '@/views/catalogs/Clientes.vue';

const routes: RouteRecordRaw[] = [
    // dashboard
    { path: '/', name: 'home', component: HomeView, meta: { requiresAuth: true } },
    {
        path: '/auth/login',
        name: 'login',
        component: login,
        meta: { layout: 'auth', requiresAuth: false },
    },
    {
        path: '/Productos',
        name: 'Productos',

        component: Productos,
        meta: { requiresAuth: true },
    },
    {
        path: '/NuevoProducto',
        name: 'NuevoProducto',

        component: NuevoProducto,
        meta: { requiresAuth: true },
    },
    {
        path: '/EditarProducto/:id',
        name: 'EditarProducto',

        component: NuevoProducto,
        meta: { requiresAuth: true },
    },
    {
        path: '/ListadoCompras',
        name: 'ListadoCompras',

        component: ListadoCompras,
        meta: { requiresAuth: true },
    },
    {
        path: '/Ordenes',
        name: 'Ordenes',

        component: Ordenes,
        meta: { requiresAuth: true },
    },
    {
        path: '/EditarOrden/:id',
        name: 'EditarOrden',

        component: ListadoCompras,
        meta: { requiresAuth: true },
    },
    {
        path: '/OrdenesEspeciales',
        name: 'OrdenesEspeciales',

        component: OrdenesEspeciales,
        meta: { requiresAuth: true },
    },
    {
        path: '/Catalog/Categorias',
        name: 'Categorias',

        component: Categorias,
        meta: { requiresAuth: true },
    },
    {
        path: '/Catalog/Conditions',
        name: 'Conditions',

        component: Condiciones,
        meta: { requiresAuth: true },
    },
    {
        path: '/Catalog/Manufacturer',
        name: 'Manufacturer',

        component: Fabricantes,
        meta: { requiresAuth: true },
    },
    {
        path: '/Catalog/Series',
        name: 'Series',

        component: Series,
        meta: { requiresAuth: true },
    },
    {
        path: '/Catalog/Cdfis',
        name: 'Cdfis',
        component: Cdfis,
        meta: { requiresAuth: true },
    },
    {
        path: '/Catalog/Order-Status',
        name: 'order-status',
        component: EstadosOrden,
        meta: { requiresAuth: true },
    },
    {
        path: '/Catalog/Subcategories',
        name: 'Subcategories',
        component: Subcategorias,
        meta: { requiresAuth: true },
    },
    {
        path: '/Catalog/Order-Types',
        name: 'order-types',
        component: TiposOrdenes,
        meta: { requiresAuth: true },
    },
    {
        path: '/Catalog/Clients',
        name: 'Clients',
        component: Clientes,
        meta: { requiresAuth: true },
    },
    {
        path: '/Apps/Chats',
        name: 'Chats',
        component: chat,
        meta: { requiresAuth: true },
    },
    {
        path: '/Apps/AITraining',
        name: 'AITraining',
        component: AITraining,
        meta: { requiresAuth: true },
    },
    // ERROR PAGES
    {
        path: '/:pathMatch(.*)',
        name: 'error404',
        component: error404,
        meta: { requiresAuth: false, layout: 'auth' },
    },
    {
        path: '/500',
        name: 'error500',
        component: error500,
        meta: { requiresAuth: false, layout: 'auth' },
    },
    {
        path: '/503',
        name: 'error503',
        component: error503,
        meta: { requiresAuth: false, layout: 'auth' },
    },
    {
        path: '/maintenance',
        name: 'maintenance',
        component: maintenance,
        meta: { requiresAuth: false, layout: 'auth' },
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
    const authStore = useAuthStore();
    // Check if user is authenticated
    if (!authStore.isLoggedIn && to?.meta?.layout !== 'auth') {
        return next({ name: 'login' });
    }
    if (authStore.isLoggedIn && to?.meta?.layout === 'auth' && to?.name !== 'ruleta') {
        return next({ name: 'home' });
    }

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
