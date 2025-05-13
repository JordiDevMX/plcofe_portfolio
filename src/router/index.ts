import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import appSetting from '@/app-setting';
import { useAppStore } from '@/stores/index';

import login from '../views/auth/boxed-login.vue';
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
import Pay from '../views/payment/Pay.vue';

const routes: RouteRecordRaw[] = [
    // dashboard
    {
        path: '/',
        name: 'home',
        component: Productos,
        meta: { layout: 'app', requirePayment: true },
    },
    {
        path: '/auth/login',
        name: 'login',
        component: login,
        meta: { layout: 'auth', requirePayment: false },
    },
    {
        path: '/NuevoProducto',
        name: 'NuevoProducto',
        component: NuevoProducto,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/EditarProducto/:id',
        name: 'EditarProducto',
        component: NuevoProducto,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/ListadoCompras',
        name: 'ListadoCompras',

        component: ListadoCompras,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Ordenes',
        name: 'Ordenes',

        component: Ordenes,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/EditarOrden/:id',
        name: 'EditarOrden',

        component: ListadoCompras,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/OrdenesEspeciales',
        name: 'OrdenesEspeciales',

        component: OrdenesEspeciales,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Catalog/Categorias',
        name: 'Categorias',

        component: Categorias,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Catalog/Conditions',
        name: 'Conditions',

        component: Condiciones,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Catalog/Manufacturer',
        name: 'Manufacturer',

        component: Fabricantes,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Catalog/Series',
        name: 'Series',

        component: Series,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Catalog/Cdfis',
        name: 'Cdfis',
        component: Cdfis,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Catalog/Order-Status',
        name: 'order-status',
        component: EstadosOrden,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Catalog/Subcategories',
        name: 'Subcategories',
        component: Subcategorias,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Catalog/Order-Types',
        name: 'order-types',
        component: TiposOrdenes,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Catalog/Clients',
        name: 'Clients',
        component: Clientes,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Apps/Chats',
        name: 'Chats',
        component: chat,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/Apps/AITraining',
        name: 'AITraining',
        component: AITraining,
        meta: { layout: 'auth', requirePayment: true },
    },
    {
        path: '/pay',
        name: 'pay',
        component: Pay,
        meta: { layout: 'auth', requirePayment: false },
    },
    {
        path: '/success',
        name: 'success',
        component: () => import('@/views/payment/Success.vue'),
        meta: { layout: 'auth', requirePayment: false },
    },
    // ERROR PAGES
    {
        path: '/:pathMatch(.*)',
        name: 'error404',
        component: error404,
        meta: { requirePayment: false, layout: 'auth' },
    },
    {
        path: '/500',
        name: 'error500',
        component: error500,
        meta: { requirePayment: false, layout: 'auth' },
    },
    {
        path: '/503',
        name: 'error503',
        component: error503,
        meta: { requirePayment: false, layout: 'auth' },
    },
    {
        path: '/maintenance',
        name: 'maintenance',
        component: maintenance,
        meta: { requirePayment: false, layout: 'auth' },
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

router.beforeEach(async (to, from) => {
    const store = useAppStore();
    const authStore = useAuthStore();

    if (!authStore.isValidated) {
        await authStore.getUser();
    }

    const isAuthPage = to?.meta?.layout === 'auth';
    const isPaymentPage = to?.meta?.requirePayment;
    const hasSession = authStore.isLoggedIn;
    const hasPaid = authStore.user?.has_paid;

    // No tiene sesión
    if (!hasSession) {
        if (!isAuthPage || isPaymentPage) {
            return { name: 'login' };
        }
    }

    // Tiene sesión
    if (hasSession) {
        if (to.name === 'login') {
            if (hasPaid) {
                return { name: 'home' };
            } else {
                return { name: 'pay' };
            }
        }

        // SOLO si quiere ir a success o pay, pero ya pagó, mandarlo a home
        if ((to.name === 'pay' || to.name === 'success') && hasPaid) {
            return { name: 'home' };
        }

        if (to.name === 'home' && !hasPaid) {
            return { name: 'pay' };
        }
    }

    // Cambiar layout
    if (to?.meta?.layout === 'auth') {
        store.setMainLayout('auth');
    } else {
        store.setMainLayout('app');
    }

    return true;
});

router.afterEach((to, from, next) => {
    appSetting.changeAnimation();
});

export default router;
