export interface ChatState {
    bots: Bots[];
    chat: Chats[];
    filteredMessages: Chats[];
    searchText: string;
    url: string;
    isReplying: boolean;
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
    response?: any;
}

export interface Chats {
    id: number;
    sender: string;
    message: string;
    message_type: string;
    timestamp: string;
    data?: any;
    response?: any;
}
