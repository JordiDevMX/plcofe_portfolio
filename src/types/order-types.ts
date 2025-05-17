// ESTRUCTURA DE LOS DATOS A TRABAJAR
export interface orderTypesState {
    orderTypes: orderTypesData;
    filters: orderTypesFilters;
    isLoading: boolean;
    url: string;
}
// LOS DATOS QUE RECIBO DE LA API
export interface orderTypesData {
    current_page: number;
    from: number;
    to: number;
    last_page: number;
    per_page: number;
    total: number;
    data: orderTypes[];
}
// LOS DATOS QUE MANDO A LA API
export interface orderTypesFilters {
    nombre: string;
    page: number;
    per_page: number;
}
// LOS DATOS DE LAS CATEGORIAS QUE ME INTERESA MOSTRAR EN LA TABLA
export interface orderTypes {
    id_tipo_orden: number;
    nombre: string;
}

export interface ApiResponse<T> {
    ok: boolean;
    status: number;
    data: T;
    error?: string | null;
    message: string;
}