export interface AITrainingState {
    botsFiles: BotsFiles[];
    botsKnowledgeFilters: BotsKnowledgeFilters;
    url: string;
}

export interface BotsFiles {
    id: number;
    bot_id: number;
    file_name: string;
    file_type: string;
    file_path: string;
    content: string;
    embedding: string[];
    uploaded_at: string;
}

export interface BotsKnowledgeFilters {
    bot_id: number;
    file_name: string;
    file_type: string;
    uploaded_at: string;
}

export interface BotsUploadFile{
    file_name: string;
    file_type: string;
}

export interface BotsDeleteFile{
    bot_id: number;
    file_id: number;
}