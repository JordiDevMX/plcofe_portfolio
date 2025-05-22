<template>
    <div>
        <ul class="flex space-x-2 rtl:space-x-reverse">
            <li>
                <router-link to="/Apps/AITraining" class="hover:underline">Apps / {{ $t('ai_training') }}</router-link>
            </li>
        </ul>
        <div class="pt-5 space-y-8">
            <div class="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <section class="panel">
                    <!-- TITULO DE LA SECCION -->
                    <div class="flex items-center justify-between mb-5">
                        <h5 class="font-semibold text-lg dark:text-white-light">Selecciona la IA A Entrenar</h5>
                    </div>
                    <!-- SELECCION DE IA -->
                    <div class="relative w-full">
                        <select
                            v-model="selectedBot"
                            class="form-select border border-[#e0e6ed] dark:border-[#17263c] rounded-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                            @change="handleSelectBot(selectedBot)"
                        >
                            <option v-for="bot in chatStore.getBots" :key="bot.id" :value="bot.id">
                                {{ bot.name }}
                            </option>
                        </select>
                    </div>
                    <div class="my-5">
                        <!-- CONTENEDOR DEL ARCHIVO SUBIDO/A SUBIR -->
                        <div class="relative" :class="{ 'opacity-50 pointer-events-none': !selectedBot }">
                            <div class="flex justify-between items-center mb-3">
                                <!-- TEXTO DE ARCHIVOS PERMITIDOS  -->
                                <label class="text-sm font-medium text-primary dark:text-gray-300">Archivos Permitidos: .pdf, .txt, imágenes</label>
                                <!-- BOTON DE ELIMINAR ARCHIVO -->
                                <button @click="clearFile" class="text-danger hover:text-red-700 text-xl font-bold" title="Limpiar">×</button>
                            </div>

                            <div v-if="!fileToUpload" class="relative border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6">
                                <!-- INPUT QUE RECIBE EL ARCHIVO A SUBIR -->
                                <input
                                    type="file"
                                    ref="fileInput"
                                    @change="handleFileChange"
                                    accept=".pdf,.txt,image/*"
                                    class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                />
                                <div class="text-center">
                                    <!-- IMAGEN DE SUBIDA POR DEFECTO -->
                                    <img src="/assets/images/file-preview.svg" alt="" />
                                    <!-- TEXTO INDICATIVO -->
                                    <div class="mt-4 flex text-sm text-gray-600 dark:text-gray-400 justify-center">
                                        <label class="relative cursor-pointer rounded-md font-medium text-primary hover:text-primary-dark">
                                            <span>Sube un archivo</span>
                                        </label>
                                        <p class="pl-1">o arrastra y suelta aquí</p>
                                    </div>
                                </div>
                            </div>

                            <!-- AREA DE PREVISUALIZACION -->
                            <div v-if="previewUrl" class="mt-4">
                                <div class="relative rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                                    <!-- PREVISUALIZACION DE IMAGENES SUBIDAS-->
                                    <img v-if="isImage" :src="previewUrl" class="max-h-[300px] w-full object-contain" alt="Vista previa" />
                                    <!-- PREVISUALIZACION DE PDFS Y ARCHIVOS DE TEXTO -->
                                    <div v-else class="p-4 flex items-center justify-center min-h-[200px]">
                                        <div class="text-center">
                                            <svg
                                                v-if="isPdf"
                                                xmlns="http://www.w3.org/2000/svg"
                                                class="mx-auto h-12 w-12 text-red-500"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    stroke-width="2"
                                                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                                                />
                                            </svg>
                                            <svg
                                                v-else
                                                xmlns="http://www.w3.org/2000/svg"
                                                class="mx-auto h-12 w-12 text-blue-500"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    stroke-width="2"
                                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                                />
                                            </svg>
                                            <p class="mt-2 text-sm text-gray-500 dark:text-gray-400">{{ fileToUpload?.name }}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <!-- BOTON DE CONFIRMACION DE SUBIDA DE ARCHIVO -->
                            <div v-if="fileToUpload" class="mt-4 flex justify-center">
                                <button @click="submitFile" type="submit" class="btn btn-primary">Confirmar Subida De Archivo</button>
                            </div>
                        </div>
                    </div>
                </section>

                <!-- SECCION DE ARCHIVOS SUBIDOS -->
                <section class="panel">
                    <div class="flex items-center justify-between mb-5">
                        <h5 class="font-semibold text-lg dark:text-white-light">Archivos Subidos</h5>
                    </div>

                    <!-- TABLA DE ARCHIVOS -->
                    <div class="table-responsive mb-5">
                        <table class="table-hover">
                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Tipo</th>
                                    <th>Fecha de subida</th>
                                    <th class="text-center">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-if="botFiles.length === 0">
                                    <td colspan="4" class="text-center">No hay archivos disponibles</td>
                                </tr>
                                <tr v-for="(file, index) in botFiles" :key="file.id">
                                    <td>{{ file.file_name || 'Error al cargar el nombre del archivo' }}</td>
                                    <td>
                                        <span :class="getFileTypeClass(file.file_type)" class="badge">
                                            {{ file.file_type || 'Error al cargar el tipo del archivo' }}
                                        </span>
                                    </td>
                                    <td>{{ formatDate('Chat', file.uploaded_at || 'Error al cargar la fecha') }}</td>
                                    <td class="text-center">
                                        <button
                                            @click="deleteFile(index, file.id)"
                                            class="w-fit p-2 rounded-full dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                                        >
                                            <IconTrash class="text-danger" />
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    </div>
    <ModalWindow ref="modalLoading" is-loading-modal="true" />
</template>

<script setup lang="ts">
    import { ref, onMounted } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import ModalWindow from '@/components/ModalWindow.vue';
    import { useAITrainingStore } from '@/stores/AITrainingStore';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import { customSwal } from '@/mixins/generalfunctions';
    import { useChatStore } from '@/stores/chatStore';
    import { formatDate } from '@/mixins/generalfunctions';
    import { BotsFiles } from '@/types/AITraining';
    import { showActionTakenModal } from '@/mixins/generalfunctions';
    import { useRouter } from 'vue-router';

    useMeta({ title: 'Apps | Entrenamiento de IAs' });

    // INDICADORES DE CARGA
    const modalLoading = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openLoadingModal = () => modalLoading.value?.open();
    const closeLoadingModal = () => modalLoading.value?.close();

    const AITrainingStore = useAITrainingStore();
    const chatStore = useChatStore();
    const fileInput = ref<HTMLInputElement | null>(null);
    const fileToUpload = ref<File | null>(null);
    const previewUrl = ref<string | null>(null);
    const isImage = ref(false);
    const isPdf = ref(false);
    const isTxt = ref(false);
    const botFiles = ref<BotsFiles[]>([]);
    const selectedBot = ref<any>(null);
    const router = useRouter();

    onMounted(async () => {
        try {
            const fetch = await chatStore.readBots();

            switch (fetch.status) {
                case 200:
                    break;
                case 500:
                    router.push({ name: 'error500' });
                    break;
                case 503:
                    router.push({ name: 'error503' });
                    break;
                case 'maintenance':
                    router.push({ name: 'maintenance' });
                    break;
            }
        } catch (error: any) {
            customSwal({
                title: error?.error || 'Error inesperado',
                message: 'Intente de nuevo más tarde',
                icon: 'error',
            });
        }
    });

    const handleSelectBot = async (botId: number) => {
        selectedBot.value = botId;
        const response = await AITrainingStore.readBotsFiles(botId);
        botFiles.value = response.data;
    };

    const getFileTypeClass = (type: string) => {
        if (type.startsWith('image/')) {
            return 'badge-outline-info';
        } else if (type.startsWith('application/pdf')) {
            return 'badge-outline-danger';
        } else if (type.startsWith('text/plain')) {
            return 'badge-outline-secondary';
        } else {
            return 'badge-outline-success';
        }
    };

    const deleteFile = async (index: number, fileId: number) => {
        customSwal({
            title: 'Estas seguro de que quieres eliminar el archivo?',
            icon: 'warning',
            showDenyButton: true,
            confirmButtonText: 'Sí, eliminar',
            denyButtonText: 'Cancelar',
            thenFunction: async (result) => {
                if (result.isConfirmed) {
                    try {
                        botFiles.value.splice(index, 1);
                        openLoadingModal();
                        await AITrainingStore.deleteFile(selectedBot.value, fileId);
                        await AITrainingStore.readBotsFiles(selectedBot.value);
                        closeLoadingModal();
                        showActionTakenModal({
                            title: 'Archivo Eliminado Correctamente!',
                            icon: 'success',
                        });
                    } catch (error) {
                        closeLoadingModal();
                        customSwal({
                            title: 'Un error ha ocurrido al eliminar el archivo',
                            message: `${error}`,
                            icon: 'error',
                        });
                    }
                }
            },
        });
    };

    const handleFileChange = (event: Event) => {
        const target = event.target as HTMLInputElement;
        if (!target.files?.length) return;

        fileToUpload.value = target.files[0];

        // REVISANDO SI ES UN PDF O UNA IMAGEN
        isImage.value = fileToUpload.value.type.startsWith('image/');
        isPdf.value = fileToUpload.value.type === 'application/pdf';
        isTxt.value = fileToUpload.value.type === 'text/plain';

        // CREANDO PREVIEW URL PARA IMAGENES
        if (isImage.value) {
            previewUrl.value = URL.createObjectURL(fileToUpload.value);
        } else {
            previewUrl.value = 'placeholder'; // MUESTRA LA PREVIEW DEL PDF/ARCHIVO DE TEXTO
        }
    };

    const validateFile = () => {
        let errorMessage: string = '';

        // SE QUE ESTO PARECE QUE PODRIA HACERSE CON UN SWITCH, PERO NO PORQUE, SI ALGO CAMBIA AQUI,
        // EL ENVIO DE ARCHIVOS DEJA DE FUNCIONAR. ASI QUE ES MEJOR NO TOCARLO x_x

        if (!fileToUpload.value) {
            errorMessage = 'Selecciona un archivo válido';
        } else if (!selectedBot.value) {
            errorMessage = 'Selecciona un bot válido';
        } else if (botFiles.value.length >= 3) {
            errorMessage = 'Solo se permiten hasta 3 archivos de entrenamiento';
        } else if (!isImage.value && !isPdf.value && !isTxt.value) {
            errorMessage = 'Selecciona una imagen, un PDF o un archivo de texto válido';
        } else if (fileToUpload.value.size > 5000000) {
            errorMessage = 'Selecciona un archivo con un tamaño menor a 5MB';
        }

        if (errorMessage) {
            customSwal({
                title: errorMessage,
                icon: 'error',
            });
            return false;
        }
        return true;
    };

    const submitFile = async () => {
        if (!validateFile()) return;
        // Verificación de tipo para TypeScript
        if (!fileToUpload.value || !selectedBot.value) return;

        openLoadingModal();
        try {
            // MANEJANDO LOGICA DE SUBIDA DE ARCHIVO
            const response = await AITrainingStore.uploadFile(selectedBot.value, fileToUpload.value);

            botFiles.value.push({
                id: response.data.fileId,
                file_name: fileToUpload.value.name,
                file_type: fileToUpload.value.type,
                uploaded_at: new Date().toISOString(),
                bot_id: selectedBot.value,
                file_path: '',
                content: '',
                embedding: [],
            });
            clearFile();
        } catch (error: any) {
            customSwal({
                title: 'Un error ha ocurrido al subir el archivo',
                message: `${error?.error || 'Intenta de nuevo más tarde'}`,
                icon: 'error',
            });
        } finally {
            closeLoadingModal();
            showActionTakenModal({
                title: 'Archivo Subido Correctamente!',
                icon: 'success',
            });
            await AITrainingStore.readBotsFiles(selectedBot.value);
        }
    };
    const clearFile = () => {
        if (fileInput.value) fileInput.value.value = '';
        fileToUpload.value = null;
        previewUrl.value = null;
        isPdf.value = false;
        isTxt.value = false;
        isImage.value = false;
    };
</script>
