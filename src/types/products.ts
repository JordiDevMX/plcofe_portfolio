export interface ProductState {
    dataProducts: {
        products: productsData;
    };
    filters: productsFilters;
    cartProducts: CartProduct[];
    isLoading: boolean;
}
export interface productsData {
    current_page: number;
    from: number;
    to: number;
    last_page: number;
    per_page: number;
    total: number;
    data: Product[];
}
export interface productsFilters {
    nombreProducto: string;
    page: number;
    per_page: number;
}
export interface Product {
    image: string;
    id_producto: number;
    numero_parte: string;
    nombre: string;
    id_categoria: number;
    id_subcategoria: number;
    id_fabricante: number;
    id_condicion: number;
    id_serie: number;
    sku: string;
    descripcion: string;
    revision: string;
    ubicacion: string;
    comentarios: string;
    inventario: number;
    costo: string;
    precio: number;
    precio_venta: string;
    seriales: string;
    ebay_listing_id: string;
    fecha_alta: string;
    created_at: string;
    updated_at: string;
    cantidad: number;
    imagen_url: string;
}
// INTERFAZ PARA LOS PRODUCTOS EN EL CARRITO
export interface CartProduct {
    id_producto: number;
    nombre: string;
    numero_parte: string;
    precio: number;
    precio_venta: number | string;
    inventario: number;
    imagen_url?: string;
    cantidad: number;
    seriales: string;
}
