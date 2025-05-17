export interface ConceptState {
    dataConcepts: {
        serie: Serie[];
        manufacturer: Fabricante[];
        category: Categoria[];
        subcategory: Subcategoria[];
        condition: Condicion[];
        order_type: TiposDeOrden[];
        bank_accounts: CuentaBancaria[];
        companies: Empresa[];
        languages: Idioma[];
        couriers: Paqueteria[];
        cdfis: Cdfis[];
        orderStatus: OrderStatus[];
        clients: Clientes[];
    };
}
export interface Serie {
    id_serie: number;
    nombre: string;
}

export interface Fabricante {
    id_fabricante: number;
    nombre: string;
}

export interface Categoria {
    id_categoria: number;
    nombre: string;
}

export interface Subcategoria {
    id_categoria: number;
    id_subcategoria: number;
    nombre: string;
}

export interface Condicion {
    id_condicion: number;
    nombre: string;
    abreviacion: string;
    descripcion: string;
}

export interface TiposDeOrden {
    id_tipo_orden: number;
    nombre: string;
}

export interface CuentaBancaria {
    id_cuenta_bancaria: number;
    nombre_banco: string;
    numero_cuenta: string;
    clave_interbancaria: string;
    nombre_cuenta: string;
    numero_tarjeta: null | string;
    direccion_banco: null | string;
    tipo_cuenta: null | string;
    tipo_transferencia: null | string;
}

export interface Empresa {
    id_empresa: number;
    nombre: string;
    ciudad: string;
    codigo_postal: string;
    correo_electronico: string;
    direccion1: string;
    direccion2: string;
    estado: string;
    logo: string;
    nombre_fiscal: string;
    pagina_web: string;
    rfc: string;
    telefono: string;
}

export interface Empresas {
    empresas: Empresa[];
}

export interface Idioma {
    id_idioma: number;
    nombre: string;
}

export interface Idiomas {
    idiomas: Idioma[];
}

export interface Paqueteria {
    id_paqueteria: number;
    nombre: string;
    api_url: null | string;
}

export interface Paqueterias {
    paqueterias: Paqueteria[];
}

export interface Cdfis {
    id_cdfi: number;
    clave: string;
    descripcion: string;
}

export interface OrderStatus {
    id_estado_orden: number;
    descripcion: string;
}

export interface Clientes {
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
