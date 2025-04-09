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
        filteredMessages: [] as Chats[],
        searchText: '',
        url: apiChat.value,
        isReplying: false,
    }),
    getters: {
        getChats: (state): Chats[] => state.chat,
        getBots: (state): Bots[] => state.bots,
        getIsReplying: (state): boolean => state.isReplying,
        getFilteredMessages: (state): Chats[] => state.filteredMessages,
    },
    actions: {
        async readBots() {
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/bots`,
                });
                this.bots = response;
                return {data: response, response: {status: 200}}
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return { message: 'Error al obtener los archivos' };
            }
        },
        async readChats(id: number) {
            try {
                const data = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/chat/${id}/messages`,
                });
                this.chat = data;
                this.filterMessages(); // ACTUALIZA LOS MENSAJES FILTRADOS CUANDO SE CARGA EL CHAT
                this.searchText = ''; // RESET DEL TEXTO DE BUSQUEDA CUANDO SE CAMBIA LA CONVERSACION
                return {data: data, response: {status: 200}};
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return { message: 'Error al obtener el historial de mensajes' };
            }
        },
        async sendMessageAPI(message: string, id: number) {
            this.isReplying = true;
            try {
                const data = await solicitudServidor({
                    method: 'POST',
                    url: `${this.url}/chat/${id}/send`,
                    data: { message: message },
                });
                this.isReplying = false;
                return {data: data as Chats, response: {status: 200}};
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return { message: 'Error al enviar el mensaje' };
            }
        },

        addMessage(message: Chats) {
            // AGREGA UN MENSAJE AL ARREGLO DE CHAT
            this.chat.push(message);
            // ACTUALIZA LOS MENSAJES FILTRADOS
            this.filterMessages();
        },
        updateSearchText(text: string) {
            this.searchText = text;
            this.filterMessages();
        },

        updateChat(updatedChat: Chats[]) {
            this.chat = updatedChat;
            this.filterMessages(); // ACTUALIZA LOS MENSAJES FILTRADOS
        },

        filterMessages() {
            if (!this.searchText || this.searchText.trim() === '') {
                this.filteredMessages = [...this.chat];
            } else {
                const searchTerm = this.searchText.toLowerCase();
                this.filteredMessages = this.chat.filter((message) => message.message.toLowerCase().includes(searchTerm));
            }
        },

        clearChat() {
            // RESET DEL ARRAY DE MENSAJES DEL CHAT
            this.chat = [];
            // RESET DEL ARRAY DE MENSAJES FILTRADOS
            this.filteredMessages = [];
            // RESET DEL TEXTO DE BUSQUEDA
            this.searchText = '';
            // RESET DEL ESTADO DE RESPUESTA
            this.isReplying = false;
        },
    },
});
