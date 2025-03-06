<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <a href="/productos" class="text-blue_plcco hover:underline">Producto</a>
        </li>
        <li class="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
            <span>Carrito</span>
        </li>
    </ul>

    <!-- AQUI EMPIEZA LA TABLA -->
    <div class="pt-5">
        <div class="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
            <!-- Tarjeta 1 -->
            <div class="grid gap-6 xl:col-span-3">
                <div class="panel">
                    <div class="pb-0 mt-8 overflow-x-auto">
                        <!-- AQUI -->
                        <div class="overflow-x-auto max-h-[50rem] overflow-y-auto hidden md:block">
                            <table class="w-full text-left bg-white shadow-md rounded-md">
                                <!-- Encabezado de la tabla -->
                                <thead class="bg-gray-100 text-gray-700 text-sm font-semibold rounded-t-lg sticky top-[-4px] z-10">
                                    <tr>
                                        <th class="p-2 hidden lg:table-cell">Imagen</th>
                                        <th class="p-2">N° Parte</th>
                                        <th class="p-2 hidden lg:table-cell">Seriales</th>
                                        <th class="p-2">Precio</th>
                                        <th class="p-2">Cantidad</th>
                                        <th class="p-2">Total</th>
                                        <th class="p-2 hidden lg:table-cell text-center">
                                            <!-- BOTON PARA AGREGAR PRODUCTO EN EL CARRITO -->
                                            <button
                                                type="button"
                                                class="bg-primary text-white rounded-full px-2 py-2 hover:bg-blues_plcco active:bg-blue_plcco"
                                                @click="addCartProduct"
                                            >
                                                <IconPlus />
                                            </button>
                                        </th>
                                    </tr>
                                </thead>

                                <!-- Cuerpo de la tabla -->
                                <tbody class="text-sm text-gray-600">
                                    <tr v-for="(oProduct, index) in aCartProducts" :key="oProduct.id_producto" class="hover:bg-gray-50 transition">
                                        <td class="p-3 hidden lg:table-cell">
                                            <img :src="oProduct.imagen_url" alt="Imagen del Producto" class="w-16 h-16 object-cover rounded-md shadow-sm" />
                                        </td>
                                        <td class="p-3">
                                            <input
                                                class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                                type="text"
                                                v-model="oProduct.numero_parte"
                                            />
                                        </td>
                                        <td class="p-3 hidden lg:table-cell">
                                            <select
                                                class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                                v-model="oProduct.serialSeleccionado"
                                            >
                                                <option :value="oProduct.seriales">
                                                    {{ oProduct.seriales }}
                                                </option>
                                            </select>
                                        </td>
                                        <td class="p-3">
                                            <input
                                                type="number"
                                                class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                                v-model="oProduct.precio_venta"
                                            />
                                        </td>
                                        <td class="p-3">
                                            <input
                                                type="number"
                                                class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                                v-model="oProduct.cantidad"
                                            />
                                        </td>
                                        <td class="p-3">{{ formatMoney(calcTotalProducts(oProduct.cantidad, oProduct.precio_venta)) }}</td>
                                        <td class="p-3 text-center hidden lg:table-cell">
                                            <button
                                                type="button"
                                                class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                                                @click="eliminarFila(index)"
                                            >
                                                <IconTrash />
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <!-- VERSION CELULAR -->
                        <div class="md:hidden">
                            <div v-for="(oProduct, index) in aCartProducts" :key="oProduct.id_producto" class="bg-white shadow-md rounded-md mb-4 p-4">
                                <!-- CABECERA DE LA CARD CON IMAGEN Y BOTON DE ELIMINAR -->
                                <div class="flex justify-between items-center mb-3">
                                    <img :src="oProduct.imagen_url" alt="Imagen del Producto" class="w-16 h-16 object-cover rounded-md shadow-sm" />
                                    <button
                                        type="button"
                                        class="w-fit p-2 rounded-full bg-white-light/40 dark:bg-dark/40 hover:text-primary hover:bg-white-light/90 dark:hover:bg-dark/60"
                                        @click="eliminarFila(index)"
                                    >
                                        <IconTrash />
                                    </button>
                                </div>

                                <!-- FORMULARIO DE DATOS DEL PRODUCTO -->
                                <div class="space-y-3">
                                    <!-- N° PARTE -->
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">N° Parte</label>
                                        <input
                                            class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                            type="text"
                                            v-model="oProduct.numero_parte"
                                        />
                                    </div>
                                    <!-- SERIALES -->
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Seriales</label>
                                        <select
                                            class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                            v-model="oProduct.serialSeleccionado"
                                        >
                                            <option :value="oProduct.seriales">
                                                {{ oProduct.seriales }}
                                            </option>
                                        </select>
                                    </div>

                                    <!-- PRECIO -->
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Precio</label>
                                        <input
                                            type="number"
                                            class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                            v-model="oProduct.precio_venta"
                                        />
                                    </div>

                                    <!-- CANTIDAD -->
                                    <div>
                                        <label class="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
                                        <input
                                            type="number"
                                            class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                                            v-model="oProduct.cantidad"
                                        />
                                    </div>

                                    <!-- TOTAL -->
                                    <div class="flex justify-between items-center border-t pt-3 mt-3">
                                        <span class="font-semibold text-gray-700">Total:</span>
                                        <span class="font-bold text-primary">
                                            {{ formatMoney(calcTotalProducts(oProduct.cantidad, oProduct.precio_venta)) }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <!-- AGREGAR PRODUCTO -->
                            <div class="flex justify-center my-4">
                                <button
                                    type="button"
                                    class="bg-primary text-white rounded-md px-4 py-2 hover:bg-blues_plcco active:bg-blue_plcco flex items-center"
                                    @click="addCartProduct"
                                >
                                    <IconPlus class="mr-2" />
                                    <span>Agregar Producto</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tarjeta 2 -->
            <div class="grid gap-6 xl:grid-flow-column">
                <div class="panel h-full">
                    <p class="text-lg text-center font-bold">TOTAL DE LA ORDEN</p>
                    <p class="text-2xl m-5 text-center text-primary justify-center font-semibold ltr:mr-3 rtl:ml-3">{{ formatMoney(totalCost) }}</p>
                </div>

                <div class="panel h-full">
                    <!-- Contenedor de botones agrupados -->
                    <div class="flex flex-col xl:grid xl:grid-cols-3 gap-2 col-span-2 xl:col-span- items-center justify-center">
                        <div class="flex flex-wrap gap-1 xl:col-span-4">
                            <button
                                type="button"
                                @click="modalRemision = true"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco rounded-md cursor-pointer p-2 h-10"
                            >
                                <!-- class="bg-primary text-white rounded-full px-2 py-2 hover:bg-blues_plcco active:bg-blue_plcco"/ -->
                                Remisión
                            </button>
                            <button
                                type="button"
                                @click="modalCotizacion = true"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer p-2 h-10"
                            >
                                Cotización
                            </button>
                            <button
                                type="button"
                                @click="modalEspeciales = true"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer p-2 h-10"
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
    import { onMounted, ref, computed } from 'vue';
    import { useMeta } from '@/composables/use-meta';
    import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import IconPlus from '@/components/icon/icon-plus.vue';
    import { useProductsStore } from '@/stores/productStore';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import { formatMoney, customSwal } from '@/mixins/generalfunctions';

    //Variables
    const modalRemision = ref(false);
    const modalCotizacion = ref(false);
    const modalEspeciales = ref(false);
    const productStore = useProductsStore();

    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    onMounted(async () => {});

    const aCartProducts = ref(JSON.parse(JSON.stringify(productStore.getCartProducts.map((prop) => prop.value))));

    // INICIALIZANDO LA PROPIEDAD cantidad PARA QUE EL VALOR POR DEFECTO SEA 1 EN CASO DE QUE NO VALGA NADA
    aCartProducts.value.forEach((product) => {
        if (!product.cantidad) {
            product.cantidad = 1;
        }
    });

    const calcTotalProducts = (precio_venta: number, cantidad: number) => {
        return Number(precio_venta) * Number(cantidad);
    };

    const totalCost = computed(() => {
        return (
            aCartProducts.value.reduce((sum, product) => {
                const cantidad = product.cantidad || 1;
                const price = parseFloat(product.precio_venta);
                return sum + price * cantidad;
            }, 0) || 0
        );
    });

    function eliminarFila(index: number) {
        productStore.cartProducts.splice(index, 1);
        aCartProducts.value.splice(index, 1);
    }

    // AGREGAR OTRO PRODUCTO AL CARRITO

    function addCartProduct() {
        const bValidation = aCartProducts.value.some((oProduct) => !oProduct.precio_venta || !oProduct.numero_parte || !oProduct.cantidad);
        // if (bValidation)
        //     return customSwal({
        //         title: 'Llena todos los campos antes de intentar agregar un nuevo producto',
        //         icon: 'warning',
        //     });

        aCartProducts.value.push({
            imagen_url: 'https:\/\/api.plccompany.com.mx\/storage\/productos\/Huohuo_3_1740797892.png',
            precio_venta: 0,
            numero_parte: '',
            seriales: '',
            cantidad: 1,
        });
    }
</script>
