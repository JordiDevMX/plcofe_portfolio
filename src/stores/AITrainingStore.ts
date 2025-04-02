import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import { AITrainingState, BotsFiles, BotsKnowledgeFilters } from '@/types/AITraining';
const { solicitudServidor } = authFunctions();
import { ref } from 'vue';

const apiChat = ref(import.meta.env.VITE_API_CHAT);

export const useAITrainingStore = defineStore('aitraining', {
    state: (): AITrainingState => ({
        botsFiles: [] as BotsFiles[],
        botsKnowledgeFilters: {} as BotsKnowledgeFilters,
        url: `${apiChat.value}/knowledge-base`,
    }),

    getters: {
        getBotsFiles: (state): BotsFiles[] => state.botsFiles,
        getBotsKnowledgeFilters: (state): BotsKnowledgeFilters => state.botsKnowledgeFilters,
        getFiles: (state): BotsFiles[] => state.botsFiles.filter((file) => file.bot_id === state.botsKnowledgeFilters.bot_id),
    },

    actions: {
        async readBotsFiles(botId: number) {
            try {
                const data = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/${botId}/files`,
                    params: { ...this.botsKnowledgeFilters },
                });

                this.botsFiles = data;
                return this.botsFiles;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return { message: 'Error al obtener los archivos' };
            }
        },
        async uploadFile(botId: number, file: File) {
            const formFile = new FormData();
            formFile.append('file', file);

            try {
                const data = await solicitudServidor({
                    method: 'POST',
                    url: `${this.url}/${botId}/upload`,
                    data: formFile,
                });

                this.botsFiles = data;
                return this.botsFiles;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return { message: 'Error al subir el archivo' };
            }
        },
        async deleteFile(botId: number, fileId: number) {
            try {
                const data = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${botId}/files/${fileId}`,
                });

                this.botsFiles = data;
                return this.botsFiles;
            } catch (error) {
                console.error(`Un error ha ocurrido: ${error}`);
                return { message: 'Error al eliminar el archivo' };
            }
        },
    },
});
