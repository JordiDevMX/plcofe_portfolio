<template>
    <div>
        <div class="absolute inset-0">
            <img src="@/assets/images/auth/bg-gradient.png" alt="image" class="h-full w-full object-cover" />
        </div>
        <div
            class="relative flex min-h-screen items-center justify-center bg-[url(@/assets/images/auth/map.png)] bg-cover bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16"
        >
            <img src="/src/assets/images/auth/de-fondo.jpg" alt="image" class="absolute h-full w-full object-cover opacity-80" />
            <img src="@/assets/images/auth/coming-soon-object1.png" alt="image" class="absolute left-0 top-1/2 h-full max-h-[893px] -translate-y-1/2" />
            <img src="@/assets/images/auth/coming-soon-object2.png" alt="image" class="absolute left-24 top-0 h-40 md:left-[30%]" />
            <img src="@/assets/images/auth/coming-soon-object3.png" alt="image" class="absolute right-0 top-0 h-[300px]" />
            <img src="@/assets/images/auth/polygon-object.svg" alt="image" class="absolute bottom-0 end-[28%]" />
            <div
                class="relative flex w-full max-w-[1502px] flex-col justify-between overflow-hidden rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 lg:min-h-[758px] lg:flex-row lg:gap-10 xl:gap-0"
            >
                <div
                    class="relative hidden w-full items-center justify-center bg-[linear-gradient(225deg,rgba(239,18,98,1)_0%,rgba(67,97,238,1)_100%)] p-5 lg:inline-flex lg:max-w-[835px] xl:-ms-28 ltr:xl:skew-x-[14deg] rtl:xl:skew-x-[-14deg]"
                >
                    <div
                        class="absolute inset-y-0 w-8 from-primary/10 via-transparent to-transparent ltr:-right-10 ltr:bg-gradient-to-r rtl:-left-10 rtl:bg-gradient-to-l xl:w-16 ltr:xl:-right-20 rtl:xl:-left-20"
                    ></div>
                    <div class="ltr:xl:-skew-x-[14deg] rtl:xl:skew-x-[14deg]">
                        <img src="/src/assets/images/logo.png" alt="Logo" class="w-full" />
                    </div>
                </div>
                <div class="relative flex w-full flex-col items-center justify-center gap-6 px-4 pb-16 pt-6 sm:px-6 lg:max-w-[667px]">
                    <div class="w-full max-w-[440px] lg:mt-16">
                        <div class="mb-10">
                            <h1 class="text-3xl font-extrabold uppercase !leading-snug text-primary md:text-4xl">Inicio Sesion</h1>
                            <p class="text-base font-bold leading-normal text-white-dark">Ingresa tu cuenta de correo y tu contraseña para ingresar</p>
                        </div>
                        <form class="space-y-5 dark:text-white" @submit.prevent="validateSubmit">
                            <div>
                                <label for="Email">Correo Electrónico</label>
                                <div class="relative text-white-dark">
                                    <input
                                        id="Email"
                                        type="email"
                                        placeholder="Ingresar correo"
                                        v-model="oForm.email"
                                        class="form-input ps-10 placeholder:text-white-dark"
                                        autocomplete="email"
                                    />
                                    <span class="absolute start-4 top-1/2 -translate-y-1/2">
                                        <icon-mail :fill="true" />
                                    </span>
                                </div>
                            </div>
                            <div>
                                <label for="Password">Contraseña</label>
                                <div class="relative text-white-dark">
                                    <input
                                        id="Password"
                                        type="password"
                                        placeholder="Ingresar contraseña"
                                        v-model="oForm.password"
                                        class="form-input ps-10 placeholder:text-white-dark"
                                        autocomplete="current-password"
                                    />
                                    <span class="absolute start-4 top-1/2 -translate-y-1/2">
                                        <icon-lock-dots :fill="true" />
                                    </span>
                                </div>
                            </div>
                            <button type="submit" class="btn btn-gradient !mt-6 w-full border-0 uppercase shadow-[0_10px_20px_-10px_rgba(67,97,238,0.44)]">
                                Iniciar
                            </button>
                        </form>
                    </div>
                    <p class="absolute bottom-6 w-full text-center dark:text-white">
                        © {{ new Date().getFullYear() }} ZENDLOGIC Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </div>
    </div>
    <ModalWindow ref="modalLoading" isLoadingModal="true" loadingText="Iniciando sesion..."/>
</template>
<script lang="ts" setup>
    import { ref } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { useAuthStore } from '@/stores/authStore';
    import { customSwal, validEmail } from '@/mixins/generalfunctions';
    import IconMail from '@/components/icon/icon-mail.vue';
    import IconLockDots from '@/components/icon/icon-lock-dots.vue';
    import ModalWindow from '@/components/ModalWindow.vue';

    useMeta({ title: 'Inicio Sesion' });
    const authStore = useAuthStore();
    const modalLoading = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModalLoading = () => modalLoading.value?.open();
    const closeModalLoading = () => modalLoading.value?.close();

    const oForm = ref({
        email: '',
        password: '',
    });

    /**
     * Submit the login form after validating the input.
     * It checks if the email and password fields are filled and valid.
     * If the form is valid, it calls the handleLogin function from the authStore to handle the login process.
     */
    const validateSubmit = async () => {
        // Validate email field
        if (oForm.value.email === '') {
            customSwal({
                title: 'Ingresa tu correo electronico.',
                icon: 'warning',
            });
            return;
        }
        if (!validEmail(oForm.value.email)) {
            customSwal({
                title: 'Ingresa tu correo electronico valido.',
                icon: 'warning',
            });
            return;
        }

        // Validate password field
        if (oForm.value.password == '') {
            customSwal({
                title: 'Ingresa tu contraseña.',
                icon: 'warning',
            });
            return;
        }
        // Call the handleLogin function from the authStore to handle the login process
        openModalLoading();
        const response = await authStore.handleLogin(oForm.value);
        closeModalLoading();
        customSwal({
            title: response?.message || 'Ocurrió un error al intentar iniciar sesión',
            icon: response?.status === 200 ? 'success' : 'error',
        });
    };
</script>
