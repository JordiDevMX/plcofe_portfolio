<template>
    <div>
        <div class="absolute inset-0">
            <img src="@/assets/images/auth/bg-gradient.png" alt="Background" class="h-full w-full object-cover" />
        </div>
        <div
            class="relative flex min-h-screen items-center justify-center bg-[url(@/assets/images/auth/map.png)] bg-cover bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16"
        >
            <img src="@/assets/images/auth/de-fondo.jpg" alt="Background" class="absolute h-full w-full object-cover opacity-40" />
            <img src="@/assets/images/auth/coming-soon-object1.png" alt="Decor 1" class="absolute left-0 top-1/2 h-full max-h-[893px] -translate-y-1/2" />
            <img src="@/assets/images/auth/coming-soon-object2.png" alt="Decor 2" class="absolute left-24 top-0 h-40 md:left-[30%]" />
            <img src="@/assets/images/auth/coming-soon-object3.png" alt="Decor 3" class="absolute right-0 top-0 h-[300px]" />
            <img src="@/assets/images/auth/polygon-object.svg" alt="Polygon" class="absolute bottom-0 end-[28%]" />

            <div
                class="relative flex w-full max-w-[1502px] flex-col justify-between overflow-hidden rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 lg:min-h-[758px] lg:flex-row lg:gap-10 xl:gap-0"
            >
                <!-- Sección Izquierda -->
                <div class="relative hidden w-full items-center justify-center bg-gradient-to-br from-primary to-secondary p-5 lg:inline-flex lg:max-w-[835px]">
                    <div>
                        <router-link to="/" class="block mb-10">
                            <img src="/src/assets/images/logo.png" alt="Logo" class="w-full mx-auto" />
                        </router-link>
                    </div>
                </div>

                <!-- Sección Derecha -->
                <div class="relative flex w-full flex-col items-center justify-center gap-6 px-4 pb-16 pt-6 sm:px-6 sm:py-6 lg:max-w-[667px]">
                    <div class="w-full max-w-[440px] lg:mt-16 text-center">
                        <h1 class="text-3xl font-extrabold uppercase text-primary md:text-4xl mb-6">Tu suscripción no está activa</h1>
                        <p class="text-base font-medium text-white-dark mb-4">Para continuar utilizando el sistema, necesitas una suscripción activa.</p>
                        <p class="text-sm font-medium text-white-dark mb-6">
                            La suscripción es necesaria para mantener en línea el sistema, conservar tus registros, realizar mejoras estéticas y brindarte
                            soporte continuo.
                        </p>
                        <p class="text-sm font-medium text-white-dark mb-10">
                            Si necesitas asistencia, contáctanos enviando un correo a
                            <a href="mailto:soporte@hosthive.com.mx" class="text-primary underline">soporte@hosthive.com.mx</a>
                            .
                        </p>
                        <button @click="redirectToStripe" class="btn btn-gradient w-full uppercase shadow-[0_10px_20px_-10px_rgba(67,97,238,0.44)]">
                            Suscribirse ahora
                        </button>
                    </div>
                    <a href="https://hosthive.com.mx/" target="_blank" class="absolute bottom-6 w-full text-center">
                        <p class="absolute bottom-[-20px] sm:bottom-6 w-full text-center text-white">
                            © {{ new Date().getFullYear() }}
                            <span class="underline">ZENDLOGIC</span>
                            Todos los derechos reservados.
                        </p>
                    </a>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
    import { useMeta } from '@/composables/use-meta';
    import authFunctions from '@/mixins/authFunction';
    import { useModalStore } from '@/stores/modalStore';

    const { solicitudServidor } = authFunctions();

    useMeta({ title: 'Suscripción' });

    const redirectToStripe = async () => {
        const modalStore = useModalStore();
        //loader
        modalStore.showLoader({ message: 'Redirigiendo...' });
        const response = await solicitudServidor({
            method: 'post',
            url: '/api/stripe/subscription-session',
        });
        response && modalStore.showHideDialog('hide');
        if (response?.url) {
            window.location.href = response.url;
        }
    };
</script>
