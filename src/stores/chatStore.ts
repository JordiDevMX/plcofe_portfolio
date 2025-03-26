import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ChatState, Chat, Bots } from '@/types/chat';
const { solicitudServidor } = authFunctions();

export const useChatStore = defineStore('chat', {
    state: (): ChatState => ({
        chat: [] as Chat[],
        bots: [] as Bots[],
        isLoading: true,
        url: '/api/apps/chat',
    }),
    getters: {
        getChats: (state): Chat[] => state.chat,
        getBots: (state): Bots[] => state.bots,
        getIsLoading: (state): boolean => state.isLoading,
    },
    actions: {
        async readBots() {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'GET',
                    url: 'http://134.199.229.163:3000/api/bots/',
                });
                
                this.bots = data;
                this.isLoading = false;
                return this.bots;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                this.isLoading = false;
                return [];
            }
        },
        async readChats() {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'GET',
                    url: 'http://134.199.229.163:3000/api/chat/1/messages',
                });
                
                this.chat = data;
                this.isLoading = false;
                return this.chat;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                this.isLoading = false;
                return [];
            }
        },
        async sendMessage(message: Chat) {
            return true
        },
    },
});
