export interface CartState {
    cartProducts: Cart[];
    isLoading: boolean;
}

export interface Cart {
    id_producto: number;
    nombre: string;
    numero_parte: string;
    precio: number;
    precio_venta: number | string;
    inventario: number;
    imagen_url?: string;
    cantidad: number;
    seriales: string;
    id_fabricante: number;
}
