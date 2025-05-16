// ESTRUCTURA DE LOS DATOS A TRABAJAR
export interface cdfisState {
    cdfis: cdfisData;
    filters: cdfisFilters;
    isLoading: boolean;
    url: string;
}
// LOS DATOS QUE RECIBO DE LA API
export interface cdfisData {
    total: number;
    perPage: number;
    currentPage: number;
    lastPage: number;
    from: number;
    to: number;
    data: cdfis[];
}
// LOS DATOS QUE MANDO A LA API
export interface cdfisFilters {
    clave: string;
    descripcion: string;
    page: number;
    perPage: number;
}
// LOS DATOS DE LAS CONDICIONES QUE INTERESA MOSTRAR EN LA TABLA
export interface cdfis {
    id_cdfi: number;
    clave: string;
    descripcion: string;
}

export interface ApiResponse<T> {
    ok: boolean;
    status: number;
    data: T;
    error?: string | null;
    message: string;
}
