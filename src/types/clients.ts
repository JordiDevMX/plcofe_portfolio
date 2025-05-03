export interface clientsState {
    clients: clientsData;
    filters: clientsFilters;
    isLoading: boolean;
    url: string;
}

export interface clientsData {
    current_page: number;
    from: number;
    to: number;
    last_page: number;
    per_page: number;
    total: number;
    data: clients[];
}

export interface clientsFilters {
    nombre_completo: string;
    empresa: string;
    correo_electronico: string;
    page: number;
    per_page: number;
}

export interface clients {
    id_cliente: number;
    nombre: string;
    apellido_paterno: string;
    apellido_materno: string;
    correo_electronico: string;
    empresa?: string;
    direccion1?: string;
    direccion2?: string;
    telefono?: string;
    codigo_postal?: string;
    ciudad?: string;
    estado?: string;
    pais?: string;
    razon_social?: string;
    rfc?: string;
    cdfi?: string;
    entre_calles?: string;
    referencia?: string;
    calle_facturacion?: string;
    num_dir_facturacion?: string;
    colonia_facturacion?: string;
    municipio_facturacion?: string;
    estado_facturacion?: string;
    pais_facturacion?: string;
    correo_electronico_facturacion?: string;
    codigo_postal_facturacion?: string;
}

export interface ApiResponse<T> {
    ok: boolean;
    status: number;
    data: T;
    error?: string | null;
    message: string;
}
