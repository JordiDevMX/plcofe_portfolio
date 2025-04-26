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

export interface Order {
    // DATOS DEL CARRITO
    cantidad: number;
    detalles: Array<detalles>;
    
    // DATOS DEL CLIENTE
    id_cliente: number;
    enviar_confirmacion_email: boolean;
    nombre: string;
    apellido_paterno: string;
    apellido_materno: string;
    email_cliente: string;
    direccion1: string;
    direccion2: string;
    telefono: string;
    codigo_postal: string;
    referencia: string;
    entre_calles: string;
    ciudad: string;
    estado: string;

    // DATOS GENERALES DE LA ORDEN
    id_empresa: number;
    id_idioma: number;
    valor_tipo_cambio: number;
    id_tipo_moneda: number;
    iva: number;
    envio: number;
    descuento: number;
    id_cuenta_bancaria: number;
    comentarios: string;
    id_estado_orden: number;
    fecha_entrega: string;
    fecha: string;
    
    // DATOS ESPECIFICOS DE LA ORDEN REMISION
    id_paqueteria: number | null;
    numero_guia: string;
    
    // DATOS ESPECIFICOS DE LA ORDEN COTIZACION
    terminos_pago: string;
    terminos_entrega: string;
    
    // DATOS ESPECIFICOS DE LA ORDEN ESPECIAL
    id_tipo_orden: number;
    orden_especial: boolean;
    
}

export interface detalles {
    id_orden_detalle: number;
    id_producto: number;
    seriales: string;
    nombre: string;
    cantidad: number;
    precio: number;
}
