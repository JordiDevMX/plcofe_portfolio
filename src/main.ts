import { createApp, markRaw } from 'vue';
import App from '@/App.vue';
import router from '@/router';
import { createPinia } from 'pinia';

const app = createApp(App);
const pinia = createPinia();

app.use(router);

// pinia store
pinia.use(({ store }) => {
    store.router = markRaw(router);
});
app.use(pinia);

import { useAuthStore } from '@/stores/authStore';
const authStore = useAuthStore();
// main app css
import '@/assets/css/app.css';

// perfect scrollbar
import PerfectScrollbar from 'vue3-perfect-scrollbar';
app.use(PerfectScrollbar);

//vue-meta
import { createHead } from '@vueuse/head';
const head = createHead();
app.use(head);

// set default settings
import appSetting from '@/app-setting';
appSetting.init();

//vue-i18n
import i18n from '@/i18n';
app.use(i18n);

// popper
import Popper from 'vue3-popper';
app.component('Popper', Popper);

authStore.getUser().finally(() => {
    // Check if the user is logged in
    if (authStore.isLoggedIn) {
        router.push({ name: 'home' }); // Redirect to home if logged in
    } else {
        router.push({ name: 'login' }); // Redirect to login if not logged in
    }
    app.mount('#app');
});
