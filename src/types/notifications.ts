export interface notificationsStore {
    notifications: Notification[];
}
export interface Notification {
    id: number;
    profile: string;
    title?: string;
    message: string;
    time: string;
}
