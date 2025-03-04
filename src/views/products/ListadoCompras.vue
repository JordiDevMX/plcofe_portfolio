<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="/productos" class="text-blue_plcco hover:underline">Producto</a>
        </li>
        <li class="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
            <span>Carrito</span>
        </li>
    </ul>

    <div class="pt-5">
        <div class="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
            <!-- Tarjeta 1 -->
            <div class="grid gap-6 xl:col-span-3">
                <div class="panel">
                    <div class="pb-0 mt-8 overflow-x-auto">
                        <div class="datatable text-center">
                            <vue3-datatable
                                :rows="aCopyProducts"
                                :columns="cols"
                                :totalRows="productStore.getCartCount?.length"
                                :showPageSize="false"
                                paginationInfo="Mostrando {0} - {1} de {2} registros"
                                paginationClass="bg-blue-plcco"
                            >
                                <template #imagen_url="data">
                                    <img :src="data.value.imagen_url" alt="Imagen del Producto" class="w-16 h-16 object-cover rounded" />
                                </template>
                                <template #numero_parte="data">
                                    <input type="text" class="w-1/2" v-model="data.value.numero_parte" />
                                </template>
                                <template #seriales="data">
                                    <input type="text" class="w-1/2" v-model="data.value.seriales" />
                                </template>
                                <template #precio_venta="data">
                                    <input type="number" class="w-1/2" v-model="data.value.precio_venta" min="1" />
                                </template>
                                <template #quantity="data">
                                    <input type="number" class="w-1/2" v-model="data.value.quantity" min="1" @input="updateQuantity(data.value)" />
                                </template>
                                <template #total="data">
                                    <p>{{ calcTotalProducts(data.value) }}</p>
                                </template>
                            </vue3-datatable>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tarjeta 2 -->
            <div class="grid gap-6 xl:grid-flow-column">
                <div class="panel h-full">
                    <div class="flex items-center justify-between">
                        <div>
                            <div class="text-lg font-bold">TOTAL DE LA ORDEN</div>
                        </div>
                    </div>
                    <div class="text-2xl m-5 text-center justify-center font-semibold ltr:mr-3 rtl:ml-3">${{ totalCost }}</div>
                </div>

                <div class="panel h-full">
                    <!-- Contenedor de botones agrupados -->
                    <div class="flex flex-col xl:grid xl:grid-cols-3 gap-2 col-span-2 xl:col-span- items-end">
                        <div class="flex flex-wrap gap-1 items-end justify-end xl:col-span-4">
                            <button
                                type="button"
                                @click="modalRemision = true"
                                class="btn flex items-center text-white bg-blue_plcco rounded-md cursor-pointer p-2 h-10"
                            >
                                Remisión
                            </button>
                            <button
                                type="button"
                                @click="modalCotizacion = true"
                                class="btn flex items-center text-white bg-blues_plcco border-none rounded-md cursor-pointer p-2 h-10"
                            >
                                Cotización
                            </button>
                            <button
                                type="button"
                                @click="modalEspeciales = true"
                                class="btn flex items-center text-white bg-skyblue_plcco border-none rounded-md cursor-pointer p-2 h-10"
                            >
                                Especial
                            </button>
                        </div>
                    </div>

                    <!-- Datos del cliente -->
                    <div class="row-span-1">
                        <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase my-4">Datos Cliente</div>
                        <div class="grid grid-cols-1 gap-1">
                            <div class="mb-2 flex justify-end items-center">
                                <input type="checkbox" />
                                <span class="ml-2">¿Enviar Correo?</span>
                            </div>
                            <input type="text" class="form-input border-2 mb-2" placeholder="Nombre..." required />
                            <input type="text" class="form-input border-2 mb-2" placeholder="Correo Electrónico..." required />
                            <input type="text" class="form-input border-2 mb-2" placeholder="Dirección 1..." required />
                            <input type="text" class="form-input border-2 mb-2" placeholder="Dirección 2..." required />
                            <input type="text" class="form-input border-2 mb-2" placeholder="Teléfono..." required />
                            <input type="text" class="form-input border-2 mb-2" placeholder="Código Postal..." required />
                            <input type="text" class="form-input border-2 mb-2" placeholder="Referencia..." required />
                            <input type="text" class="form-input border-2 mb-2" placeholder="Entre Calles..." required />
                            <input type="text" class="form-input border-2 mb-2" placeholder="Ciudad..." required />
                            <input type="text" class="form-input border-2 mb-2" placeholder="Estado..." required />
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Modal Remisión-->
        <TransitionRoot appear :show="modalRemision" as="template">
            <Dialog as="div" @close="modalRemision = false" class="relative z-50">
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
                            <DialogPanel class="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-lg text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalRemision = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="my-5 p-5">
                                    <div class="grid gap-3">
                                        <!-- Row 1 -->
                                        <div class="row-span-1">
                                            <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase mb-4">Remisión</div>
                                            <div class="grid grid-cols-3 gap-3">
                                                <div class="mb-5">
                                                    <label for="">Empresas</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Idioma</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Tipo Cambio</label>
                                                    <input type="text" class="form-input border-2" required />
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Row 2 -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-2 gap-3">
                                                <div class="mb-5">
                                                    <label for="">Paquetería</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">N° Guía</label>
                                                    <input type="text" class="form-input border-2" required />
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Row 3 -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-2 gap-3">
                                                <div class="mb-5">
                                                    <label for="">Tipo Moneda</label>
                                                    <div class="grid grid-cols-2">
                                                        <div>
                                                            <label class="flex items-center cursor-pointer">
                                                                <input type="radio" name="custom_radio2" class="form-radio border-2" checked />
                                                                <span class="text-dark">Dólar</span>
                                                            </label>
                                                        </div>
                                                        <div>
                                                            <label class="flex items-center cursor-pointer">
                                                                <input type="radio" name="custom_radio2" class="form-radio border-2" />
                                                                <span class="text-dark">Pesos</span>
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="mb-5 flex justify-center item-center">
                                                    <label for="url">IVA</label>
                                                    <input type="checkbox" name="custom_radio2" />
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Row 4 -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-3 gap-3">
                                                <div class="mb-5">
                                                    <label>Envio</label>
                                                    <div class="flex">
                                                        <div
                                                            class="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                                        >
                                                            $
                                                        </div>
                                                        <input
                                                            type="text"
                                                            class="form-input ltr:rounded-l-none rtl:rounded-r-none flex-1 border-2"
                                                            inputmode="numeric"
                                                            pattern="[0-9]*"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="mb-5">
                                                    <label>Descuento</label>
                                                    <div class="flex">
                                                        <div
                                                            class="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                                        >
                                                            %
                                                        </div>
                                                        <input
                                                            type="text"
                                                            class="form-input ltr:rounded-l-none rtl:rounded-r-none flex-1 border-2"
                                                            inputmode="numeric"
                                                            pattern="[0-9]*"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Cuenta Bancaria</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Comentarios -->
                                        <div class="row-span-1">
                                            <div class="mb-5">
                                                <label>Comentarios</label>
                                                <textarea
                                                    id="ctnTextarea"
                                                    rows="2"
                                                    class="form-textarea border-2 resize-none overflow-hidden"
                                                    required
                                                ></textarea>
                                            </div>
                                        </div>
                                        <!-- Botones -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                <div class="flex md:justify-center md:col-span-2">
                                                    <div class="flex justify-center items-center w-full">
                                                        <button
                                                            type="button"
                                                            class="btn bg-botonNegro shadow-inherit mr-2 text-white border-principalflex items-center"
                                                        >
                                                            <IconX class="mr-2" />
                                                            Cancelar
                                                        </button>
                                                        <button
                                                            type="button"
                                                            class="btn bg-botonAzul shadow-inherit mr-2 text-white border-principal flex items-center"
                                                        >
                                                            <IconSave class="mr-2" />
                                                            Guardar
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
        <!-- Modal Cotización-->
        <TransitionRoot appear :show="modalCotizacion" as="template">
            <Dialog as="div" @close="modalCotizacion = false" class="relative z-50">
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
                            <DialogPanel class="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-lg text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalCotizacion = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="my-5 p-5">
                                    <div class="grid gap-3">
                                        <!-- Row 1 -->
                                        <div class="row-span-1">
                                            <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase mb-4">Remisión</div>
                                            <div class="grid grid-cols-3 gap-3">
                                                <div class="mb-5">
                                                    <label for="">Empresas</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Idioma</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Tipo Cambio</label>
                                                    <input type="text" class="form-input border-2" required />
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Row 2 -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-2 gap-3">
                                                <div class="mb-5">
                                                    <label for="">Términos de Pago</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Términos de Entrega</label>
                                                    <input type="text" class="form-input border-2" required />
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Row 3 -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-2 gap-3">
                                                <div class="mb-5">
                                                    <label for="">Tipo Moneda</label>
                                                    <div class="grid grid-cols-2">
                                                        <div>
                                                            <label class="flex items-center cursor-pointer">
                                                                <input type="radio" name="custom_radio2" class="form-radio border-2" checked />
                                                                <span class="text-dark">Dólar</span>
                                                            </label>
                                                        </div>
                                                        <div>
                                                            <label class="flex items-center cursor-pointer">
                                                                <input type="radio" name="custom_radio2" class="form-radio border-2" />
                                                                <span class="text-dark">Pesos</span>
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="mb-5 flex justify-center item-center">
                                                    <label for="url">IVA</label>
                                                    <input type="checkbox" name="custom_radio2" />
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Row 4 -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-3 gap-3">
                                                <div class="mb-5">
                                                    <label>Envio</label>
                                                    <div class="flex">
                                                        <div
                                                            class="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                                        >
                                                            $
                                                        </div>
                                                        <input
                                                            type="text"
                                                            class="form-input ltr:rounded-l-none rtl:rounded-r-none flex-1 border-2"
                                                            inputmode="numeric"
                                                            pattern="[0-9]*"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="mb-5">
                                                    <label>Descuento</label>
                                                    <div class="flex">
                                                        <div
                                                            class="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                                        >
                                                            %
                                                        </div>
                                                        <input
                                                            type="text"
                                                            class="form-input ltr:rounded-l-none rtl:rounded-r-none flex-1 border-2"
                                                            inputmode="numeric"
                                                            pattern="[0-9]*"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Cuenta Bancaria</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Comentarios -->
                                        <div class="row-span-1">
                                            <div class="mb-5">
                                                <label>Comentarios</label>
                                                <textarea
                                                    id="ctnTextarea"
                                                    rows="2"
                                                    class="form-textarea border-2 resize-none overflow-hidden"
                                                    required
                                                ></textarea>
                                            </div>
                                        </div>
                                        <!-- Botones -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                <div class="flex md:justify-center md:col-span-2">
                                                    <div class="flex justify-center items-center w-full">
                                                        <button
                                                            type="button"
                                                            class="btn bg-botonNegro shadow-inherit mr-2 text-white border-principalflex items-center"
                                                        >
                                                            <IconX class="mr-2" />
                                                            Cancelar
                                                        </button>
                                                        <button
                                                            type="button"
                                                            class="btn bg-botonAzul shadow-inherit mr-2 text-white border-principal flex items-center"
                                                        >
                                                            <IconSave class="mr-2" />
                                                            Guardar
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </div>
            </Dialog>
        </TransitionRoot>
        <!-- Modal Especiales-->
        <TransitionRoot appear :show="modalEspeciales" as="template">
            <Dialog as="div" @close="modalEspeciales = false" class="relative z-50">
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
                            <DialogPanel class="panel border-0 p-0 rounded-lg overflow-hidden w-full max-w-lg text-black dark:text-white-dark">
                                <button
                                    type="button"
                                    class="absolute top-4 ltr:right-4 rtl:left-4 text-gray-400 hover:text-gray-800 dark:hover:text-gray-600 outline-none"
                                    @click="modalEspeciales = false"
                                >
                                    <svg>...</svg>
                                </button>
                                <div class="my-5 p-5">
                                    <div class="grid gap-3">
                                        <!-- Row 1 -->
                                        <div class="row-span-1">
                                            <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase mb-4">Remisión</div>
                                            <div class="grid grid-cols-3 gap-3">
                                                <div class="mb-5">
                                                    <label for="">Empresas</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Idioma</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Tipo Cambio</label>
                                                    <input type="text" class="form-input border-2" required />
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Row 3 -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-2 gap-3">
                                                <div class="mb-5">
                                                    <label for="">Tipo Moneda</label>
                                                    <div class="grid grid-cols-2">
                                                        <div>
                                                            <label class="flex items-center cursor-pointer">
                                                                <input type="radio" name="custom_radio2" class="form-radio border-2" checked />
                                                                <span class="text-dark">Dólar</span>
                                                            </label>
                                                        </div>
                                                        <div>
                                                            <label class="flex items-center cursor-pointer">
                                                                <input type="radio" name="custom_radio2" class="form-radio border-2" />
                                                                <span class="text-dark">Pesos</span>
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div class="mb-5 flex justify-center item-center">
                                                    <label for="url">IVA</label>
                                                    <input type="checkbox" name="custom_radio2" />
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Row 4 -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-3 gap-3">
                                                <div class="mb-5">
                                                    <label>Envio</label>
                                                    <div class="flex">
                                                        <div
                                                            class="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                                        >
                                                            $
                                                        </div>
                                                        <input
                                                            type="text"
                                                            class="form-input ltr:rounded-l-none rtl:rounded-r-none flex-1 border-2"
                                                            inputmode="numeric"
                                                            pattern="[0-9]*"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="mb-5">
                                                    <label>Descuento</label>
                                                    <div class="flex">
                                                        <div
                                                            class="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                                        >
                                                            %
                                                        </div>
                                                        <input
                                                            type="text"
                                                            class="form-input ltr:rounded-l-none rtl:rounded-r-none flex-1 border-2"
                                                            inputmode="numeric"
                                                            pattern="[0-9]*"
                                                        />
                                                    </div>
                                                </div>
                                                <div class="mb-5">
                                                    <label for="url">Cuenta Bancaria</label>
                                                    <select class="form-select text-white-dark border-2"></select>
                                                </div>
                                            </div>
                                        </div>
                                        <!-- Comentarios -->
                                        <div class="row-span-1">
                                            <div class="mb-5">
                                                <label>Comentarios</label>
                                                <textarea
                                                    id="ctnTextarea"
                                                    rows="2"
                                                    class="form-textarea border-2 resize-none overflow-hidden"
                                                    required
                                                ></textarea>
                                            </div>
                                        </div>
                                        <!-- Botones -->
                                        <div class="row-span-1">
                                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                <div class="flex md:justify-center md:col-span-2">
                                                    <div class="flex justify-center items-center w-full">
                                                        <button
                                                            type="button"
                                                            class="btn bg-botonNegro shadow-inherit mr-2 text-white border-principalflex items-center"
                                                        >
                                                            <IconX class="mr-2" />
                                                            Cancelar
                                                        </button>
                                                        <button
                                                            type="button"
                                                            class="btn bg-botonAzul shadow-inherit mr-2 text-white border-principal flex items-center"
                                                        >
                                                            <IconSave class="mr-2" />
                                                            Guardar
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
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
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { onMounted, ref, computed, reactive, toRaw } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import IconPlus from '@/components/icon/icon-plus.vue';
    import { useProductsStore } from '@/stores/productStore';
    import Vue3Datatable from '@bhplugin/vue3-datatable';
    import '@bhplugin/vue3-datatable/dist/style.css';

    //Variables
    const modalRemision = ref(false);
    const modalCotizacion = ref(false);
    const modalEspeciales = ref(false);
    const productStore = useProductsStore();

    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    onMounted(async () => {});

    const cols = ref([
        { field: 'imagen_url', title: 'Imagen' },
        { field: 'numero_parte', title: 'N° Parte' },
        { field: 'seriales', title: 'Seriales' },
        { field: 'precio_venta', title: 'Precio' },
        { field: 'quantity', title: 'Cantidad' },
        { field: 'total', title: 'Total' },
    ]);

    const aCopyProducts = ref(JSON.parse(JSON.stringify(productStore.getCartProducts.map((prop) => prop.value))));
    console.log(aCopyProducts.value);
    console.log(aCopyProducts.value[0]);
    // const test = aCopyProducts.value[0].quantity ? console.log('si') : (aCopyProducts.value[0].quantity = 1);
    // console.log(test);

    // INICIALIZANDO LA PROPIEDAD QUANTITY PARA QUE EL VALOR POR DEFECTO SEA 1 EN CASO DE QUE NO VALGA NADA
    aCopyProducts.value.forEach((product) => {
        if (!product.quantity) {
            product.quantity = 1;
        }
    });
    // productStore.getCartProducts.forEach((product) => {
    //     if (!product.value.quantity) {
    //         product.value.quantity = 1;
    //     }
    // });

    const updateQuantity = (product) => {
        if (!product.quantity || product.quantity < 1) product.quantity = 1;
    };

    const calcTotalProducts = (product) => {
        const quantity = product.quantity || 1;
        const price = parseFloat(product.precio_venta);
        const total = price * quantity;
        product.total = total;
        return total.toFixed(2);
    };

    const totalCost = computed(() => {
        return aCopyProducts.value
            .reduce((sum, product) => {
                const quantity = product.quantity || 1;
                const price = parseFloat(product.precio_venta);
                return sum + price * quantity;
            }, 0)
            .toFixed(2);
    });
</script>
