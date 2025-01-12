import { Router } from 'vue-router';

export interface AuthState {
    authUser: any;
    authErrors: string[];
    isValidated: boolean;
    router: Router | null;
}

export interface ProductState {
    products: any[];
}
