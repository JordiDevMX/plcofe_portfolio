import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ChatState, ChatUser, ChatMessage } from '@/types/chat';
const { solicitudServidor } = authFunctions();
import chatsFakeData from '@/views/apps/chatsFakeData.json';

export const useChatStore = defineStore('chat', {
    state: (): ChatState => ({
        chats: [] as ChatUser[],
        selectedUser: null,
        isLoading: true,
        url: '/api/apps/chat',
    }),
    getters: {
        getAllChats: (state): ChatUser[] => state.chats,
        getIsLoading: (state): boolean => state.isLoading,
        getSelectedUserChat: (state) => {
            if (state.selectedUser === null) return null;
            return state.chats.find((chat) => chat.id_usuario === state.selectedUser) || null;
        },
        getSelectedUserMessages: (state): ChatMessage[] => {
            if (state.selectedUser === null) return [];
            const selectedChat = state.chats.find((chat) => chat.id_usuario === state.selectedUser);
            return selectedChat ? selectedChat.historial_mensajes : [];
        },
    },
    actions: {
        async read() {
            this.chats = chatsFakeData;
            this.isLoading = false;

            // try {
            //     this.isLoading = true;
            //     const data = await solicitudServidor({
            //         method: 'GET',
            //         url: 'http://134.199.229.163:3000/api/bots/',
            //     });
            //     console.log(data);
            //     // this.chats = data as ChatUser[];
            //     // this.isLoading = false;
            //     return this.chats;
            // } catch (error) {
            //     console.error(`Un error ha ocurrido: ${error}`);
            //     this.isLoading = false;
            //     return [];
            // }
        },
    },
});
