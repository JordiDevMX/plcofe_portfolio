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
    sender: string;
    message: string;
    message_type: string;
    timestamp: string;
}
