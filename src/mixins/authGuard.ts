import { useAuthStore } from '@/stores/authStore';
import type { Router, RouteLocationNormalized } from 'vue-router';

export async function validateNavigation(router: Router, route: RouteLocationNormalized) {
    const authStore = useAuthStore();

    if (!authStore.isValidated) {
        await authStore.getUser();
    }

    const isAuthPage = route?.meta?.layout === 'auth';
    const isPaymentPage = route?.meta?.requirePayment;
    const hasSession = authStore.isLoggedIn;
    const hasPaid = authStore.user?.has_paid;

    // --- Reglas de navegación
    if (!hasSession) {
        if (!isAuthPage || isPaymentPage) {
            router.push({ name: 'login' });
            return false;
        }
    }

    if (hasSession) {
        if (route.name === 'login') {
            if (hasPaid) {
                router.push({ name: 'home' });
            } else {
                router.push({ name: 'pay' });
            }
            return false;
        }

        if ((route.name === 'pay' || route.name === 'success') && hasPaid) {
            router.push({ name: 'home' });
            return false;
        }

        if (route.name === 'home' && !hasPaid) {
            router.push({ name: 'pay' });
            return false;
        }
    }

    return true;
}
