import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import { ref } from 'vue';
import { useModalStore } from '../stores/modalStore';
import { useAuthStore } from '../stores/authStore';
import { customSwal } from '@/mixins/generalfunctions';
import { RequestHeaders, ErrorResponse } from '@/types/common';

axios.defaults.withCredentials = true;
axios.defaults.timeout = 60000;
/**
 * Returns an object with a single function, `solicitudServidor`, which makes an asynchronous HTTP request using axios.
 * The function takes an object with the following properties: `method`, `url`, `data`, `params`, and `oHeaders`.
 * If `oHeaders` is provided, it will be added to the request headers.
 * The request will be made to the specified URL with the specified method, data, and parameters.
 * If the request is successful, the response data will be returned.
 * If the response status is 401 and the URL is not '/api/user', a modal dialog will be shown with a message indicating that the session has expired, and the user will be logged out after a delay.
 * If the request fails due to a network error or a bad response, a modal dialog will be shown with a message indicating that the service is unavailable.
 * If the response status is 422 or 419, a modal dialog will be shown with the response message, or a default error message if the message is not provided.
 *
 * @param {Object} options - An object with the following properties
 **/
export default function authFunctions() {
    const baseURL = ref(import.meta.env.VITE_API_ENDPOINT);

    const solicitudServidor = async ({ method, url = '', data, params, oHeaders, responseType }: AxiosRequestConfig & { oHeaders?: RequestHeaders }) => {
        const modalStore = useModalStore();
        const authStore = useAuthStore();
        const headers: Record<string, string> = {};
        if (!(data instanceof FormData)) {
            headers['Content-Type'] = 'application/json;charset=UTF-8';
        }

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
                responseType: !responseType ? 'json' : responseType, // default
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
                // customSwal({
                //     title: 'El servicio no se encuentra disponible. Comuniquese con el administrador del sistema.',
                //     icon: 'warning',
                //     confirmButtonText: 'Aceptar',
                // });
            } else if (err.response?.status === 422 || err.response?.status === 419) {
                const responseData = err.response?.data as ErrorResponse;
                customSwal({
                    title: responseData.message ?? 'Error desconocido',
                    icon: 'warning',
                    confirmButtonText: 'Aceptar',
                });
            }

            throw err;
        }
    };

    return {
        solicitudServidor,
    };
}
