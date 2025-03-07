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
                    <div class="mb-6">
                        <div class="flex flex-wrap gap-3 justify-center">
                            <!-- FIXME: -->
                            <button
                                @click="modalRemisiones.openModal"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer px-4 h-10 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[120px]"
                            >
                                Remisión
                            </button>
                            <button
                                @click="modalCotizaciones.openModal"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer px-4 h-10 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[120px]"
                            >
                                Cotización
                            </button>
                            <button
                                @click="modalEspeciales.openModal"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer px-4 h-10 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[120px]"
                            >
                                Especial
                            </button>
                        </div>
                    </div>

                    <!-- Datos del cliente -->
                    <div class="row-span-1">
                        <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase my-4">Datos Cliente</div>
                        <form id="form__carrito" method="get">
                            <div class="mb-4 flex items-center border-b pb-3">
                                <label for="send-email-confirmation" class="flex items-center cursor-pointer">
                                    <input type="checkbox" id="send-email-confirmation" name="send-email-confirmation" class="mr-2 h-4 w-4" />
                                    <span>Enviar confirmación por correo electrónico</span>
                                </label>
                            </div>
                            <input type="text" id="name" name="name" autocomplete="name" class="form-input border-2 mb-2" placeholder="Nombre..." required />
                            <input
                                type="email"
                                id="email"
                                name="email"
                                autocomplete="email"
                                class="form-input border-2 mb-2"
                                placeholder="Correo Electrónico..."
                                required
                            />
                            <input
                                type="text"
                                id="address-line1"
                                name="address-line1"
                                autocomplete="address-line1"
                                class="form-input border-2 mb-2"
                                placeholder="Dirección 1..."
                                required
                            />
                            <input
                                type="text"
                                id="address-line2"
                                name="address-line2"
                                autocomplete="address-line2"
                                class="form-input border-2 mb-2"
                                placeholder="Dirección 2..."
                            />
                            <input type="tel" id="phone" name="phone" autocomplete="tel" class="form-input border-2 mb-2" placeholder="Teléfono..." required />
                            <input
                                type="text"
                                id="postal-code"
                                name="postal-code"
                                autocomplete="postal-code"
                                class="form-input border-2 mb-2"
                                placeholder="Código Postal..."
                                required
                            />
                            <input
                                type="text"
                                id="address-reference"
                                name="address-reference"
                                class="form-input border-2 mb-2"
                                placeholder="Referencia..."
                                required
                            />
                            <input
                                type="text"
                                id="cross-streets"
                                name="cross-streets"
                                class="form-input border-2 mb-2"
                                placeholder="Entre Calles..."
                                required
                            />
                            <input
                                type="text"
                                id="city"
                                name="city"
                                autocomplete="address-level2"
                                class="form-input border-2 mb-2"
                                placeholder="Ciudad..."
                                required
                            />
                            <input
                                type="text"
                                id="state"
                                name="state"
                                autocomplete="address-level1"
                                class="form-input border-2 mb-2"
                                placeholder="Estado..."
                                required
                            />
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <!-- NUEVA MODAL REMISIONES -->
        <dialog :ref="modalRemisiones.modalRef" class="rounded-lg">
            <div class="modal-content p-4 sm:p-5 rounded-lg w-full text-black dark:text-white-dark">
                <div class="my-3 sm:my-5">
                    <div class="grid gap-2 sm:gap-3">
                        <!-- Header -->
                        <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase mb-2 sm:mb-4">Remisiones</div>

                        <!-- Row 1 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label for="empresa" class="block text-sm sm:text-base mb-1">Empresas</label>
                                <select id="empresa" class="form-select text-white-dark border-2 w-full text-sm"></select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="idioma" class="block text-sm sm:text-base mb-1">Idioma</label>
                                <select id="idioma" class="form-select text-white-dark border-2 w-full text-sm"></select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="tipoCambio" class="block text-sm sm:text-base mb-1">Tipo Cambio</label>
                                <input type="text" id="tipoCambio" class="form-input border-2 w-full text-sm" required />
                            </div>
                        </div>

                        <!-- Row 2 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-5">
                                <label for="paqueteria">Paquetería</label>
                                <select id="paqueteria" class="form-select text-white-dark border-2 w-full"></select>
                            </div>
                            <div class="mb-5">
                                <label for="numGuia">N° Guía</label>
                                <input type="text" id="numGuia" class="form-input border-2 w-full" required />
                            </div>
                        </div>

                        <!-- Row 3 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Tipo Moneda</label>
                                <div class="grid grid-cols-2 mt-1 sm:mt-2">
                                    <div>
                                        <label class="flex items-center cursor-pointer">
                                            <input type="radio" name="tipoMoneda" class="form-radio border-2" checked />
                                            <span class="text-dark ml-2 text-sm sm:text-base">Dólar</span>
                                        </label>
                                    </div>
                                    <div>
                                        <label class="flex items-center cursor-pointer">
                                            <input type="radio" name="tipoMoneda" class="form-radio border-2" />
                                            <span class="text-dark ml-2 text-sm sm:text-base">Pesos</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="iva" class="block text-sm sm:text-base mb-1 sm:mb-2">IVA</label>
                                <input type="checkbox" id="iva" name="iva" class="form-checkbox h-4 w-4 sm:h-5 sm:w-5" />
                            </div>
                        </div>

                        <!-- Row 4 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Envio</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                    >
                                        $
                                    </div>
                                    <input type="text" class="form-input rounded-l-none flex-1 border-2 text-sm" inputmode="numeric" pattern="[0-9]*" />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Descuento</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                    >
                                        %
                                    </div>
                                    <input type="text" class="form-input rounded-l-none flex-1 border-2 text-sm" inputmode="numeric" pattern="[0-9]*" />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="cuentaBancaria" class="block text-sm sm:text-base mb-1">Cuenta Bancaria</label>
                                <select id="cuentaBancaria" class="form-select text-white-dark border-2 w-full text-sm"></select>
                            </div>
                        </div>

                        <!-- Comentarios -->
                        <div class="mb-3 sm:mb-5">
                            <label for="comentarios" class="block text-sm sm:text-base mb-1">Comentarios</label>
                            <textarea id="comentarios" rows="2" class="form-textarea border-2 resize-none overflow-hidden w-full text-sm" required></textarea>
                        </div>

                        <!-- Botones -->
                        <div class="flex flex-col sm:flex-row justify-center gap-2 sm:gap-0 mt-2 sm:mt-4">
                            <button
                                type="button"
                                class="btn bg-gray-300 shadow-inherit mb-2 sm:mb-0 sm:mr-2 text-black hover:bg-gray-400 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md flex items-center justify-center text-sm"
                                @click="modalRemisiones.closeModal"
                            >
                                <IconX class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Cancelar
                            </button>
                            <button
                                type="button"
                                class="btn bg-primary shadow-inherit text-white hover:bg-skyblue_plcco px-3 sm:px-4 py-1.5 sm:py-2 rounded-md flex items-center justify-center text-sm"
                                @click="guardarRemision"
                            >
                                <IconSave class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Guardar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </dialog>
        <!-- NUEVA MODAL COTIZACIONES -->
        <dialog :ref="modalCotizaciones.modalRef" class="rounded-lg">
            <div class="modal-content p-4 sm:p-5 rounded-lg w-full text-black dark:text-white-dark">
                <div class="my-3 sm:my-5">
                    <div class="grid gap-2 sm:gap-3">
                        <!-- Header -->
                        <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase mb-2 sm:mb-4">Cotizaciones</div>

                        <!-- Row 1 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label for="empresa" class="block text-sm sm:text-base mb-1">Empresas</label>
                                <select id="empresa" class="form-select text-white-dark border-2 w-full text-sm"></select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="idioma" class="block text-sm sm:text-base mb-1">Idioma</label>
                                <select id="idioma" class="form-select text-white-dark border-2 w-full text-sm"></select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="tipoCambio" class="block text-sm sm:text-base mb-1">Tipo Cambio</label>
                                <input type="text" id="tipoCambio" class="form-input border-2 w-full text-sm" required />
                            </div>
                        </div>

                        <!-- Row 2 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-5">
                                <label for="terminos-pago">Términos de Pago</label>
                                <select id="terminosPago" class="form-select text-white-dark border-2 w-full"></select>
                            </div>
                            <div class="mb-5">
                                <label for="terminos-entrega">Términos de Entrega</label>
                                <input type="text" id="terminosEntrega" class="form-input border-2 w-full" required />
                            </div>
                        </div>

                        <!-- Row 3 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Tipo Moneda</label>
                                <div class="grid grid-cols-2 mt-1 sm:mt-2">
                                    <div>
                                        <label class="flex items-center cursor-pointer">
                                            <input type="radio" name="tipoMoneda" class="form-radio border-2" checked />
                                            <span class="text-dark ml-2 text-sm sm:text-base">Dólar</span>
                                        </label>
                                    </div>
                                    <div>
                                        <label class="flex items-center cursor-pointer">
                                            <input type="radio" name="tipoMoneda" class="form-radio border-2" />
                                            <span class="text-dark ml-2 text-sm sm:text-base">Pesos</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="iva" class="block text-sm sm:text-base mb-1 sm:mb-2">IVA</label>
                                <input type="checkbox" id="iva" name="iva" class="form-checkbox h-4 w-4 sm:h-5 sm:w-5" />
                            </div>
                        </div>

                        <!-- Row 4 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Envio</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                    >
                                        $
                                    </div>
                                    <input type="text" class="form-input rounded-l-none flex-1 border-2 text-sm" inputmode="numeric" pattern="[0-9]*" />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Descuento</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                    >
                                        %
                                    </div>
                                    <input type="text" class="form-input rounded-l-none flex-1 border-2 text-sm" inputmode="numeric" pattern="[0-9]*" />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="cuentaBancaria" class="block text-sm sm:text-base mb-1">Cuenta Bancaria</label>
                                <select id="cuentaBancaria" class="form-select text-white-dark border-2 w-full text-sm"></select>
                            </div>
                        </div>

                        <!-- Comentarios -->
                        <div class="mb-3 sm:mb-5">
                            <label for="comentarios" class="block text-sm sm:text-base mb-1">Comentarios</label>
                            <textarea id="comentarios" rows="2" class="form-textarea border-2 resize-none overflow-hidden w-full text-sm" required></textarea>
                        </div>

                        <!-- Botones -->
                        <div class="flex flex-col sm:flex-row justify-center gap-2 sm:gap-0 mt-2 sm:mt-4">
                            <button
                                type="button"
                                class="btn bg-gray-300 shadow-inherit mb-2 sm:mb-0 sm:mr-2 text-black hover:bg-gray-400 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md flex items-center justify-center text-sm"
                                @click="modalCotizaciones.closeModal"
                            >
                                <IconX class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Cancelar
                            </button>
                            <button
                                type="button"
                                class="btn bg-primary shadow-inherit text-white hover:bg-skyblue_plcco px-3 sm:px-4 py-1.5 sm:py-2 rounded-md flex items-center justify-center text-sm"
                                @click="guardarCotizacion"
                            >
                                <IconSave class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Guardar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </dialog>

        <!-- NUEVA MODAL ESPECIALES -->
        <dialog :ref="modalEspeciales.modalRef" class="rounded-lg w-11/12 max-w-lg">
            <div class="modal-content p-4 sm:p-5 rounded-lg w-full text-black dark:text-white-dark">
                <div class="my-3 sm:my-5">
                    <div class="grid gap-2 sm:gap-3">
                        <!-- Header -->
                        <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase mb-2 sm:mb-4">Orden Especial</div>

                        <!-- Row 1 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label for="empresa" class="block text-sm sm:text-base mb-1">Empresas</label>
                                <select id="empresa" class="form-select text-white-dark border-2 w-full text-sm"></select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="idioma" class="block text-sm sm:text-base mb-1">Idioma</label>
                                <select id="idioma" class="form-select text-white-dark border-2 w-full text-sm"></select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="tipoCambio" class="block text-sm sm:text-base mb-1">Tipo Cambio</label>
                                <input type="text" id="tipoCambio" class="form-input border-2 w-full text-sm" required />
                            </div>
                        </div>

                        <!-- Row 3 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Tipo Moneda</label>
                                <div class="grid grid-cols-2 mt-1 sm:mt-2">
                                    <div>
                                        <label class="flex items-center cursor-pointer">
                                            <input type="radio" name="tipoMoneda" class="form-radio border-2" checked />
                                            <span class="text-dark ml-2 text-sm sm:text-base">Dólar</span>
                                        </label>
                                    </div>
                                    <div>
                                        <label class="flex items-center cursor-pointer">
                                            <input type="radio" name="tipoMoneda" class="form-radio border-2" />
                                            <span class="text-dark ml-2 text-sm sm:text-base">Pesos</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="iva" class="block text-sm sm:text-base mb-1 sm:mb-2">IVA</label>
                                <input type="checkbox" id="iva" name="iva" class="form-checkbox h-4 w-4 sm:h-5 sm:w-5" />
                            </div>
                        </div>

                        <!-- Row 4 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Envio</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                    >
                                        $
                                    </div>
                                    <input type="text" class="form-input rounded-l-none flex-1 border-2 text-sm" inputmode="numeric" pattern="[0-9]*" />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Descuento</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]"
                                    >
                                        %
                                    </div>
                                    <input type="text" class="form-input rounded-l-none flex-1 border-2 text-sm" inputmode="numeric" pattern="[0-9]*" />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="cuentaBancaria" class="block text-sm sm:text-base mb-1">Cuenta Bancaria</label>
                                <select id="cuentaBancaria" class="form-select text-white-dark border-2 w-full text-sm"></select>
                            </div>
                        </div>

                        <!-- Comentarios -->
                        <div class="mb-3 sm:mb-5">
                            <label for="comentarios" class="block text-sm sm:text-base mb-1">Comentarios</label>
                            <textarea id="comentarios" rows="2" class="form-textarea border-2 resize-none overflow-hidden w-full text-sm" required></textarea>
                        </div>

                        <!-- Botones -->
                        <div class="flex flex-col sm:flex-row justify-center gap-2 sm:gap-0 mt-2 sm:mt-4">
                            <button
                                type="button"
                                class="btn bg-gray-300 shadow-inherit mb-2 sm:mb-0 sm:mr-2 text-black hover:bg-gray-400 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md flex items-center justify-center text-sm"
                                @click="modalEspeciales.closeModal"
                            >
                                <IconX class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Cancelar
                            </button>
                            <button
                                type="button"
                                class="btn bg-primary shadow-inherit text-white hover:bg-skyblue_plcco px-3 sm:px-4 py-1.5 sm:py-2 rounded-md flex items-center justify-center text-sm"
                                @click="guardarEspecial"
                            >
                                <IconSave class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Guardar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </dialog>
    </div>
</template>

<script lang="ts" setup>
    import IconPlus from '@/components/icon/icon-plus.vue';
    import IconSave from '@/components/icon/icon-save.vue';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import IconX from '@/components/icon/icon-x.vue';
    import { useMeta } from '@/composables/use-meta';
    import { formatMoney, useModal, customSwal } from '@/mixins/generalfunctions';
    import { useProductsStore } from '@/stores/productStore';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { computed, ref } from 'vue';

    const productStore = useProductsStore();

    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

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
        if (bValidation)
            return customSwal({
                title: 'Llena todos los campos antes de intentar agregar un nuevo producto',
                icon: 'warning',
            });

        aCartProducts.value.push({
            imagen_url: 'https:\/\/api.plccompany.com.mx\/storage\/productos\/Huohuo_3_1740797892.png',
            precio_venta: 0,
            numero_parte: '',
            seriales: '',
            cantidad: 1,
        });
    }

    // MANEJANDO NUEVAS MODAL WINDOWS
    // const { modalRef, openModal, closeModal } = useModal();
    const modalRemisiones = useModal();
    const modalCotizaciones = useModal();
    const modalEspeciales = useModal();

    // MODAL REMISIONES
    function guardarRemision() {
        console.log('Funcion guardarRemision ejecutada!');
    }

    // MODAL COTIZACIONES
    function guardarCotizacion() {
        console.log('Funcion guardarCotizacion ejecutada!');
    }

    // MODAL ESPECIALES
    function guardarEspecial() {
        console.log('Funcion guardarEspecial ejecutada!');
    }
</script>
