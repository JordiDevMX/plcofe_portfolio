import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ChatState, Chats, Bots } from '@/types/chat';

const { solicitudServidor } = authFunctions();
const apiChat = import.meta.env.VITE_API_CHAT;

export const useChatStore = defineStore('chat', {
    state: (): ChatState => ({
        chat: [] as Chats[],
        bots: [] as Bots[],
        searchText: '',
        url: apiChat,
        isReplying: false,
    }),
    getters: {
        getChats: (state): Chats[] => state.chat,
        getBots: (state): Bots[] => state.bots,
        getIsReplying: (state): boolean => state.isReplying,
        chatApiUrl: () => {
            const key = sessionStorage.getItem('x-api-message-key');
            if (!key) throw new Error('No se encontró la API de chat');
            return key;
        },
        // ...
    },
    actions: {
        async readBots(): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/bots`,
                    oHeaders: { key: 'x-api-key', value: this.chatApiUrl }, // {'x-api-message-key': this.chatApiUrl}
                });
                this.bots = response;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.error || 'Error al encontrar las IAs',
                };
            }
        },
        async readChats(id: number): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/chat/${id}/messages`,
                    oHeaders: { key: 'x-api-key', value: this.chatApiUrl },
                });
                this.chat = response;
                this.searchText = '';
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.error || 'Error al obtener el historial de mensajes',
                };
            }
        },
        async sendMessageAPI(message: string, id: number) {
            this.isReplying = true;
            try {
                const response = await solicitudServidor({
                    method: 'POST',
                    url: `${this.url}/chat/${id}/send`,
                    data: { message: message },
                    oHeaders: { key: 'x-api-key', value: this.chatApiUrl },
                });
                this.isReplying = false;

                return {
                    ok: true,
                    status: response.status || 200,
                    data: response,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Un error ha ocurrido: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al enviar el mensaje',
                };
            }
        },

        addMessage(message: Chats) {
            // AGREGA UN MENSAJE AL ARRAY DE CHATS
            this.chat.push(message);
        },

        clearChat() {
            // RESET DEL ARRAY DE MENSAJES DEL CHAT
            this.chat = [];
            // RESET DEL TEXTO DE BUSQUEDA
            this.searchText = '';
            // RESET DEL ESTADO DE RESPUESTA
            this.isReplying = false;
        },
    },
});
