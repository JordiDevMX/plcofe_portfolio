import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import { ref } from 'vue';
import { useModalStore } from '../stores/modalStore';
import { useAuthStore } from '../stores/authStore';
import { RequestHeaders, ErrorResponse } from '@/types/common';

axios.defaults.withCredentials = true;

export default function authFunctions() {
    const baseURL = ref(import.meta.env.VITE_API_ENDPOINT);

    const solicitudServidor = async ({ method, url = '', data, params, oHeaders }: AxiosRequestConfig & { oHeaders?: RequestHeaders }) => {
        const modalStore = useModalStore();
        const authStore = useAuthStore();
        const headers: Record<string, string> = { 'Content-Type': 'application/json;charset=UTF-8' };

        if (oHeaders) {
            headers[oHeaders.key] = oHeaders.value;
        }

        try {
            const response = await axios({
                method,
                url,
                data,
                params,
                baseURL: !url.startsWith('http') ? baseURL.value : undefined,
                headers: Object.keys(headers).length > 0 ? headers : undefined,
                timeout: 30000,
                withCredentials: true,
                withXSRFToken: true,
            });

            if (response?.data?.newtoken) {
                // Handle new token
            }

            return response.data;
        } catch (error) {
            const err = error as AxiosError;
            if (err.response?.status === 401 && url !== '/api/user') {
                modalStore.showBasicDialog({
                    message: 'Sesion vencida.',
                    fnAfterClose: () => {
                        setTimeout(() => {
                            authStore.handleLogout();
                        }, 50);
                    },
                });
            } else if (err.code === 'ERR_NETWORK' || err.code === 'ERR_BAD_RESPONSE') {
                // modalStore.showBasicDialog({
                //     title: 'Aviso',
                //     message: 'El servicio no se encuentra disponible. Comuniquese con el administrador del sistema.',
                // });
            } else if (err.response?.status === 422 || err.response?.status === 419) {
                const responseData = err.response.data as ErrorResponse;
                modalStore.showBasicDialog({ title: 'Aviso', message: responseData.message ?? 'Error desconocido' });
            }

            return err;
        }
    };

    return {
        solicitudServidor,
    };
}
