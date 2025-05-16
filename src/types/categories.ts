// ESTRUCTURA DE LOS DATOS A TRABAJAR
export interface categoriesState {
    categories: categoriesData;
    filters: categoriesFilters;
    isLoading: boolean;
    url: string;
}
// LOS DATOS QUE RECIBO DE LA API
export interface categoriesData {
    current_page: number;
    from: number;
    to: number;
    last_page: number;
    per_page: number;
    total: number;
    data: categories[];
}
// LOS DATOS QUE MANDO A LA API
export interface categoriesFilters {
    nombre: string;
    page: number;
    per_page: number;
}
// LOS DATOS DE LAS CATEGORIAS QUE ME INTERESA MOSTRAR EN LA TABLA
export interface categories {
    id_categoria: number;
    nombre: string;
}

export interface ApiResponse<T> {
    ok: boolean;
    status: number;
    data: T;
    error?: string | null;
    message: string;
}
