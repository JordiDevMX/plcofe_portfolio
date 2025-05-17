// ESTRUCTURA DE LOS DATOS A TRABAJAR
export interface conditionsState {
    conditions: conditionsData;
    filters: conditionsFilters;
    isLoading: boolean;
    url: string;
}
// LOS DATOS QUE RECIBO DE LA API
export interface conditionsData {
    total: number;
    perPage: number;
    currentPage: number;
    lastPage: number;
    from: number;
    to: number;
    data: conditions[];
}
// LOS DATOS QUE MANDO A LA API
export interface conditionsFilters {
    nombre: string;
    abreviacion: string;
    descripcion: string;
    page: number;
    perPage: number;
}
// LOS DATOS DE LAS CONDICIONES QUE ME INTERESA MOSTRAR EN LA TABLA
export interface conditions {
    id_condicion: number;
    nombre: string;
    abreviacion: string;
    descripcion: string;
}

export interface ApiResponse<T> {
    ok: boolean;
    status: number;
    data: T;
    error?: string | null;
    message: string;
}
