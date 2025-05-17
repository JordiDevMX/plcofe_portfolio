// ESTRUCTURA DE LOS DATOS A TRABAJAR
export interface seriesState {
    series: seriesData;
    filters: seriesFilters;
    isLoading: boolean;
}
// LOS DATOS QUE SE RECIBEN DE LA API
export interface seriesData {
    total: number;
    perPage: number;
    currentPage: number;
    lastPage: number;
    from: number;
    to: number;
    data: series[];
}
// LOS DATOS QUE SE MANDAN A LA API
export interface seriesFilters {
    nombre: string;
    page: number;
    per_page: number;
}
// LOS DATOS DE LOS FABRICANTES QUE INTERESA MOSTRAR EN LA TABLA
export interface series {
    id_serie: number;
    nombre: string;
}

export interface ApiResponse<T> {
    ok: boolean;
    status: number;
    data: T;
    error?: string | null;
    message: string;
}
