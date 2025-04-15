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
        async readBotsFiles(botId: number): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'GET',
                    url: `${this.url}/${botId}/files`,
                    params: { ...this.botsKnowledgeFilters },
                });
                this.botsFiles = response.data;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al obtener los archivos del bot',
                };
            }
        },
        async uploadFile(botId: number, file: File): Promise<any> {
            const formFile = new FormData();
            formFile.append('file', file);
            try {
                const response = await solicitudServidor({
                    method: 'POST',
                    url: `${this.url}/${botId}/upload`,
                    data: formFile,
                });
                this.botsFiles = response.data;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al subir el archivo'
                };
            }
        },
        async deleteFile(botId: number, fileId: number): Promise<any> {
            try {
                const response = await solicitudServidor({
                    method: 'DELETE',
                    url: `${this.url}/${botId}/files/${fileId}`,
                });
                this.botsFiles = response.data;
                return {
                    ok: true,
                    status: response.status || 200,
                    data: response.data,
                    error: null,
                };
            } catch (error: any) {
                console.error(`Ha ocurrido un error: ${error}`);
                throw {
                    ok: false,
                    status: error?.response?.status,
                    data: error?.response?.data,
                    error: error?.response?.data?.message || 'Error al eliminar el archivo',
                };
            }
        },
    },
});
