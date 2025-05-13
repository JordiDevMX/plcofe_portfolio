<template>
    <div>
        <div class="absolute inset-0">
            <img src="@/assets/images/auth/bg-gradient.png" alt="image" class="h-full w-full object-cover" />
        </div>
        <div
            class="relative flex min-h-screen items-center justify-center bg-[url(@/assets/images/auth/map.png)] bg-cover bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16"
        >
            <img src="@/assets/images/auth/de-fondo.jpg" alt="image" class="absolute h-full w-full object-cover opacity-40" />
            <img src="@/assets/images/auth/coming-soon-object1.png" alt="image" class="absolute left-0 top-1/2 h-full max-h-[893px] -translate-y-1/2" />
            <img src="@/assets/images/auth/coming-soon-object2.png" alt="image" class="absolute left-24 top-0 h-40 md:left-[30%]" />
            <img src="@/assets/images/auth/coming-soon-object3.png" alt="image" class="absolute right-0 top-0 h-[300px]" />
            <img src="@/assets/images/auth/polygon-object.svg" alt="image" class="absolute bottom-0 end-[28%]" />

            <div
                class="relative flex w-full max-w-[1502px] flex-col justify-center overflow-hidden rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 min-h-[600px] items-center text-center p-8"
            >
                <div class="w-28 block lg:hidden mb-8">
                    <img src="/src/assets/images/logo.png" alt="Logo" class="mx-auto w-28" />
                </div>

                <div>
                    <h1 class="text-4xl font-extrabold text-primary uppercase mb-4">Procesando su suscripción...</h1>
                    <p class="text-lg text-gray-700 dark:text-gray-300 mb-8">Estamos confirmando su pago. Esto puede tardar unos segundos.</p>

                    <!-- Spinner de carga -->
                    <div class="flex justify-center">
                        <svg class="animate-spin h-12 w-12 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                        </svg>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { useMeta } from '@/composables/use-meta';
    import { useRouter } from 'vue-router';
    import { useAuthStore } from '@/stores/authStore';
    import { onMounted } from 'vue';

    useMeta({ title: 'Suscripción' });

    const router = useRouter();
    const authStore = useAuthStore();

    const MAX_RETRIES = 5;
    const RETRY_DELAY = 1500;

    const checkPaymentStatus = async (retriesLeft = MAX_RETRIES) => {
        await authStore.getUser(); // Actualizar los datos reales del usuario

        if (!authStore?.isLoggedIn) {
            router.replace({ name: 'login' }); // Si no está logueado, redirigir al login
            return;
        } else if (authStore.user?.has_paid) {
            router.replace({ name: 'home' }); // Si pagó, redirige al home
        } else if (retriesLeft > 0) {
            // Si no pagó pero quedan intentos, esperar y volver a intentar
            setTimeout(() => {
                checkPaymentStatus(retriesLeft - 1);
            }, RETRY_DELAY);
        } else {
            // Si después de varios intentos sigue sin pagar, enviarlo a Pay
            router.replace({ name: 'pay' });
        }
    };

    onMounted(() => {
        checkPaymentStatus();
    });
</script>
