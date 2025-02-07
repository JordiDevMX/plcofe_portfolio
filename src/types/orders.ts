export interface Order {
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
    quantity: number;
}

export interface ordersData {
    current_page: number;
    from: number;
    last_page: number;
    per_page: number;
    to: number;
    total: number;
    data: Order[];
}

export interface OrderState {
    dataOrders: {
        orders: ordersData;
    };
    filters: ordersFilters;
    isLoading: boolean;
}

export interface ordersFilters {
    per_page: number;
    page: number;
    numero_orden: string;
    nombre_cliente: string;
    id_tipo_orden: string;
    fecha_inicio: string;
    fecha_fin: string;
}
