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

export interface Tipos {
    id_tipo_orden: number;
    nombre: string;
}


export interface ConceptState {
    dataConceps: {
        serie: Serie[];              
        manufacturer: Fabricante[];  
        category: Categoria[];       
        subcategory: Subcategoria[]; 
        condition: Condicion[];  
        type: Tipos[];    
    };
}
