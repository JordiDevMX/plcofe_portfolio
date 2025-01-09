<template>
    <div class="pruebas">
        <div
            class="relative flex min-h-screen items-center justify-center bg-[url(@/assets/images/auth/login/10.jpg)] backdrop-blur-lg bg-cover bg-center bg-no-repeat px-6 py-10 dark:bg-[#060818] sm:px-16"
        >
            <div
                class="relative w-full max-w-[870px] rounded-md bg-[linear-gradient(45deg,#fff9f9_0%,rgba(255,255,255,0)_25%,rgba(255,255,255,0)_75%,_#fff9f9_100%)] p-2 dark:bg-[linear-gradient(52.22deg,#0E1726_0%,rgba(14,23,38,0)_18.66%,rgba(14,23,38,0)_51.04%,rgba(14,23,38,0)_80.07%,#0E1726_100%)]"
            >
                <div class="relative flex flex-col justify-center rounded-md bg-white/60 backdrop-blur-lg dark:bg-black/50 px-6 lg:min-h-[550px] pt-5 pb-5">
                    <div class="mx-auto w-full max-w-[440px] mb-14 md:mb-[60px]">
                        <img class="flex-none mx-auto" src="/assets/images/logo-10.png" alt="" />
                        <div class="mb-10">
                            <p class="text-base font-bold leading-normal text-center text-gray mt-4">INICIO DE SESIÓN</p>
                        </div>
                        <form class="space-y-5 dark:text-white" @submit.prevent="validateSubmit">
                            <div>
                                <label for="Email">Correo Electronico</label>
                                <div class="relative text-white-dark">
                                    <input
                                        id="Email"
                                        type="email"
                                        placeholder="Ingresar correo"
                                        class="form-input ps-10 placeholder:text-white-dark"
                                        v-model="oForm.email"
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
                                        class="form-input ps-10 placeholder:text-white-dark"
                                        v-model="oForm.password"
                                    />
                                    <span class="absolute start-4 top-1/2 -translate-y-1/2">
                                        <icon-lock-dots :fill="true" />
                                    </span>
                                </div>
                            </div>
                            <button
                                type="submit"
                                class="btn bg-[#357dbc] !mt-10 w-full border-0 bold uppercase shadow-[0_10px_20px_-10px_rgba(67,97,238,0.44)]"
                            >
                                <span class="text-xl text-white">INGRESAR</span>
                            </button>
                        </form>
                    </div>
                    <div class="flex justify-center">
                        <p class="text-center dark:text-white">© {{ new Date().getFullYear() }} ZENDLOGIC Todos los derechos reservados.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';
    import { useMeta } from '@/composables/use-meta';
    import { useAuthStore } from '@/stores/authStore';
    import Swal from 'sweetalert2';
    import { validEmail } from '@/mixins/generalfunctions';

    import IconMail from '@/components/icon/icon-mail.vue';
    import IconLockDots from '@/components/icon/icon-lock-dots.vue';

    useMeta({ title: 'Inicio Sesion' });
    const router = useRouter();
    const authStore = useAuthStore();

    const oForm = ref({
        email: '',
        password: '',
    });

    const validateSubmit = async () => {
        if (oForm.value.email === '') {
            Swal.fire({
                title: 'Ingresa tu correo electronico.',
                icon: 'warning',
                confirmButtonText: 'Aceptar',
                customClass: 'sweet-alerts',
            });
            return;
        }
        if (!validEmail(oForm.value.email)) {
            Swal.fire({
                title: 'Ingresa tu correo electronico valido.',
                icon: 'warning',
                confirmButtonText: 'Aceptar',
                customClass: 'sweet-alerts',
            });
            return;
        }
        if (oForm.value.password == '') {
            Swal.fire({
                title: 'Ingresa tu contraseña.',
                icon: 'warning',
                confirmButtonText: 'Aceptar',
                customClass: 'sweet-alerts',
            });
            return;
        }
        await authStore.handleLogin(oForm.value);
    };
</script>

<style scoped>
    .pruebas {
        background-repeat: no-repeat;
        background: -webkit-linear-gradient(90deg, #2a71b5, #71a0cb);
        background: linear-gradient(90deg, #1f2574, #2c62ae);
        background-color: linear-gradient(90deg, #2a71b5, #71a0cb);
    }
</style>
