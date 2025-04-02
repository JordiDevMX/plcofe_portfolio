import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { ChatState, Chats, Bots } from '@/types/chat';
import { ref } from 'vue';

const { solicitudServidor } = authFunctions();
const apiChat = ref(import.meta.env.VITE_API_CHAT)

export const useChatStore = defineStore('chat', {
    state: (): ChatState => ({
        chat: [] as Chats[],
        bots: [] as Bots[],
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
                const data = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/bots`,
                });

                this.bots = data;
                return this.bots;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return [];
            }
        },
        async readChats(id: number) {
            try {
                const data = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/chat/${id}/messages`,
                });

                this.chat = data;
                return this.chat;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return [];
            }
        },
        async sendMessageAPI(message: string, id: number): Promise<Chats | null> {
            this.isReplying = true;
            try {
                const data = await solicitudServidor({
                    method: 'POST',
                    url: `${this.url}/chat/${id}/send`,
                    data: { message: message },
                });

                this.isReplying = false;
                return data;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return null;
            }
        },
    },
});
