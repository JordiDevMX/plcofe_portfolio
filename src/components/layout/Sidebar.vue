<template>
    <div :class="{ 'dark text-white-dark': store.semidark }">
        <nav class="sidebar fixed min-h-screen h-full top-0 bottom-0 w-[260px] shadow-[5px_0_25px_0_rgba(94,92,154,0.1)] z-50 transition-all duration-300">
            <div class="bg-white dark:bg-[#0e1726] h-full">
                <div class="flex justify-between items-center px-4 py-3">
                    <router-link to="/" class="main-logo flex items-center shrink-0">
                        <img class="w-36 ml-[5px] flex-none" src="../../assets/images/logo.png" alt="" />
                        <!-- <span class="text-2xl ltr:ml-1.5 rtl:mr-1.5 font-semibold align-middle lg:inline dark:text-white-light">MENU</span> -->
                    </router-link>
                    <a
                        href="javascript:;"
                        class="collapse-icon w-8 h-8 rounded-full flex items-center hover:bg-gray-500/10 dark:hover:bg-dark-light/10 dark:text-white-light transition duration-300 rtl:rotate-180 hover:text-primary"
                        @click="store.toggleSidebar()"
                    >
                        <icon-carets-down class="m-auto rotate-90" />
                    </a>
                </div>
                <perfect-scrollbar
                    :options="{
                        swipeEasing: true,
                        wheelPropagation: false,
                    }"
                    class="h-[calc(100vh-80px)] relative"
                >
                    <ul class="relative font-semibold space-y-0.5 p-4 py-0">
                        <h2 class="py-3 px-7 flex items-center uppercase font-extrabold bg-white-light/30 dark:bg-dark dark:bg-opacity-[0.08] -mx-4 mb-1">
                            <icon-menu-dashboard class="w-4 h-5 flex-none hidden" />
                            <span>Productos</span>
                        </h2>

                        <li class="nav-item">
                            <ul>
                                <li class="nav-item">
                                    <router-link
                                        to="/productos"
                                        :class="{ active: activeDropdown === 'productos' }"
                                        @click="() => handleMenuClick('productos')"
                                    >
                                        <div class="flex items-center">
                                            <icon-menu-invoice class="group-hover:!text-primary shrink-0" />

                                            <span class="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">
                                                {{ $t('products') }}
                                            </span>
                                        </div>
                                    </router-link>
                                </li>
                                <!-- DROPDOWN DE ORDENES -->
                                <li class="menu nav-item" data-dropdown="ordenes">
                                    <button
                                        type="button"
                                        class="nav-link group w-full"
                                        :class="{ active: activeDropdown === 'ordenes' }"
                                        @click="() => handleMenuClick(activeDropdown === 'ordenes' ? null : 'ordenes')"
                                    >
                                        <div class="flex items-center">
                                            <IconMenuForms class="group-hover:!text-primary shrink-0" />

                                            <span class="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">Ordenes</span>
                                        </div>
                                        <div :class="{ 'rtl:rotate-90 -rotate-90': activeDropdown !== 'ordenes' }">
                                            <icon-caret-down />
                                        </div>
                                    </button>
                                    <vue-collapsible :isOpen="activeDropdown === 'ordenes'">
                                        <ul class="sub-menu text-gray-500">
                                            <li>
                                                <router-link to="/Ordenes" @click="() => handleMenuClick('ordenes')">{{ $t('orders/budget') }}</router-link>
                                            </li>
                                            <li>
                                                <router-link to="/OrdenesEspeciales" @click="() => handleMenuClick('ordenes')">
                                                    {{ $t('special_orders') }}
                                                </router-link>
                                            </li>
                                        </ul>
                                    </vue-collapsible>
                                </li>

                                <!-- DROPDOWN DE CATÁLOGOS -->
                                <li class="menu nav-item" data-dropdown="catalogos">
                                    <button
                                        type="button"
                                        class="nav-link group w-full"
                                        :class="{ active: activeDropdown === 'catalogos' }"
                                        @click="() => handleMenuClick(activeDropdown === 'catalogos' ? null : 'catalogos')"
                                    >
                                        <div class="flex items-center">
                                            <IconMenuDocumentation class="group-hover:!text-primary shrink-0" />

                                            <span class="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">Catálogos</span>
                                        </div>
                                        <div :class="{ 'rtl:rotate-90 -rotate-90': activeDropdown !== 'catalogos' }">
                                            <icon-caret-down />
                                        </div>
                                    </button>
                                    <vue-collapsible :isOpen="activeDropdown === 'catalogos'">
                                        <ul class="sub-menu text-gray-500">
                                            <li>
                                                <router-link to="/Catalog/Categorias" @click="() => handleMenuClick('catalogos')">Categorías</router-link>
                                            </li>
                                            <li>
                                                <router-link to="/Catalog/Conditions" @click="() => handleMenuClick('catalogos')">
                                                    {{ $t('conditions') }}
                                                </router-link>
                                            </li>
                                            <li>
                                                <router-link to="/Catalog/Manufacturer" @click="() => handleMenuClick('catalogos')">
                                                    {{ $t('manufacturers') }}
                                                </router-link>
                                            </li>
                                            <li>
                                                <router-link to="/Catalog/Series" @click="() => handleMenuClick('catalogos')">
                                                    {{ $t('series') }}
                                                </router-link>
                                            </li>
                                            <li>
                                                <router-link to="/Catalog/Cdfis" @click="() => handleMenuClick('catalogos')">
                                                    {{ $t('cdfis') }}
                                                </router-link>
                                            </li>
                                            <li>
                                                <router-link to="/Catalog/Order-Status" @click="() => handleMenuClick('catalogos')">
                                                    {{ $t('order_status') }}
                                                </router-link>
                                            </li>
                                            <li>
                                                <router-link to="/Catalog/Subcategories" @click="() => handleMenuClick('catalogos')">
                                                    {{ $t('subcategories') }}
                                                </router-link>
                                            </li>
                                            <li>
                                                <router-link to="/Catalog/Order-Types" @click="() => handleMenuClick('catalogos')">
                                                    {{ $t('order_types') }}
                                                </router-link>
                                            </li>
                                            <li>
                                                <router-link to="/Catalog/Clients" @click="() => handleMenuClick('catalogos')">
                                                    {{ $t('clients') }}
                                                </router-link>
                                            </li>
                                        </ul>
                                    </vue-collapsible>
                                </li>
                                <!-- DROPDOWN DE APPS -->
                                <li class="menu nav-item" data-dropdown="apps">
                                    <button
                                        type="button"
                                        class="nav-link group w-full"
                                        :class="{ active: activeDropdown === 'apps' }"
                                        @click="() => handleMenuClick(activeDropdown === 'apps' ? null : 'apps')"
                                    >
                                        <div class="flex items-center">
                                            <IconMenuApps class="group-hover:!text-primary shrink-0" />

                                            <span class="ltr:pl-3 rtl:pr-3 text-black dark:text-[#506690] dark:group-hover:text-white-dark">Apps</span>
                                        </div>
                                        <div :class="{ 'rtl:rotate-90 -rotate-90': activeDropdown !== 'apps' }">
                                            <icon-caret-down />
                                        </div>
                                    </button>
                                    <vue-collapsible :isOpen="activeDropdown === 'apps'">
                                        <ul class="sub-menu text-gray-500">
                                            <li>
                                                <router-link to="/apps/chats" class="group" @click="() => handleMenuClick('apps')">
                                                    <div class="flex items-center">
                                                        <IconChat
                                                            :class="{ '!text-primary': $route.path === '/apps/chats', 'group-hover:!text-primary': true }"
                                                        />
                                                        <span class="ltr:pl-3 rtl:pr-3">
                                                            {{ $t('chat') }}
                                                        </span>
                                                    </div>
                                                </router-link>
                                            </li>
                                            <li>
                                                <router-link to="/Apps/AITraining" @click="() => handleMenuClick('apps')">{{ $t('ai_training') }}</router-link>
                                            </li>
                                        </ul>
                                    </vue-collapsible>
                                </li>
                            </ul>
                        </li>
                    </ul>
                </perfect-scrollbar>
            </div>
        </nav>
    </div>
</template>

<script lang="ts" setup>
    import { ref, onMounted } from 'vue';
    import { useRouter } from 'vue-router';
    import { useAppStore } from '@/stores/index';
    import VueCollapsible from 'vue-height-collapsible/vue3';

    // ICONS
    import IconCaretsDown from '@/components/icon/icon-carets-down.vue';
    import IconMenuDashboard from '@/components/icon/menu/icon-menu-dashboard.vue';
    import IconMinus from '@/components/icon/icon-minus.vue';
    import IconMenuContacts from '@/components/icon/menu/icon-menu-contacts.vue';
    import IconMenuInvoice from '@/components/icon/menu/icon-menu-invoice.vue';
    import IconCaretDown from '@/components/icon/icon-caret-down.vue';
    import IconMenuCalendar from '@/components/icon/menu/icon-menu-calendar.vue';
    import IconChat from '@/components/icon/menu/icon-menu-chat.vue';
    import IconMenuApps from '../icon/menu/icon-menu-apps.vue';
    import IconMenuForms from '../icon/menu/icon-menu-forms.vue';
    import IconMenuDocumentation from '../icon/menu/icon-menu-documentation.vue';
    import IconMenuUsers from '../icon/menu/icon-menu-users.vue';

    const store = useAppStore();
    const route = useRouter();
    const activeDropdown: String | any = ref('');

    onMounted(() => {
        const path = route.currentRoute.value.path;
        const selector = document.querySelector(`.sidebar ul a[href="${path}"]`);
        if (!selector) return;
        selector.classList.add('active');
        const parentMenu = selector.closest('li.menu.nav-item'); // BUSCA EL LI PADRE QUE ES UN MENÚ
        if (!parentMenu) return;
        // BUSCA EL ID DEL DROPDOWN DEL ATRIBUTO data-dropdown
        const dropdownId = parentMenu.getAttribute('data-dropdown');
        if (!dropdownId) return;
        // ESTABLECE DIRECTAMENTE EL ESTADO DEL DROPDOWN ACTIVO
        activeDropdown.value = dropdownId;
    });

    const handleMenuClick = (dropdownId: string | null = null) => {
        // Cambia el menú activo
        if (!dropdownId) return;
        activeDropdown.value = dropdownId;

        // Cierra el sidebar en móvil si es necesario
        if (window.innerWidth < 1024) {
            store.toggleSidebar();
        }
    };
</script>
