<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="javascript:;" class="hover:underline">Clientes</a>
        </li>
    </ul>

    <div class="p-3 lg:p-4 my-3 lg:my-5 rounded-md shadow-md dark:bg-black">
        <div class="flex flex-col w-full space-y-4">
            <!-- Botón de agregar -->
            <div class="flex w-full justify-center lg:justify-end items-center mt-2">
                <button
                    class="flex items-center px-3 py-2 lg:px-4 lg:py-2 rounded-md bg-primary hover:bg-blues_plcco active:bg-blue_plcco text-white text-sm w-full lg:w-auto mx-12"
                    @click="handleModalData('agregar')"
                >
                    <span class="mx-auto lg:mx-0">Agregar Nuevo Cliente</span>
                </button>
            </div>
            <!-- CONTENEDOR DE BUSCADORES -->
            <div class="flex flex-col w-auto space-y-3 mx-12">
                <div class="flex flex-col lg:flex-row items-start gap-3 w-full">
                    <!-- BUSCAR CLIENTE POR NOMBRE -->
                    <div class="relative w-full">
                        <div class="relative border border-white-dark/20 rounded-md flex items-center w-full shadow-sm">
                            <input
                                type="text"
                                placeholder="Buscar por nombre"
                                class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                                v-model="(clientsStore.getFilters as clientsFilters).nombre_completo"
                                @keyup.enter="handlePageChange({ current_page: clientsStore.getCurrentPage })"
                            />
                            <button
                                class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                                @click="handlePageChange({ current_page: clientsStore.getCurrentPage })"
                            >
                                <IconSearch />
                            </button>
                        </div>
                    </div>

                    <!-- BUSCAR CLIENTE POR EMAIL -->
                    <div class="relative w-full">
                        <div class="relative border border-white-dark/20 rounded-md flex items-center w-full shadow-sm">
                            <input
                                type="text"
                                placeholder="Buscar por email"
                                class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                                v-model="(clientsStore.getFilters as clientsFilters).correo_electronico"
                                @keyup.enter="handlePageChange({ current_page: clientsStore.getCurrentPage })"
                            />
                            <button
                                class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                                @click="handlePageChange({ current_page: clientsStore.getCurrentPage })"
                            >
                                <IconSearch />
                            </button>
                        </div>
                    </div>

                    <!-- BUSCAR CLIENTE POR EMPRESA ASOCIADA -->
                    <div class="relative w-full">
                        <div class="relative border border-white-dark/20 rounded-md flex items-center w-full shadow-sm">
                            <input
                                type="text"
                                placeholder="Buscar por empresa"
                                class="form-input border-0 rounded-l-md bg-white dark:bg-slate-800 focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-blue_plcco/40 placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                                v-model="(clientsStore.getFilters as clientsFilters).empresa"
                                @keyup.enter="handlePageChange({ current_page: clientsStore.getCurrentPage })"
                            />
                            <button
                                class="text-blue_plcco dark:text-white p-2 flex items-center justify-center"
                                @click="handlePageChange({ current_page: clientsStore.getCurrentPage })"
                            >
                                <IconSearch />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <ModalWindow ref="modalClientes">
            <div class="p-4 sm:p-5 rounded-lg w-full text-black dark:text-white-dark">
                <div class="my-3 sm:my-5">
                    <div class="grid gap-2 sm:gap-3">
                        <!-- Row 1: Nombre y Apellidos -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div>
                                <label class="block text-sm sm:text-base mb-1">
                                    Nombre
                                    <span class="text-red-500">(requerido)</span>
                                </label>
                                <input v-model="oStateModal.nombre" type="text" class="form-input ..." required autocomplete="given-name" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">
                                    Apellido Paterno
                                    <span class="text-red-500">(requerido)</span>
                                </label>
                                <input v-model="oStateModal.apellido_paterno" type="text" class="form-input ..." required autocomplete="family-name" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">
                                    Apellido Materno
                                    <span class="text-red-500">(requerido)</span>
                                </label>
                                <input v-model="oStateModal.apellido_materno" type="text" class="form-input ..." required autocomplete="additional-name" />
                            </div>
                        </div>
                        <!-- Row 2: Correo y Teléfono -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div>
                                <label class="block text-sm sm:text-base mb-1">
                                    Correo electrónico
                                    <span class="text-red-500">(requerido)</span>
                                </label>
                                <input v-model="oStateModal.correo_electronico" type="email" class="form-input ..." required autocomplete="email" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Teléfono</label>
                                <input v-model="oStateModal.telefono" type="text" class="form-input ..." autocomplete="tel" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Empresa</label>
                                <input v-model="oStateModal.empresa" type="text" class="form-input ..." autocomplete="organization" />
                            </div>
                        </div>
                        <!-- Row 3: Dirección -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Dirección 1</label>
                                <input v-model="oStateModal.direccion1" type="text" class="form-input ..." autocomplete="address-line1" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Dirección 2</label>
                                <input v-model="oStateModal.direccion2" type="text" class="form-input ..." autocomplete="address-line2" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Código Postal</label>
                                <input v-model="oStateModal.codigo_postal" type="text" class="form-input ..." autocomplete="postal-code" />
                            </div>
                        </div>
                        <!-- Row 4: Ciudad, Estado, País -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Ciudad</label>
                                <input v-model="oStateModal.ciudad" type="text" class="form-input ..." autocomplete="address-level2" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Estado</label>
                                <input v-model="oStateModal.estado" type="text" class="form-input ..." autocomplete="address-level1" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">País</label>
                                <input v-model="oStateModal.pais" type="text" class="form-input ..." autocomplete="country" />
                            </div>
                        </div>
                        <!-- Row 5: Razón social, RFC, CDFI -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Razón Social</label>
                                <input v-model="oStateModal.razon_social" type="text" class="form-input ..." autocomplete="organization" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">RFC</label>
                                <input v-model="oStateModal.rfc" type="text" class="form-input ..." autocomplete="tax-id" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">CDFI</label>
                                <input v-model="oStateModal.cdfi" type="text" class="form-input ..." autocomplete="off" />
                            </div>
                        </div>
                        <!-- Row 6: Entre calles, Referencia -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Entre Calles</label>
                                <input v-model="oStateModal.entre_calles" type="text" class="form-input ..." autocomplete="off" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Referencia</label>
                                <input v-model="oStateModal.referencia" type="text" class="form-input ..." autocomplete="off" />
                            </div>
                        </div>
                        <!-- Row 7: Datos de facturación -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Calle Facturación</label>
                                <input v-model="oStateModal.calle_facturacion" type="text" class="form-input ..." autocomplete="address-line1" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Número Dir. Facturación</label>
                                <input v-model="oStateModal.num_dir_facturacion" type="text" class="form-input ..." autocomplete="address-line2" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Colonia Facturación</label>
                                <input v-model="oStateModal.colonia_facturacion" type="text" class="form-input ..." autocomplete="address-level3" />
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Municipio Facturación</label>
                                <input v-model="oStateModal.municipio_facturacion" type="text" class="form-input ..." autocomplete="address-level2" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Estado Facturación</label>
                                <input v-model="oStateModal.estado_facturacion" type="text" class="form-input ..." autocomplete="address-level1" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">País Facturación</label>
                                <input v-model="oStateModal.pais_facturacion" type="text" class="form-input ..." autocomplete="country" />
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Correo Electrónico Facturación</label>
                                <input v-model="oStateModal.correo_electronico_facturacion" type="email" class="form-input ..." autocomplete="email" />
                            </div>
                            <div>
                                <label class="block text-sm sm:text-base mb-1">Código Postal Facturación</label>
                                <input v-model="oStateModal.codigo_postal_facturacion" type="text" class="form-input ..." autocomplete="postal-code" />
                            </div>
                        </div>
                        <!-- BOTONES -->
                        <div class="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3 mt-6">
                            <button
                                class="btn border-none bg-white-light shadow-none mb-2 sm:mb-0 text-black hover:bg-gray-400 active:bg-white-dark px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors"
                                @click="closeModal"
                            >
                                Cancelar
                            </button>
                            <button
                                class="btn border-none bg-primary shadow-none text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors"
                                @click="handleModalValidation()"
                            >
                                {{ oStateModal.modo === 'agregar' ? 'Agregar' : 'Guardar Cambios' }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ModalWindow>
        <!-- Tabla -->
        <div class="pb-0 px-12 mt-8 overflow-x-auto">
            <div class="datatable">
                <vue3-datatable
                    :rows="clientsStore.getAll"
                    :columns="cols"
                    :totalRows="clientsStore.getTotal"
                    :showPageSize="false"
                    paginationInfo="Mostrando {0} - {1} de {2} registros"
                    :isServerMode="true"
                    :pageSize="clientsStore.getPerPage"
                    @change="handlePageChange"
                    :loading="clientsStore.getIsLoading"
                    :rowClass="getRowClass"
                    skin=""
                    class="bg-white dark:bg-black text-dark dark:text-white-dark"
                    :search="(clientsStore.getFilters as clientsFilters).nombre_completo"
                    noDataContent="Sin resultados"
                >
                    <template #apellidos="data">
                        <div>{{ data.value.apellido_paterno }} {{ data.value.apellido_materno }}</div>
                    </template>
                    <template #acciones="data">
                        <div class="flex justify-end gap-4 w-full">
                            <!-- EDITAR CLIENTE -->
                            <button
                                @click="handleModalData('editar', data)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconEdit class="text-green_plcco" />
                            </button>
                            <!-- ELIMINAR CLIENTE -->
                            <button
                                @click="handleDeleteClient('eliminar', data)"
                                class="w-fit p-2 rounded-full dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60"
                            >
                                <IconTrash class="text-danger" />
                            </button>
                        </div>
                    </template>
                </vue3-datatable>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
    import IconEdit from '@/components/icon/icon-edit.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import { useMeta } from '@/composables/use-meta';
    import { customSwal, showActionTakenModal, validEmail } from '@/mixins/generalfunctions';
    import { useClientStore } from '@/stores/clientStore';
    import { clientsFilters } from '@/types/clients';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { onMounted, reactive, ref } from 'vue';
    import ModalWindow from '@/components/ModalWindow.vue';
    import router from '@/router';
    import type { clients } from '@/types/clients';

    // VARIABLES
    const clientsStore = useClientStore();

    // Meta
    useMeta({ title: 'Catálogo | Clientes' });

    // Columnas y filas de la tabla
    const cols =
        ref([
            { field: 'nombre', title: 'Nombre' },
            { field: 'apellidos', title: 'Apellidos' },
            { field: 'empresa', title: 'Empresa' },
            { field: 'correo_electronico', title: 'Correo Electrónico' },
            { field: 'telefono', title: 'Teléfono' },
            { field: 'acciones', title: 'Acciones', headerClass: 'text-right justify-end w-full pr-4' },
        ]) || [];

    // ASIGNA LAS SIGUIENTES CLASES A TODAS LAS ROWS QUE RECIBA DINAMICAMENTE
    const getRowClass = (row: any) => 'hover:bg-white-light/40 dark:hover:bg-dark/40 transition';

    onMounted(async () => {
        try {
            const fetch = await clientsStore.read();
            switch (fetch.status) {
                case 200:
                    break;
                case 500:
                    router.push({ name: 'error500' });
                    break;
                case 503:
                    router.push({ name: 'error503' });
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

    // PAGINACION

    /**
     * EL EVENTO change DEL PLUGIN vue3-datatable EMITE UN OBJETO CON LA PROPIEDAD "current_page". ESTE OBJETO SE PASA
     * DIRECTAMENTE A LA FUNCIÓN handlePageChange.
     *
     * @param data Un objeto con la propiedad `current_page`, que indica la página actual seleccionada.
     * @returns void
     */
    let debounceTimer: number | null = null;
    const handlePageChange = (data: { current_page: number }): void => {
        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }

        debounceTimer = setTimeout(async () => {
            try {
                clientsStore.filters.page = data.current_page;
                await clientsStore.read();
            } catch (error) {
                console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
            }
        }, 500);
    };

    // ----> MODALES <----

    // 1.- VARIABLE DE OBJECTO REACTIVA PARA MANEJAR EL MODAL
    const oStateModal = reactive<clients & { modo: string }>({
        modo: '',
        // PROPIEDADES OBLIGATORIAS
        id_cliente: 0,
        nombre: '',
        apellido_paterno: '',
        apellido_materno: '',
        correo_electronico: '',
        // PROPIEDADES OPCIONALES
        empresa: '',
        direccion1: '',
        direccion2: '',
        telefono: '',
        codigo_postal: '',
        ciudad: '',
        estado: '',
        pais: '',
        razon_social: '',
        rfc: '',
        cdfi: '',
        entre_calles: '',
        referencia: '',
        calle_facturacion: '',
        num_dir_facturacion: '',
        colonia_facturacion: '',
        municipio_facturacion: '',
        estado_facturacion: '',
        pais_facturacion: '',
        correo_electronico_facturacion: '',
        codigo_postal_facturacion: '',
    });

    // MANEJANDO MODAL WINDOW EN GENERAL
    const modalClientes = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModal = () => modalClientes.value?.open();
    const closeModal = () => modalClientes.value?.close();

    const cleanModal = () => {
        oStateModal.modo = '';
        oStateModal.id_cliente = 0;
        oStateModal.nombre = '';
        oStateModal.apellido_paterno = '';
        oStateModal.apellido_materno = '';
        oStateModal.correo_electronico = '';
        oStateModal.empresa = '';
        oStateModal.direccion1 = '';
        oStateModal.direccion2 = '';
        oStateModal.telefono = '';
        oStateModal.codigo_postal = '';
        oStateModal.ciudad = '';
        oStateModal.estado = '';
        oStateModal.pais = '';
        oStateModal.razon_social = '';
        oStateModal.rfc = '';
        oStateModal.cdfi = '';
        oStateModal.entre_calles = '';
        oStateModal.referencia = '';
        oStateModal.calle_facturacion = '';
        oStateModal.num_dir_facturacion = '';
        oStateModal.colonia_facturacion = '';
        oStateModal.municipio_facturacion = '';
        oStateModal.estado_facturacion = '';
        oStateModal.pais_facturacion = '';
        oStateModal.correo_electronico_facturacion = '';
        oStateModal.codigo_postal_facturacion = '';
    };

    const handleModalData = async (accion: string, data?: any) => {
        oStateModal.modo = accion;
        oStateModal.id_cliente = data?.value?.id_cliente || 0;
        oStateModal.nombre = data?.value?.nombre || '';
        oStateModal.apellido_paterno = data?.value?.apellido_paterno || '';
        oStateModal.apellido_materno = data?.value?.apellido_materno || '';
        oStateModal.correo_electronico = data?.value?.correo_electronico || '';
        oStateModal.empresa = data?.value?.empresa || '';
        oStateModal.direccion1 = data?.value?.direccion1 || '';
        oStateModal.direccion2 = data?.value?.direccion2 || '';
        oStateModal.telefono = data?.value?.telefono || '';
        oStateModal.codigo_postal = data?.value?.codigo_postal || '';
        oStateModal.ciudad = data?.value?.ciudad || '';
        oStateModal.estado = data?.value?.estado || '';
        oStateModal.pais = data?.value?.pais || '';
        oStateModal.razon_social = data?.value?.razon_social || '';
        oStateModal.rfc = data?.value?.rfc || '';
        oStateModal.cdfi = data?.value?.cdfi || '';
        oStateModal.entre_calles = data?.value?.entre_calles || '';
        oStateModal.referencia = data?.value?.referencia || '';
        oStateModal.calle_facturacion = data?.value?.calle_facturacion || '';
        oStateModal.num_dir_facturacion = data?.value?.num_dir_facturacion || '';
        oStateModal.colonia_facturacion = data?.value?.colonia_facturacion || '';
        oStateModal.municipio_facturacion = data?.value?.municipio_facturacion || '';
        oStateModal.estado_facturacion = data?.value?.estado_facturacion || '';
        oStateModal.pais_facturacion = data?.value?.pais_facturacion || '';
        oStateModal.correo_electronico_facturacion = data?.value?.correo_electronico_facturacion || '';
        oStateModal.codigo_postal_facturacion = data?.value?.codigo_postal_facturacion || '';
        openModal();
    };

    const handleModalValidation = async () => {
        let sValidationError = '';

        switch (true) {
            case !oStateModal.nombre || !oStateModal.apellido_paterno || !oStateModal.apellido_materno:
                sValidationError = 'Todos los campos obligatorios deben ser llenados';
                break;
            case !validEmail(oStateModal.correo_electronico):
                sValidationError = 'El correo electrónico no es válido';
                break;
        }

        if (sValidationError) {
            closeModal();
            return customSwal({
                title: sValidationError,
                icon: 'error',
                thenFunction: (result) => {
                    if (result.isConfirmed) return openModal();
                },
            });
        }

        closeModal();
        const response = oStateModal.modo === 'editar' ? await clientsStore.edit(oStateModal) : await clientsStore.create(oStateModal);

        showActionTakenModal({ title: response.message || `Cliente ${oStateModal.modo === 'editar' ? 'editado' : 'agregado'} correctamente` });
        clientsStore.read();
        cleanModal();
    };

    const handleDeleteClient = async (accion: string, data: any) => {
        oStateModal.modo = accion;
        oStateModal.id_cliente = data?.value?.id_cliente || 0;
        customSwal({
            title: `¿Estás seguro de que quieres eliminar este cliente?`,
            icon: 'question',
            showDenyButton: true,
            confirmButtonText: 'Si, eliminar',
            thenFunction: async (result) => {
                if (result.isConfirmed && oStateModal?.id_cliente !== null) {
                    const response = await clientsStore.delete(oStateModal.id_cliente);
                    showActionTakenModal({ title: response.message || `Cliente eliminado correctamente` });
                    clientsStore.read();
                }
            },
        });
    };
</script>
