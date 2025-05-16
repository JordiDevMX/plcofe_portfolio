// ESTRUCTURA DE LOS DATOS A TRABAJAR
export interface manufacturersState {
    manufacturers: manufacturersData;
    filters: manufacturersFilters;
    isLoading: boolean;
    url: string;
}
// LOS DATOS QUE SE RECIBEN DE LA API
export interface manufacturersData {
    total: number;
    perPage: number;
    currentPage: number;
    lastPage: number;
    from: number;
    to: number;
    data: manufacturers[];
}
// LOS DATOS QUE SE MANDAN A LA API
export interface manufacturersFilters {
    nombre: string;
    page: number;
    per_page: number;
}
// LOS DATOS DE LOS FABRICANTES QUE INTERESA MOSTRAR EN LA TABLA
export interface manufacturers {
    id_fabricante: number;
    nombre: string;
}

export interface ApiResponse<T> {
    ok: boolean;
    status: number;
    data: T;
    error?: string | null;
    message: string;
}
