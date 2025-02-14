<template>
    <div>
        <h1>starter page</h1>
    </div>
</template>

<script setup lang="ts">
    import { onMounted } from 'vue';
    import { useProductsStore } from '@/stores/productStore';
    const productStore = useProductsStore();

    onMounted(async () => {
        await productStore.readProducts();
    });
</script>
