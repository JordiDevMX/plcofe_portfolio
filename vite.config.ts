import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import vueI18n from '@intlify/vite-plugin-vue-i18n';

export default defineConfig(({ mode }) => {
    // Cargamos las variables de entorno basadas en el modo actual
    const env = loadEnv(mode, process.cwd(), '');

    return {
        plugins: [
            vue(),
            vueI18n({
                include: path.resolve(__dirname, './src/locales/**'),
            }),
        ],
        resolve: {
            alias: {
                '@': path.resolve(__dirname, './src'),
            },
        },
        define: {
            // Exponemos todas las variables de entorno como process.env.VARIABLE
            'process.env': env,
        },
    };
});
