<template>
    <div>
        <h1>starter page</h1>
    </div>
</template>

<script setup lang="ts">
    import { onMounted } from 'vue';
    import { useProductsStore } from '@/stores/productStore';
    import { useRouter } from 'vue-router';
    import { customSwal } from '@/mixins/generalfunctions';

    const router = useRouter();
    const productStore = useProductsStore();

    onMounted(async () => {
        try {
            const fetch = await productStore.readProducts();
            switch (fetch.status) {
                case 200:
                    break;
                case 500:
                    router.push({ name: 'error500' });
                    break;
                case 503:
                    router.push({ name: 'error503' });
                    break;
                case 'maintenance':
                    router.push({ name: 'maintenance' });
                    break;
            }
        } catch (error: any) {
            customSwal({
                title: error?.error || 'Error inesperado',
                message: 'Intente de nuevo más tarde',
                icon: 'error',
            });
        }
    });
</script>
