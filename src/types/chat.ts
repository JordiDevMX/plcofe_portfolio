export interface ChatState {
    chats: ChatUser[];
    selectedUser: number | null;
    isLoading: boolean;
    url: string;
}

export interface ChatUser {
    id_usuario: number;
    nombre: string;
    imagen_url: string;
    hora: string;
    previsualizacion: string;
    historial_mensajes: ChatMessage[];
}

export interface ChatMessage {
    usuario_emisor: number;
    usuario_receptor: number;
    mensaje: string;
}
