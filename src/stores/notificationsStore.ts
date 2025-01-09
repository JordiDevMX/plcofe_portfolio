import { defineStore } from 'pinia';
import authFunctions from '@/mixins/authFunction';
import Swal from 'sweetalert2';
import { customSwal } from '@/mixins/generalfunctions';
import { notificationsStore } from '@/types/notifications';
const { solicitudServidor } = authFunctions();

export const useNotificationsStore = defineStore('notifications', {
    state: (): notificationsStore => ({
        notifications: [
            {
                id: 1,
                profile: 'user-profile.jpeg',
                message: '<strong class="text-sm mr-1">John Doe</strong>invite you to <strong>Prototyping</strong>',
                time: '45 min ago',
            },
            {
                id: 2,
                profile: 'profile-34.jpeg',
                message: '<strong class="text-sm mr-1">Adam Nolan</strong>mentioned you to <strong>UX Basics</strong>',
                time: '9h Ago',
            },
            {
                id: 3,
                profile: 'profile-16.jpeg',
                message: '<strong class="text-sm mr-1">Anna Morgan</strong>Upload a file',
                time: '9h Ago',
            },
        ],
    }),
    getters: {},
    actions: {
        removeNotification(id: number) {
            this.notifications = this.notifications.filter((notification) => notification.id !== id);
        },
        removeAllNotifications() {
            this.notifications = [];
        },
    },
});
