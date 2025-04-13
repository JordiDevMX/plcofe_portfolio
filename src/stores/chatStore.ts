import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ChatState, Chats, Bots } from '@/types/chat';
import { ref } from 'vue';

const { solicitudServidor } = authFunctions();
const apiChat = ref(import.meta.env.VITE_API_CHAT);

export const useChatStore = defineStore('chat', {
    state: (): ChatState => ({
        chat: [] as Chats[],
        bots: [] as Bots[],
        searchText: '',
        url: apiChat.value,
        isReplying: false,
    }),
    getters: {
        getChats: (state): Chats[] => state.chat,
        getBots: (state): Bots[] => state.bots,
        getIsReplying: (state): boolean => state.isReplying,
    },
    actions: {
        async readBots() {
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/bots`,
                });
                this.bots = response.data

                return response
            } catch (error: any) {
                console.error(`Un error ha ocurrido: ${error}`);
                return error;
            }
        },
        async readChats(id: number) {
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/chat/${id}/messages`,
                });
                this.chat = response.data;
                this.searchText = ''; // RESET DEL TEXTO DE BUSQUEDA CUANDO SE CAMBIA LA CONVERSACION
                
                return response
            } catch (error: any) {
                console.error(`Un error ha ocurrido: ${error}`);
                // return { message: error.response.data.error || 'Error al obtener el historial de mensajes' };
                return error
            }
        },  
        async sendMessageAPI(message: string, id: number) {
            this.isReplying = true;
            try {
                const response = await solicitudServidor({
                    method: 'POST',
                    url: `${this.url}/chat/${id}/send`,
                    data: { message: message },
                });
                this.isReplying = false;
                
                return response;
            } catch (error: any) {
                console.error(`Un error ha ocurrido: ${error}`);
                // return { message: error.response.data.error || 'Error al enviar el mensaje' };
                return error;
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
