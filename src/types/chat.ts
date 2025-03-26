export interface ChatState {
    bots: Bots[];
    chat: Chat[];
    isLoading: boolean;
    url: string;
}

export interface Bots {
    id: number;
    user_id: number;
    name: string;
    description: string;
    created_at: string;
    image_url: string;
    last_message: string;
    last_message_time: string;
}

export interface Chat {
    id: number;
    bot_id: number;
    user_id: number;
    message: string;
    sender: string;
    message_type: string;
    created_at: string;
}
