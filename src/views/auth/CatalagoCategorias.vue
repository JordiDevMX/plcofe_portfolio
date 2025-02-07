<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="text-primary hover:underline">Ordenes / Cotizaciones</a>
        </li>
    </ul>

    <div class="bg-white p-4 my-5 rounded-md shadow-md">
        <!-- Primera línea: botones y título -->
        <div class="flex items-end justify-end mb-6 text-white">
            <button type="button" @click="modalEditar = true" class="btn flex items-center text-white bg-botonNegro rounded-md cursor-pointer p-2 h-10">
                <IconPlus class="text-white" />
                <span class="p-2">Nuevo</span>
            </button>
        </div>

        <!-- Tabla -->
        <div class="pb-0 px-12 mt-8 overflow-x-auto">
            <div class="datatable">
                <vue3-datatable
                    :rows="rows"
                    :columns="cols"
                    :totalRows="rows?.length"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                >
                    <!-- Acciones -->
                    <template #acciones="data">
                        <div class="grid grid-cols-3 gap-2">
                            <button
                                type="button"
                                @click="modalEditar = true"
                                class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                            >
                                <IconEdit />
                            </button>
                            <button
                                type="button"
                                @click="modalEditar = true"
                                class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                            >
                                <IconTrash />
                            </button>
                        </div>
                    </template>
                </vue3-datatable>
            </div>
        </div>
        <!-- Modal Nuevo -->
        <TransitionRoot appear :show="modalNuevo" as="template">
            <Dialog as="div" @close="modalNuevo = false" class="relative z-50">
                <TransitionChild
                    as="template"
                    enter="duration-300 ease-out"
                    enter-from="opacity-0"
                    enter-to="opacity-100"
                    leave="duration-200 ease-in"
                    leave-from="opacity-100"
                    leave-to="opacity-0"
                >
                    <DialogOverlay class="fixed inset-0 bg-[black]/60" />
                </TransitionChild>
                <div class="fixed inset-0 overflow-y-auto">
                    <div class="flex min-h-full items-start justify-center px-4 py-8">
                        <TransitionChild
                            as="template"
                            enter="duration-300 ease-out"
                            enter-from="opacity-0 scale-95"
                            enter-to="opacity-100 scale-100"
                            leave="duration-200 ease-in"
                            leave-from="opacity-100 scale-100"
                            leave-to="opacity-0 scale-95"
                        >
                            <DialogPanel class="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-sm text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalNuevo = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-5 text-center">
                                    <p>Nueva Categoría</p>
                                    <input
                                        type="number"
                                        placeholder="Introduce el número de etiquetas"
                                        class="form-input w-full mt-2 px-4 py-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:outline-none shadow-md dark:focus:ring-primary-300 transition-all"
                                        min="1"
                                        max="100"
                                        step="1"
                                        required
                                    />
                                    <div class="flex justify-center items-center mt-8">
                                        <button type="button" @click="modalNuevo = false" class="btn bg-[#46ac63] text-white">Aceptar</button>
                                        <button type="button" @click="modalNuevo = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">Cancelar</button>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
        <!-- Modal Editar -->
        <TransitionRoot appear :show="modalEditar" as="template">
            <Dialog as="div" @close="modalEditar = false" class="relative z-50">
                <TransitionChild
                    as="template"
                    enter="duration-300 ease-out"
                    enter-from="opacity-0"
                    enter-to="opacity-100"
                    leave="duration-200 ease-in"
                    leave-from="opacity-100"
                    leave-to="opacity-0"
                >
                    <DialogOverlay class="fixed inset-0 bg-[black]/60" />
                </TransitionChild>
                <div class="fixed inset-0 overflow-y-auto">
                    <div class="flex min-h-full items-start justify-center px-4 py-8">
                        <TransitionChild
                            as="template"
                            enter="duration-300 ease-out"
                            enter-from="opacity-0 scale-95"
                            enter-to="opacity-100 scale-100"
                            leave="duration-200 ease-in"
                            leave-from="opacity-100 scale-100"
                            leave-to="opacity-0 scale-95"
                        >
                            <DialogPanel class="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-sm text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalEditar = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="p-5 text-center">
                                    <p>¿Desea editar la informacion de la orden #002576?</p>
                                    <input
                                        type="number"
                                        placeholder="Introduce el número de etiquetas"
                                        class="form-input w-full mt-2 px-4 py-2 border rounded-md bg-white dark:bg-gray-800 dark:text-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:outline-none shadow-md dark:focus:ring-primary-300 transition-all"
                                        min="1"
                                        max="100"
                                        step="1"
                                        required
                                    />
                                    <div class="flex justify-center items-center mt-8">
                                        <button type="button" @click="modalEditar = false" class="btn bg-[#46ac63] text-white">Aceptar</button>
                                        <button type="button" @click="modalEditar = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">Cancelar</button>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
    </div>
</template>

<script lang="ts" setup>
    import { onMounted, ref } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { useAppStore } from '@/stores/index';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import IconShoppingCart from '@/components/icon/icon-shopping-cart.vue';
    import IconEdit from '@/components/icon/icon-edit.vue';
    import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue';

    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import IconFolderPlus from '@/components/icon/icon-folder-plus.vue';
    import IconPlus from '@/components/icon/icon-plus.vue';
    import { useCategoriesStore } from '@/stores/categoriesStore';

    // Variables
    const store = useAppStore();
    const modal1 = ref(false);
    const modalNuevo = ref(false);
    const modalEditar = ref(false);
    const categoriesStore = useCategoriesStore();

    // Meta
    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    // Columnas y filas de la tabla
    const cols = ref([
        { field: 'category', title: 'Categoría' },
        { field: 'subcategory', title: 'Subcategoría' },
        { field: 'acciones', title: 'Acciones' },
    ]);

    const rows = ref([
        {
            category: 'Business & Industrial',
            subcategory: 'Electrical Equipment & Supplies ',
        },
        {
            category: 'Business & Industrial',
            subcategory: 'Electrical Equipment & Supplies ',
        },
    ]);

    onMounted(() => categoriesStore.readCategories());
    console.log('funciona?');
</script>

<style lang="scss" scoped>
    .card-body {
        color: inherit;
    }
</style>
