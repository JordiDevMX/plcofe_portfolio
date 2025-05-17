// ESTRUCTURA DE LOS DATOS A TRABAJAR
export interface orderStatusState {
    orderStatus: orderStatusData;
    filters: orderStatusFilters;
    isLoading: boolean;
    url: string;
}
// LOS DATOS QUE SE RECIBEN DE LA API
export interface orderStatusData {
    total: number;
    perPage: number;
    currentPage: number;
    lastPage: number;
    from: number;
    to: number;
    data: orderStatus[];
}
// LOS DATOS QUE SE MANDAN A LA API
export interface orderStatusFilters {
    descripcion: string;
    page: number;
    per_page: number;
}
// LOS DATOS DE LOS FABRICANTES QUE INTERESA MOSTRAR EN LA TABLA
export interface orderStatus {
    id_estado_orden: number;
    descripcion: string;
}

export interface ApiResponse<T> {
    ok: boolean;
    status: number;
    data: T;
    error?: string | null;
    message: string;
}
