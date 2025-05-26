export interface ProductState {
    dataProducts: {
        products: productsData;
    };
    filters: productsFilters;
    url: string;
}
export interface productsData {
    currentPage: number;
    from: number;
    to: number;
    lastPage: number;
    perPage: number;
    total: number;
    data: Product[];
}
export interface productsFilters {
    nombreProducto: string;
    page: number;
    perPage: number;
    ordenar_por: string;
}
export interface ImagenProducto {
    file: File;
    id_imagen: number;
    id_producto: string;
    imagen_url: string;
    pivot: {
        es_principal: string;
        id_imagen: number;
        id_producto: number;
        orden: string;
    };
    thumbnail_url?: string;
    url: string;
}

export interface Product {
    activo: number;
    categoria: string;
    comentarios: string;
    condicion: {
        abreviacion: string;
        descripcion: string;
        id_condicion: number;
        nombre: string;
    };
    costo?: number;
    descripcion: string;
    ebay_listing_id: number;
    fabricante: {
        id_fabricante: number;
        nombre: string;
    };
    fecha_alta: string;
    id_categoria: number;
    id_condicion: number;
    id_fabricante: number;
    id_producto: number;
    id_serie: number;
    id_subcategoria: number;
    imagen_url: string;
    imagenes: ImagenProducto[];
    inventario: number;
    nombre: string;
    numero_parte: string;
    precio: number;
    precio_venta: number;
    revision: string;
    seriales: string;
    serie: string;
    sku: string;
    subcategoria: string;
    thumbnail_url: string;
    ubicacion: string;
    woocommerce_url: string;
}
