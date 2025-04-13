import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import { ref } from 'vue';
import { useModalStore } from '../stores/modalStore';
import { useAuthStore } from '../stores/authStore';
import { RequestHeaders, ErrorResponse } from '@/types/common';

const xApiKey = ref(import.meta.env.VITE_API_X);
axios.defaults.withCredentials = true;

export default function authFunctions() {
    const baseURL = ref(import.meta.env.VITE_API_ENDPOINT);
    const withCredentials = import.meta.env.VITE_CREDENTIALS_ON === 'true';

    // Función para realizar solicitudes al servidor
    const solicitudServidor = async ({ method, url = '', data, params, oHeaders }: AxiosRequestConfig & { oHeaders?: RequestHeaders }) => {
        const modalStore = useModalStore();
        const authStore = useAuthStore();

        try {
            // Configurar encabezados personalizados si existen
            const headers: Record<string, string> = {};
            if (oHeaders) {
                headers[oHeaders.key] = oHeaders.value;
            }
            headers['x-api-key'] = xApiKey.value;

            // Si estamos enviando FormData, no establecer Content-Type manualmente
            if (data instanceof FormData) {
                delete headers['Content-Type'];
            } else {
                headers['Content-Type'] = 'application/json;charset=UTF-8';
            }

            // Usar Axios para todas las solicitudes
            const response = await axios({
                method,
                url,
                data,
                params,
                baseURL: !url.startsWith('http') ? baseURL.value : undefined,
                headers: Object.keys(headers).length > 0 ? headers : undefined,
                timeout: 30000,
                withCredentials: true,
            });

            if (response?.data?.newtoken) {
                // Handle new token
            }
            
            return response
        } catch (error) {
            const err = error as AxiosError;
            if (err.response?.status === 401 && url !== '/api/user') {
                modalStore.showBasicDialog({
                    message: 'Sesión vencida.',
                    fnAfterClose: () => {
                        setTimeout(() => {
                            authStore.handleLogout();
                        }, 50);
                    },
                });
            } else if (err.code === 'ERR_NETWORK' || err.code === 'ERR_BAD_RESPONSE') {
                // modalStore.showBasicDialog({
                //     title: 'Aviso',
                //     message: 'El servicio no se encuentra disponible. Comuníquese con el administrador del sistema.',
                // });
            } else if (err.response?.status === 422 || err.response?.status === 419) {
                const responseData = err.response.data as ErrorResponse;
                modalStore.showBasicDialog({ title: 'Aviso', message: responseData.message ?? 'Error desconocido' });
            }
            
            throw err; // VUELVE A TIRAR EL ERROR PARA QUE EL BLOQUE CATCH DEL QUE LLAMO A LA FUNCION SE EJECUTE
        }
    };

    return {
        solicitudServidor,
    };
}
