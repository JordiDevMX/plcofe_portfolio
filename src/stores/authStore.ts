import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { useModalStore } from './modalStore';
import { AuthState } from '@/types/stores';

const { solicitudServidor } = authFunctions();

export const useAuthStore = defineStore('auth', {
    state: (): AuthState => ({
        authUser: null,
        authErrors: [],
        isValidated: true,
        router: null,
    }),
    getters: {
        user: (state) => state.authUser,
        errors: (state) => state.authErrors,
        // LA DOBLE NEGACION HACE QUE EL VALOR SEA UN BOOLEANO SI, O SI.
        isLoggedIn: (state) => !!state.authUser,
    },
    actions: {
        async getToken() {
            console.log('getToken fn ejecutada');
            await solicitudServidor({ method: 'get', url: '/sanctum/csrf-cookie' });
        },
        async getUser() {
            const modalStore = useModalStore();
            this.isValidated = true;
            await this.getToken();
            const data = await solicitudServidor({ method: 'get', url: '/api/user' });
            this.authUser = data?.id && data;
            modalStore.showHideDialog('hide');
            return data;
        },
        async handleLogin(data: { email: string; password: string }) {
            this.authErrors = [];
            try {
                await this.getToken();
                const oUser = await solicitudServidor({
                    method: 'post',
                    url: '/login',
                    data: {
                        email: data.email,
                        password: data.password,
                    },
                });
                this.authUser = oUser?.user;
                oUser?.user && this.router?.push({ name: 'home' }); //si tiene autorizacion
                sessionStorage.setItem('x-api-message-key', oUser?.user?.x_api_message_key);
            } catch (error) {
                const err = error as any;
                console.error(err);
            }
        },
        async handleRegister(data: any) {
            const modalStore = useModalStore();
            this.authErrors = [];
            //loader
            modalStore.showLoader({ message: 'Procesando Registro...' });
            await this.getToken();
            const oUser = await solicitudServidor({
                method: 'post',
                url: '/register',
                data: data,
            });
            oUser?.user && //si tiene autorizacion
                modalStore.showBasicDialog({
                    message: 'Usuario registrado exitosamente. Por favor, revise su correo electrónico para continuar con el siguiente paso..',
                    fnAfterClose: () => {
                        this.router?.push('/Login');
                    },
                });
        },
        async handleLogout() {
            const modalStore = useModalStore();
            // const mainDataStore = useMainDataStore();
            modalStore.showLoader({ message: 'Cerrando sesion...', bFullHide: true });
            await solicitudServidor({ method: 'post', url: '/logout' });
            this.authUser = null;
            this.router?.push({ name: 'login' }).then(() => {
                // mainDataStore.resetState();
                modalStore.showHideDialog('hide');
            });
        },
        async handleForgotPassword(email: string) {
            const modalStore = useModalStore();
            //loader
            modalStore.showLoader({ message: 'Procesando Solicitud...' });
            await this.getToken();
            const oUser = await solicitudServidor({
                method: 'post',
                url: '/forgot-password',
                data: {
                    email: email,
                },
            });
            oUser.status &&
                modalStore.showBasicDialog({
                    title: 'Aviso',
                    message: oUser.status,
                    fnAfterClose: () => {
                        this.router?.push('/Login');
                    },
                });
        },
        async handleResetPassword(resetData: any) {
            const modalStore = useModalStore();
            //loader
            modalStore.showLoader({ message: 'Procesando Solicitud...' });
            await this.getToken();
            const oRequest = await solicitudServidor({
                method: 'post',
                url: '/reset-password',
                data: resetData,
            });
            (oRequest.status || oRequest.message) &&
                modalStore.showBasicDialog({
                    title: 'Aviso',
                    message: oRequest.status || oRequest.message,
                    fnAfterClose: () => {
                        this.router?.push('/Login');
                    },
                });
        },
    },
});
