<template>
    <div>
        <div class="flex gap-5 relative sm:h-[calc(100vh_-_150px)] h-full sm:min-h-0" :class="{ 'min-h-[999px]': isShowChatMenu }">
            <div
                class="shadow-md dark:shadow-md border border-gray-100 dark:border-slate-700 panel p-4 flex-none max-w-xs w-full absolute xl:relative z-10 space-y-4 h-full hidden xl:block overflow-hidden"
                :class="isShowChatMenu && '!block !overflow-y-auto'"
            >
                <div class="flex justify-between items-center">
                    <div class="flex items-center">
                        <div class="flex-shrink-0 relative">
                            <img :src="`${loginUser.image_url || '/assets/images/user-profile.jpeg'}`" class="rounded-full h-12 w-12 object-cover" />
                            <!-- INDICADOR DE USUARIO ACTIVO EN PANEL-->
                            <!-- <template v-if="person.active">
                                <div class="absolute bottom-0 ltr:right-0 rtl:left-0">
                                    <div class="w-4 h-4 bg-success rounded-full"></div>
                                </div>
                            </template> -->
                        </div>
                        <div class="mx-3">
                            <p class="mb-1 font-semibold">{{ loginUser.name || 'Usuario Logueado' }}</p>
                            <p class="text-xs text-white-dark">{{ loginUser.designation || 'PLLCO Employee' }}</p>
                        </div>
                    </div>
                </div>
                <div class="relative">
                    <input type="text" class="form-input peer ltr:pr-9 rtl:pl-9" placeholder="Buscar..." v-model="searchUser" />
                    <div class="absolute ltr:right-2 rtl:left-2 top-1/2 -translate-y-1/2 peer-focus:text-primary">
                        <icon-search />
                    </div>
                </div>
                <!-- ICONOS DE CHATS, LLAMADAS, CONTACTOS Y NOTIFICACIONES -->
                <!-- <div class="flex justify-between items-center text-xs">
                    <button type="button" class="hover:text-primary">
                        <icon-messages-dot class="mx-auto mb-1" />
                        Chats
                    </button>

                    <button type="button" class="hover:text-primary">
                        <icon-phone class="mx-auto mb-1" />
                        Llamadas
                    </button>

                    <button type="button" class="hover:text-primary">
                        <icon-user-plus class="mx-auto mb-1" />
                        Contactos
                    </button>

                    <button type="button" class="hover:text-primary">
                        <icon-bell class="w-5 h-5 mx-auto mb-1" />
                        Notificaciones
                    </button>
                </div> -->
                <!-- RAYITA GRIS QUE SEPARA EL INPUT DE BUSQUEDA DE LOS CHATS -->
                <div class="h-px w-full border-b border-[#e0e6ed] dark:border-[#1b2e4b]"></div>
                <!-- MENU PARA SELECCIONAR EL CHAT -->
                <div class="!mt-0">
                    <perfect-scrollbar
                        :options="{
                            swipeEasing: true,
                            wheelPropagation: false,
                        }"
                        class="chat-users relative h-full min-h-[100px] sm:h-[calc(100vh_-_357px)] space-y-0.5 ltr:pr-3.5 rtl:pl-3.5 ltr:-mr-3.5 rtl:-ml-3.5"
                    >
                        <template v-for="person in searchUsers" :key="person.user_id">
                            <button
                                type="button"
                                class="w-full flex justify-between items-center p-2 hover:bg-gray-100 dark:hover:bg-[#050b14] rounded-md dark:hover:text-primary hover:text-primary"
                                :class="{
                                    'bg-gray-100 dark:bg-[#050b14] dark:text-primary text-primary':
                                        selectedUser && selectedUser.id === person.id,
                                }"
                                @click="selectUser(person)"
                            >
                            <!-- PREVIEW DEL CHAT -->
                                <div class="flex-1">
                                    <div class="flex items-center">
                                        <div class="flex-shrink-0 relative">
                                            <!-- FIXME: SE NECESITA USAR UNA IMAGEN DE BOT POR DEFECTO REAL -->
                                            <img :src="`${person.image_url || 'https://static.vecteezy.com/system/resources/previews/021/059/825/large_2x/chatgpt-logo-chat-gpt-icon-on-green-background-free-vector.jpg'}`" class="rounded-full h-12 w-12 object-cover" />
                                            <!-- INDICADOR DE USUARIO ACTIVO EN PANEL-->
                                            <!-- <template v-if="person.active">
                                                <div class="absolute bottom-0 ltr:right-0 rtl:left-0">
                                                    <div class="w-4 h-4 bg-success rounded-full"></div>
                                                </div>
                                            </template> -->
                                        </div>
                                        <div class="mx-3 ltr:text-left rtl:text-right">
                                            <p class="mb-1 font-semibold">{{ person.name || 'Usuario Receptor' }}</p>
                                            <p class="text-xs text-white-dark truncate max-w-[185px]">{{ person.last_message || 'Mensajes No Encontrados' }}</p>
                                        </div>
                                    </div>
                                </div>
                                <div class="font-semibold whitespace-nowrap text-[9px] text-white-dark dark:text-gray-500">
                                    <p>{{ formatDate('Chat', formatDate('Chat', person.created_at)) || 'Hora no encontrada' }}</p>
                                </div>
                            </button>
                        </template>
                    </perfect-scrollbar>
                </div>
            </div>
            <div
                class="bg-black/60 z-[5] w-full h-full absolute rounded-md hidden"
                :class="isShowChatMenu && '!block xl:!hidden'"
                @click="isShowChatMenu = !isShowChatMenu"
            ></div>
            <div class="panel p-0 flex-1">
                <template v-if="!isShowUserChat">
                    <div class="flex items-center justify-center h-full relative p-4">
                        <button
                            type="button"
                            class="xl:hidden absolute top-4 ltr:left-4 rtl:right-4 hover:text-primary"
                            @click="isShowChatMenu = !isShowChatMenu"
                        >
                            <icon-menu />
                        </button>

                        <div class="py-8 flex items-center justify-center flex-col">
                            <!-- LA IMAGEN REPRESENTATIVA DE LOS CHATS CUANDO EL USUARO NO HA SELECCIONADO NINGUNO -->
                            <div class="w-[280px] md:w-[430px] mb-8 h-[calc(100vh_-_320px)] min-h-[120px] text-white dark:text-[#0e1726]">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    data-name="Layer 1"
                                    class="w-full h-full"
                                    viewBox="0 0 891.29496 745.19434"
                                    xmlns:xlink="http://www.w3.org/1999/xlink"
                                >
                                    <ellipse
                                        cx="418.64354"
                                        cy="727.19434"
                                        rx="352"
                                        ry="18"
                                        :fill="store.theme === 'dark' || store.isDarkMode ? '#888ea8' : '#e6e6e6'"
                                    />
                                    <path
                                        d="M778.64963,250.35008h-3.99878V140.80476a63.40187,63.40187,0,0,0-63.4018-63.40193H479.16232a63.40188,63.40188,0,0,0-63.402,63.4017v600.9744a63.40189,63.40189,0,0,0,63.4018,63.40192H711.24875a63.40187,63.40187,0,0,0,63.402-63.40168V328.32632h3.99878Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="#3f3d56"
                                    />
                                    <path
                                        d="M761.156,141.24713v600.09a47.35072,47.35072,0,0,1-47.35,47.35h-233.2a47.35084,47.35084,0,0,1-47.35-47.35v-600.09a47.3509,47.3509,0,0,1,47.35-47.35h28.29a22.50659,22.50659,0,0,0,20.83,30.99h132.96a22.50672,22.50672,0,0,0,20.83-30.99h30.29A47.35088,47.35088,0,0,1,761.156,141.24713Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="currentColor"
                                    />
                                    <path
                                        d="M686.03027,400.0032q-2.32543,1.215-4.73047,2.3-2.18994.99-4.4497,1.86c-.5503.21-1.10987.42-1.66992.63a89.52811,89.52811,0,0,1-13.6001,3.75q-3.43506.675-6.96,1.06-2.90991.33-5.87989.47c-1.41015.07-2.82031.1-4.24023.1a89.84124,89.84124,0,0,1-16.75977-1.57c-1.44043-.26-2.85009-.57-4.26025-.91a88.77786,88.77786,0,1,1,123.18018-32.47Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="#3f3d56"
                                    />
                                    <path
                                        d="M624.2595,268.86254c-.47244-4.968-6.55849-8.02647-11.3179-6.52583s-7.88411,6.2929-8.82863,11.19308a16.0571,16.0571,0,0,0,2.16528,12.12236c2.40572,3.46228,6.82664,5.623,10.95,4.74406,4.70707-1.00334,7.96817-5.59956,8.90127-10.32105s.00667-9.58929-.91854-14.31234Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="#2f2e41"
                                    />
                                    <path
                                        d="M691.24187,275.95964c-.47245-4.968-6.5585-8.02646-11.3179-6.52582s-7.88412,6.29289-8.82864,11.19307a16.05711,16.05711,0,0,0,2.16529,12.12236c2.40571,3.46228,6.82663,5.623,10.95,4.74406,4.70707-1.00334,7.96817-5.59955,8.90127-10.32105s.00667-9.58929-.91853-14.31234Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="#2f2e41"
                                    />
                                    <path
                                        d="M488.93638,356.14169a4.47525,4.47525,0,0,1-3.30664-1.46436L436.00767,300.544a6.02039,6.02039,0,0,0-4.42627-1.94727H169.3618a15.02615,15.02615,0,0,1-15.00928-15.00927V189.025a15.02615,15.02615,0,0,1,15.00928-15.00927H509.087A15.02615,15.02615,0,0,1,524.0963,189.025v94.5625A15.02615,15.02615,0,0,1,509.087,298.59676h-9.63135a6.01157,6.01157,0,0,0-6.00464,6.00489v47.0332a4.474,4.474,0,0,1-2.87011,4.1958A4.52563,4.52563,0,0,1,488.93638,356.14169Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="currentColor"
                                    />
                                    <path
                                        d="M488.93638,356.14169a4.47525,4.47525,0,0,1-3.30664-1.46436L436.00767,300.544a6.02039,6.02039,0,0,0-4.42627-1.94727H169.3618a15.02615,15.02615,0,0,1-15.00928-15.00927V189.025a15.02615,15.02615,0,0,1,15.00928-15.00927H509.087A15.02615,15.02615,0,0,1,524.0963,189.025v94.5625A15.02615,15.02615,0,0,1,509.087,298.59676h-9.63135a6.01157,6.01157,0,0,0-6.00464,6.00489v47.0332a4.474,4.474,0,0,1-2.87011,4.1958A4.52563,4.52563,0,0,1,488.93638,356.14169ZM169.3618,176.01571A13.024,13.024,0,0,0,156.35252,189.025v94.5625a13.024,13.024,0,0,0,13.00928,13.00927H431.5814a8.02436,8.02436,0,0,1,5.90039,2.59571l49.62208,54.1333a2.50253,2.50253,0,0,0,4.34716-1.69092v-47.0332a8.0137,8.0137,0,0,1,8.00464-8.00489H509.087a13.024,13.024,0,0,0,13.00928-13.00927V189.025A13.024,13.024,0,0,0,509.087,176.01571Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="#3f3d56"
                                    />
                                    <circle cx="36.81601" cy="125.19345" r="13.13371" fill="#6c63ff" />
                                    <path
                                        d="M493.76439,275.26947H184.68447a7.00465,7.00465,0,1,1,0-14.00929H493.76439a7.00465,7.00465,0,0,1,0,14.00929Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        :fill="store.theme === 'dark' || store.isDarkMode ? '#888ea8' : '#e6e6e6'"
                                    />
                                    <path
                                        d="M393.07263,245.49973H184.68447a7.00465,7.00465,0,1,1,0-14.00929H393.07263a7.00464,7.00464,0,0,1,0,14.00929Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        :fill="store.theme === 'dark' || store.isDarkMode ? '#888ea8' : '#e6e6e6'"
                                    />
                                    <path
                                        d="M709.41908,676.83065a4.474,4.474,0,0,1-2.87011-4.1958v-47.0332a6.01157,6.01157,0,0,0-6.00464-6.00489H690.913a15.02615,15.02615,0,0,1-15.00928-15.00927V510.025A15.02615,15.02615,0,0,1,690.913,495.01571H1030.6382a15.02615,15.02615,0,0,1,15.00928,15.00928v94.5625a15.02615,15.02615,0,0,1-15.00928,15.00927H768.4186a6.02039,6.02039,0,0,0-4.42627,1.94727l-49.62207,54.1333a4.47525,4.47525,0,0,1-3.30664,1.46436A4.52563,4.52563,0,0,1,709.41908,676.83065Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="currentColor"
                                    />
                                    <path
                                        d="M709.41908,676.83065a4.474,4.474,0,0,1-2.87011-4.1958v-47.0332a6.01157,6.01157,0,0,0-6.00464-6.00489H690.913a15.02615,15.02615,0,0,1-15.00928-15.00927V510.025A15.02615,15.02615,0,0,1,690.913,495.01571H1030.6382a15.02615,15.02615,0,0,1,15.00928,15.00928v94.5625a15.02615,15.02615,0,0,1-15.00928,15.00927H768.4186a6.02039,6.02039,0,0,0-4.42627,1.94727l-49.62207,54.1333a4.47525,4.47525,0,0,1-3.30664,1.46436A4.52563,4.52563,0,0,1,709.41908,676.83065ZM690.913,497.01571A13.024,13.024,0,0,0,677.9037,510.025v94.5625A13.024,13.024,0,0,0,690.913,617.59676h9.63135a8.0137,8.0137,0,0,1,8.00464,8.00489v47.0332a2.50253,2.50253,0,0,0,4.34716,1.69092l49.62208-54.1333a8.02436,8.02436,0,0,1,5.90039-2.59571h262.2196a13.024,13.024,0,0,0,13.00928-13.00927V510.025a13.024,13.024,0,0,0-13.00928-13.00927Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="#3f3d56"
                                    />
                                    <path
                                        d="M603.53027,706.11319a89.06853,89.06853,0,0,1-93.65039,1.49,54.12885,54.12885,0,0,1,9.40039-12.65,53.43288,53.43288,0,0,1,83.90967,10.56994C603.2998,705.71316,603.41992,705.91318,603.53027,706.11319Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="#6c63ff"
                                    />
                                    <circle cx="398.44256" cy="536.68841" r="44.20157" fill="#2f2e41" />
                                    <circle
                                        cx="556.81859"
                                        cy="629.4886"
                                        r="32.89806"
                                        transform="translate(-416.96496 738.72884) rotate(-61.33685)"
                                        fill="#ffb8b8"
                                    />
                                    <path
                                        d="M522.25039,608.79582a44.74387,44.74387,0,0,0,25.57085,7.9025,27.41946,27.41946,0,0,1-10.8677,4.47107,90.22316,90.22316,0,0,0,36.85334.20707,23.852,23.852,0,0,0,7.71488-2.64973,9.76352,9.76352,0,0,0,4.762-6.36865c.80855-4.61909-2.7907-8.81563-6.53113-11.64387a48.17616,48.17616,0,0,0-40.4839-8.08981c-4.52231,1.169-9.05265,3.144-11.99,6.77579s-3.80746,9.23076-1.0089,12.97052Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="#2f2e41"
                                    />
                                    <path
                                        d="M555.5,721.17319a89.97205,89.97205,0,1,1,48.5708-14.21875A89.87958,89.87958,0,0,1,555.5,721.17319Zm0-178a88.00832,88.00832,0,1,0,88,88A88.09957,88.09957,0,0,0,555.5,543.17319Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        fill="#3f3d56"
                                    />
                                    <circle cx="563.81601" cy="445.19345" r="13.13371" fill="#6c63ff" />
                                    <path
                                        d="M1020.76439,595.26947H711.68447a7.00465,7.00465,0,1,1,0-14.00929h309.07992a7.00464,7.00464,0,0,1,0,14.00929Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        :fill="store.theme === 'dark' || store.isDarkMode ? '#888ea8' : '#e6e6e6'"
                                    />
                                    <path
                                        d="M920.07263,565.49973H711.68447a7.00465,7.00465,0,1,1,0-14.00929H920.07263a7.00465,7.00465,0,0,1,0,14.00929Z"
                                        transform="translate(-154.35252 -77.40283)"
                                        :fill="store.theme === 'dark' || store.isDarkMode ? '#888ea8' : '#e6e6e6'"
                                    />
                                    <ellipse
                                        cx="554.64354"
                                        cy="605.66091"
                                        rx="24.50394"
                                        ry="2.71961"
                                        :fill="store.theme === 'dark' || store.isDarkMode ? '#888ea8' : '#e6e6e6'"
                                    />
                                    <ellipse
                                        cx="335.64354"
                                        cy="285.66091"
                                        rx="24.50394"
                                        ry="2.71961"
                                        :fill="store.theme === 'dark' || store.isDarkMode ? '#888ea8' : '#e6e6e6'"
                                    />
                                </svg>
                            </div>
                            <div class="block xl:hidden">
                                <button @click="isShowChatMenu = !isShowChatMenu" class="w-full">
                                    <p
                                        class="flex justify-center items-center bg-white-dark/20 p-2 font-semibold rounded-md max-w-[190px] mx-auto hover:bg-primary/20 active:bg-primary/40 dark:hover:bg-primary-light/20 dark:active:bg-primary-light/40"
                                    >
                                        <icon-message class="ltr:mr-2 rtl:ml-2" />
                                        Click Aquí Para Abrir Los Chats
                                    </p>
                                </button>
                            </div>
                            <div class="hidden xl:block">
                                <p class="flex justify-center items-center text-center bg-white-dark/20 p-2 font-semibold rounded-md max-w-[190px] mx-auto">
                                    <icon-message class="ltr:mr-2 rtl:ml-2" />
                                    Haz Click A Un Usuario Para Chatear
                                </p>
                            </div>
                        </div>
                    </div>
                </template>
                <!-- INTERFAZ DEL CHAT SELECCIONADO -->
                <template v-if="isShowUserChat && selectedUserMsgs && selectedUser">
                    <div class="relative h-full">
                        <div class="flex justify-between items-center p-4">
                            <!-- CHAT SELECCIONADO: IMAGEN Y NOMBRE -->
                            <div class="flex items-center space-x-2 rtl:space-x-reverse">
                                <button type="button" class="xl:hidden hover:text-primary" @click="isShowChatMenu = !isShowChatMenu">
                                    <icon-menu />
                                </button>
                                <div class="relative flex-none">
                                    <!-- FIXME: SE NECESITA USAR UNA IMAGEN POR DEFECTO REAL -->
                                    <img :src="`${selectedUser.image_url || 'https://static.vecteezy.com/system/resources/previews/021/059/825/large_2x/chatgpt-logo-chat-gpt-icon-on-green-background-free-vector.jpg'}`" class="rounded-full w-10 h-10 sm:h-12 sm:w-12 object-cover" />
                                    <!-- INDICADOR DE USUARIO ACTIVO EN CHAT SELECCIONADO-->
                                    <!-- <div class="absolute bottom-0 ltr:right-0 rtl:left-0">
                                        <div class="w-4 h-4 bg-success rounded-full"></div>
                                    </div> -->
                                </div>
                                <div class="mx-3">
                                    <p class="font-semibold">{{ selectedUser.name || 'Usuario Receptor' }}</p>
                                    <!-- INDICADOR DE SI EL USUARIO ESTA ACTIVO O FUE VISTO POR ULTIMA VEZ A LAS...-->
                                    <!-- <p class="text-white-dark text-xs">
                                        {{ selectedUser.active ? 'Active now' : 'Last seen at ' + selectedUser.hora }}
                                    </p> -->
                                </div>
                            </div>
                            <!-- CHAT SELECCIONADO: ACCIONES -->
                            <div class="flex sm:gap-5 gap-3">
                                <div class="relative">
                                    <input type="text" class="form-input peer ltr:pr-9 rtl:pl-9" placeholder="Buscar Mensaje" v-model="searchMessage" />
                                    <div class="absolute ltr:right-2 rtl:left-2 top-1/2 -translate-y-1/2 peer-focus:text-primary">
                                        <icon-search />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <!-- RAYITA GRIS QUE SEPARA EL USUARIO CON EL QUE SE ESTA CHATEANDO DE EL HISTORIAL DE CHATS -->
                        <div class="h-px w-full border-b border-[#e0e6ed] dark:border-[#1b2e4b]"></div>
                        <!-- CHAT ACTUAL -->
                        <perfect-scrollbar class="relative h-[calc(100vh_-_380px)] sm:h-[calc(100vh_-_300px)] chat-conversation-box pb-20">
                            <div class="space-y-5 p-4 sm:pb-0 pb-[68px] sm:min-h-[300px] min-h-[400px]">
                                <div class="block m-6 mt-0">
                                    <h4 class="text-xs text-center border-b border-[#f4f4f4] dark:border-gray-800 relative">
                                        <span class="relative top-2 px-3 bg-white dark:bg-[#0e1726]">
                                            {{ formatDate('Chat', selectedUserMsgs[0].timestamp) || 'Hora no encontrada' }}
                                        </span>
                                    </h4>
                                </div>
                                <template v-for="(chat, index) in selectedUserMsgs" :key="index">
                                    <template v-if="chat?.message">
                                        <div class="flex items-start gap-3" :class="{ 'justify-end': chat.sender === 'user' }">
                                            <div class="flex-none" :class="{ 'order-2': chat.sender === 'user' }">
                                                <!-- FIXME: SE NECESITA USAR UNA IMAGEN DE USUARIO POR DEFECTO REAL-->
                                                <template v-if="chat.sender === 'user'">
                                                    <img :src="`${loginUser.image_url || '/assets/images/user-profile.jpeg'}`" class="rounded-full h-10 w-10 object-cover" />
                                                </template>
                                                <!-- FIXME: SE NECESITA USAR UNA IMAGEN DE RECIPIENTE POR DEFECTO REAL -->
                                                <template v-if="chat.sender !== 'user'">
                                                    <img :src="`${selectedUser.image_url || 'https://static.vecteezy.com/system/resources/previews/021/059/825/large_2x/chatgpt-logo-chat-gpt-icon-on-green-background-free-vector.jpg'}`" class="rounded-full h-10 w-10 object-cover" />
                                                </template>
                                            </div>
                                            <div class="space-y-2">
                                                <div class="flex items-center gap-3">
                                                    <div
                                                        class="dark:bg-gray-800 p-4 py-2 rounded-md bg-black/10"
                                                        :class="
                                                            chat.sender === 'user'
                                                                ? 'ltr:rounded-br-none rtl:rounded-bl-none !bg-primary text-white'
                                                                : 'ltr:rounded-bl-none rtl:rounded-br-none'
                                                        "
                                                    >
                                                        {{ chat.message || 'Mensaje no encontrado' }}
                                                    </div>
                                                    <!-- EMOJI PARA REACCIONAR AL MENSAJE-->
                                                    <!-- <div :class="{ hidden: selectedUser.user_id === chat.id }">
                                                            <icon-mood-smile class="hover:text-primary" />
                                                        </div> -->
                                                </div>
                                                <div class="text-xs text-white-dark" :class="{ 'ltr:text-right rtl:text-left': chat.sender === 'user' }">
                                                    {{ chat.timestamp ? formatDate('Chat', chat.timestamp) : 'Hora no encontrada' }}
                                                </div>
                                            </div>
                                        </div>
                                    </template>
                                </template>
                            </div>
                        </perfect-scrollbar>
                        <div class="p-4 absolute bottom-0 left-0 w-full bg-white dark:bg-[#0e1726] border-t border-[#e0e6ed] dark:border-[#1b2e4b]">
                            <!-- ACCIONES DEL CHAT -->
                            <div class="sm:flex w-full space-x-3 rtl:space-x-reverse items-center">
                                <div class="relative flex-1">
                                    <!-- INPUT DE MENSAJE -->
                                    <perfect-scrollbar class="max-h-36">
                                        <textarea
                                            class="form-textarea rounded-2xl border-0 bg-[#f4f4f4] pr-12 focus:outline-none py-2 resize-none min-h-10 max-h-28 w-full scrollbar-none scrollbar-none::webkit-scrollbar"
                                            placeholder="Escribe un mensaje..."
                                            v-model="textMessage"
                                            @keyup.enter.exact="sendMessage()"
                                            @input="autoResize"
                                        ></textarea>
                                    </perfect-scrollbar>
                                    <!-- BOTON PARA ENVIAR EMOJIS EN EL CHAT-->
                                    <!-- <button type="button" class="absolute ltr:left-4 rtl:right-4 top-1/2 -translate-y-1/2 hover:text-primary">
                                        <icon-mood-smile />
                                    </button> -->
                                    <button
                                        type="button"
                                        class="absolute ltr:right-4 rtl:left-4 top-1/2 -translate-y-1/2 hover:text-primary"
                                        title="Enviar Mensaje"
                                        @click="sendMessage()"
                                    >
                                        <IconSend class="w-5 h-5" />
                                    </button>
                                </div>
                                <div class="items-center space-x-3 rtl:space-x-reverse sm:py-0 py-3 hidden sm:block">
                                    <!-- MICROFONO -->
                                    <!-- <button type="button" class="bg-[#f4f4f4] dark:bg-[#1b2e4b] hover:bg-primary-light rounded-md p-2 hover:text-primary">
                                        <IconMicrophoneOff />
                                    </button> -->
                                    <!-- ENVIAR IMAGEN -->
                                    <button
                                        type="button"
                                        title="Enviar Imagen"
                                        class="bg-[#f4f4f4] dark:bg-[#1b2e4b] hover:bg-primary-light rounded-md p-2 hover:text-primary"
                                    >
                                        <IconGallery class="w-5 h-5" />
                                    </button>
                                    <!-- ENVIAR ARCHIVO -->
                                    <button
                                        type="button"
                                        title="Enviar Archivo"
                                        class="bg-[#f4f4f4] dark:bg-[#1b2e4b] hover:bg-primary-light rounded-md p-2 hover:text-primary"
                                    >
                                        <IconFile class="w-5 h-5" />
                                    </button>
                                    <!-- BUSCAR EN INTERNET -->
                                    <!-- <button
                                        type="button"
                                        title="Buscar En Internet"
                                        class="bg-[#f4f4f4] dark:bg-[#1b2e4b] hover:bg-primary-light rounded-md p-2 hover:text-primary"
                                    >
                                        <IconGlobe class="w-5 h-5" />
                                    </button> -->
                                    <!-- MODO RAZONAMIENTO -->
                                    <!-- <button
                                        type="button"
                                        title="Modo Razonamiento"
                                        class="bg-[#f4f4f4] dark:bg-[#1b2e4b] hover:bg-primary-light rounded-md p-2 hover:text-primary"
                                    >
                                        <IconBolt class="w-5 h-5" />
                                    </button> -->
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
    import { ref, computed, onMounted, watch, reactive } from 'vue';
    import { useMeta } from '@/composables/use-meta';

    // ICONOS
    import IconHorizontalDots from '@/components/icon/icon-horizontal-dots.vue';
    import IconSettings from '@/components/icon/icon-settings.vue';
    import IconHelpCircle from '@/components/icon/icon-help-circle.vue';
    import IconLogin from '@/components/icon/icon-login.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import IconMessagesDot from '@/components/icon/icon-messages-dot.vue';
    import IconPhone from '@/components/icon/icon-phone.vue';
    import IconUserPlus from '@/components/icon/icon-user-plus.vue';
    import IconBell from '@/components/icon/icon-bell.vue';
    import IconMenu from '@/components/icon/icon-menu.vue';
    import IconPhoneCall from '@/components/icon/icon-phone-call.vue';
    import IconVideo from '@/components/icon/icon-video.vue';
    import IconCopy from '@/components/icon/icon-copy.vue';
    import IconTrashLines from '@/components/icon/icon-trash-lines.vue';
    import IconShare from '@/components/icon/icon-share.vue';
    import IconMoodSmile from '@/components/icon/icon-mood-smile.vue';
    import IconSend from '@/components/icon/icon-send.vue';
    import IconMicrophoneOff from '@/components/icon/icon-microphone-off.vue';
    import IconDownload from '@/components/icon/icon-download.vue';
    import IconCamera from '@/components/icon/icon-camera.vue';
    import IconMessage from '@/components/icon/icon-message.vue';
    import IconGallery from '@/components/icon/icon-gallery.vue';
    import IconFile from '@/components/icon/icon-file.vue';
    import IconGlobe from '@/components/icon/icon-globe.vue';
    import IconTrendingUp from '@/components/icon/icon-trending-up.vue';
    import IconBolt from '@/components/icon/icon-bolt.vue';
    import { formatDate } from '@/mixins/generalfunctions';

    // STORES
    import { useAppStore } from '@/stores/index';
    import { useChatStore } from '@/stores/chatStore';
    import { Bots, Chat } from '@/types/chat';

    useMeta({ title: 'Chat' });

    const store = useAppStore();
    const chatStore = useChatStore();
    const isShowUserChat = ref(false);
    const isShowChatMenu = ref(false);
    const loginUser = ref({
        user_id: 0,
        name: 'Jordan Garcia',
        image_url: '/assets/images/jordi.jpeg',
        designation: 'Software Developer',
    });

    onMounted(async () => {
        await chatStore.readChats();
        await chatStore.readBots();
        contactList.value = chatStore.getBots;
        chatList.value = chatStore.getChats;
        // FIXME: EVITAR USAR WATCH
        // Guarda y restaura los borradores de los mensajes
        watch(
            () => selectedUser.value?.id,
            (newBotId, oldBotId) => {
                const textarea: any = document.querySelector('textarea');

                // Guarda el borrador actual antes de cambiar
                if (oldBotId && textarea) {
                    draftMessages.value[oldBotId] = {
                        text: textMessage.value,
                        height: textarea.style.height,
                    };
                }

                // RESTAURA EL BORRADOR SI EXISTE, SINO LO ELIMINA
                if (newBotId) {
                    const draft = draftMessages.value[newBotId];
                    if (draft) {
                        textMessage.value = draft.text;
                        if (textarea) {
                            textarea.style.height = draft.height;
                        }
                    } else {
                        textMessage.value = '';
                        if (textarea) {
                            textarea.style.height = '40px';
                        }
                    }
                }
            },
        );
    });

    const contactList = ref<Bots[]>([]);
    const chatList = ref<Chat[]>([]);

    const draftMessages = ref<{ [key: string]: { text: string; height: string } }>({});

    const autoResize = () => {
        const textarea: any = document.querySelector('textarea');
        if (!textarea) return;
        textarea.style.height = 'auto';
        textarea.style.height = textarea.scrollHeight + 'px';
    };

    const searchUser = ref('');
    const searchMessage = ref('');
    const textMessage = ref('');
    const selectedUser = ref<Bots>({
        id: 0,
        user_id: 0,
        name: '',
        description: '',
        created_at: '',
        image_url: '',
        last_message: '',
        last_message_time: '',
    });
    const selectedUserMsgs = ref<Chat[]>([]);

    const searchUsers = computed(() => {
        setTimeout(() => {
            const element: any = document.querySelector('.chat-users');
            if (element) {
                element.scrollTop = 0;
                element.behavior = 'smooth';
            }
        });
        return contactList.value.filter((d) => {
            return d.name.toLowerCase().includes(searchUser.value);
        });
    });

    const selectUser = (user: any) => {
        console.log('Selected User:', user);
        selectedUser.value = user;
        const filteredMsgs = chatList.value.filter((chat) => chat.sender === "user" || chat.sender === "bot");
        selectedUserMsgs.value = filteredMsgs;
        console.log('Selected User Messages:', selectedUserMsgs.value);
        isShowUserChat.value = true;
        scrollToBottom();
        isShowChatMenu.value = false;
    };

    const sendMessage = async () => {
        if (textMessage.value.trim()) {
            const newMessage: Partial<Chat> = {
                id: selectedUser.value?.id,
                sender: 'user',
                message: textMessage.value,
                message_type: 'text',
                timestamp: new Date().toISOString(),
            };

            // MUESTRA EL MENSAJE ENVIADO EN LA UI
            selectedUserMsgs.value = [...(selectedUserMsgs.value || []), newMessage as Chat];

            // LIMPIA EL TEXTAREA Y EL BORRADOR
            textMessage.value = '';
            if (selectedUser.value?.id) {
                delete draftMessages.value[selectedUser.value.id];
            }

            const textarea: any = document.querySelector('textarea');
            if (textarea) textarea.style.height = '40px';

            scrollToBottom();
        }
    };

    const scrollToBottom = () => {
        if (isShowUserChat.value) {
            setTimeout(() => {
                const element: any = document.querySelector('.chat-conversation-box');
                element.behavior = 'smooth';
                element.scrollTop = element.scrollHeight;
            });
        }
    };
</script>

<style>
    /* ESCONDE LA SCROLLBAR POR DEFECTO */
    .scrollbar-none {
        scrollbar-width: none;
        -ms-overflow-style: none;
    }
    .scrollbar-none::-webkit-scrollbar {
        display: none;
    }
</style>
