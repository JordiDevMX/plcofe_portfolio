// ESTRUCTURA DE LOS DATOS A TRABAJAR
export interface subcategoriesState {
    subcategories: subcategoriesData;
    filters: subcategoriesFilters;
    isLoading: boolean;
    url: string;
}
// LOS DATOS QUE RECIBO DE LA API
export interface subcategoriesData {
    current_page: number;
    from: number;
    to: number;
    last_page: number;
    per_page: number;
    total: number;
    data: subcategories[];
}
// LOS DATOS QUE MANDO A LA API
export interface subcategoriesFilters {
    nombre: string;
    page: number;
    per_page: number;
}
// LOS DATOS DE LAS CATEGORIAS QUE ME INTERESA MOSTRAR EN LA TABLA
export interface subcategories {
    id_subcategoria: number;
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