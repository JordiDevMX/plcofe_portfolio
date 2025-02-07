export interface categoriesState{
    dataCategories: {
        categories: categoriesData;
    };
    filters: categoriesFilters;
    isLoading: boolean;
}

export interface categoriesFilters{
    nombre: string
}

export interface categories{
    id_categoria: number;
    nombre: string
}

export interface categoriesData{
    current_page: number;
    from: number;
    to: number;
    last_page: number;
    per_page: number;
    total: number;
    data: categories[];
}

