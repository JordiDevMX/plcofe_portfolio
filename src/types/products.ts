
export interface Product {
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
    precio: string;
    precio_venta: string;
    seriales: string;
    ebay_listing_id: string;
    fecha_alta: string;
    created_at: string;
    updated_at: string;

}


export interface productsData {
    current_page: number;
    from: number;
    last_page: number;
    per_page: number;
    to: number;
    total: number;
    data: Product[];
}

export interface ProductState {
    dataProducts: {
        products: productsData;
    };
    cartProducts: Product[];
}

export interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
    // Agrega otras propiedades según tu modelo de producto
  }
  