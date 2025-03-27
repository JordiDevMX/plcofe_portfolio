import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ChatState, Chats, Bots } from '@/types/chat';
const { solicitudServidor } = authFunctions();

export const useChatStore = defineStore('chat', {
    state: (): ChatState => ({
        chat: [] as Chats[],
        bots: [] as Bots[],
        isLoading: true,
        url: '/api/apps/chat',
    }),
    getters: {
        getChats: (state): Chats[] => state.chat,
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
        async readChats(id: number) {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'GET',
                    url: `http://134.199.229.163:3000/api/chat/${id}/messages`,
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
        async sendMessageAPI(message: string, id: number): Promise<Chats | null> {
            try {
                this.isLoading = true;
                const data = await solicitudServidor({
                    method: 'POST',
                    url: `http://134.199.229.163:3000/api/chat/${id}/send`,
                    data: { message: message },
                });

                this.isLoading = false;
                return data;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                this.isLoading = false;
                return null;
            }
        },
    },
});
