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
                                        <th class="p-2 text-center">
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
                            <button
                                @click="modalRemisiones.open"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer px-4 h-10 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[120px]"
                            >
                                Remisión
                            </button>
                            <button
                                @click="modalCotizaciones.open"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer px-4 h-10 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[120px]"
                            >
                                Cotización
                            </button>
                            <button
                                @click="modalEspeciales.open"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer px-4 h-10 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[120px]"
                            >
                                Especial
                            </button>
                        </div>
                    </div>

                    <!-- DATOS DEL CLIENTE -->
                    <div class="row-span-1">
                        <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase my-4">Datos Cliente</div>
                        <div class="mb-4 border-b pb-3">
                            <p class="block mt-1 text-gray-500">¿Recibir confirmación por email?</p>
                            <div class="flex my-2">
                                <div class="flex items-center text-center mr-4">
                                    <input
                                        type="radio"
                                        id="send-email-yes"
                                        name="send-email-confirmation"
                                        value="true"
                                        v-model="oOrden.enviar_confirmacion_email"
                                        class="mr-2 h-4 w-4"
                                    />
                                    <p for="send-email-yes">Sí</p>
                                </div>
                                <div class="flex items-center text-center">
                                    <input
                                        type="radio"
                                        id="send-email-no"
                                        name="send-email-confirmation"
                                        value="false"
                                        v-model="oOrden.enviar_confirmacion_email"
                                        class="mr-2 h-4 w-4"
                                    />
                                    <p for="send-email-no">No</p>
                                </div>
                            </div>
                        </div>
                        <form id="form__carrito" method="get">
                            <input
                                v-model="oOrden.nombre_cliente"
                                type="text"
                                id="name"
                                name="name"
                                autocomplete="name"
                                :class="{ 'border-red-500 border-2': formErrors.nombre_cliente, 'form-input border-2 mb-2': true }"
                                placeholder="Nombre..."
                                required
                            />
                            <input
                                v-model="oOrden.email_cliente"
                                type="email"
                                id="email"
                                name="email"
                                autocomplete="email"
                                :class="{ 'border-red-500 border-2': formErrors.email_cliente, 'form-input border-2 mb-2': true }"
                                placeholder="Correo Electrónico..."
                                required
                            />
                            <input
                                v-model="oOrden.direccion1"
                                type="text"
                                id="address-line1"
                                name="address-line1"
                                autocomplete="address"
                                :class="{ 'border-red-500 border-2': formErrors.direccion1, 'form-input border-2 mb-2': true }"
                                placeholder="Dirección 1..."
                                required
                            />
                            <input
                                v-model="oOrden.direccion2"
                                type="text"
                                id="address-line2"
                                name="address-line2"
                                autocomplete="address-line2"
                                :class="{ 'border-red-500 border-2': formErrors.direccion2, 'form-input border-2 mb-2': true }"
                                placeholder="Dirección 2..."
                            />
                            <input
                                v-model="oOrden.telefono"
                                type="tel"
                                id="phone"
                                name="phone"
                                autocomplete="tel"
                                :class="{ 'border-red-500 border-2': formErrors.telefono, 'form-input border-2 mb-2': true }"
                                placeholder="Teléfono..."
                                required
                            />
                            <input
                                v-model="oOrden.codigo_postal"
                                type="text"
                                id="postal-code"
                                name="postal-code"
                                autocomplete="postal-code"
                                :class="{ 'border-red-500 border-2': formErrors.codigo_postal, 'form-input border-2 mb-2': true }"
                                placeholder="Código Postal..."
                                required
                            />
                            <input
                                v-model="oOrden.referencia"
                                type="text"
                                id="address-reference"
                                name="address-reference"
                                :class="{ 'border-red-500 border-2': formErrors.referencia, 'form-input border-2 mb-2': true }"
                                placeholder="Referencia..."
                                required
                            />
                            <input
                                v-model="oOrden.entre_calles"
                                type="text"
                                id="cross-streets"
                                name="cross-streets"
                                :class="{ 'border-red-500 border-2': formErrors.entre_calles, 'form-input border-2 mb-2': true }"
                                placeholder="Entre Calles..."
                                required
                            />
                            <input
                                v-model="oOrden.ciudad"
                                type="text"
                                id="city"
                                name="city"
                                autocomplete="address-level2"
                                :class="{ 'border-red-500 border-2': formErrors.ciudad, 'form-input border-2 mb-2': true }"
                                placeholder="Ciudad..."
                                required
                            />
                            <input
                                v-model="oOrden.estado"
                                type="text"
                                id="state"
                                name="state"
                                autocomplete="address-level1"
                                :class="{ 'border-red-500 border-2': formErrors.estado, 'form-input border-2 mb-2': true }"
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
                                <!-- FIXME: -->
                                <label for="empresa" class="block text-sm sm:text-base mb-1">Empresas</label>
                                <select v-model="oOrden.id_empresa" id="empresa" class="form-select text-white-dark border-2 w-full text-sm" required>
                                    <template v-for="empresa in aEmpresas">
                                        <option :value="empresa">
                                            {{ empresa }}
                                        </option>
                                    </template>
                                </select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="idioma" class="block text-sm sm:text-base mb-1">Idioma</label>
                                <select v-model="oOrden.id_idioma" id="idioma" class="form-select text-white-dark border-2 w-full text-sm" required>
                                    <template v-for="idioma in aIdiomas">
                                        <option :value="idioma">
                                            {{ idioma }}
                                        </option>
                                    </template>
                                </select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="tipoCambio" class="block text-sm sm:text-base mb-1">Tipo Cambio</label>
                                <input v-model="oOrden.valor_tipo_cambio" type="number" id="tipoCambio" class="form-input border-2 w-full text-sm" required />
                            </div>
                        </div>

                        <!-- Row 2 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-5">
                                <label for="paqueteria">Paquetería</label>
                                <select v-model="oOrden.id_paqueteria" id="paqueteria" class="form-select text-white-dark border-2 w-full" required>
                                    <template v-for="paqueteria in aPaqueterias">
                                        <option :value="paqueteria">
                                            {{ paqueteria }}
                                        </option>
                                    </template>
                                </select>
                            </div>
                            <div class="mb-5">
                                <label for="numGuia">N° Guía</label>
                                <input v-model="oOrden.numero_guia" type="text" id="numGuia" class="form-input border-2 w-full" required />
                            </div>
                        </div>

                        <!-- Row 3 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Tipo Moneda</label>
                                <div class="grid grid-cols-2 mt-1 sm:mt-2">
                                    <div>
                                        <label class="flex items-center cursor-pointer">
                                            <input
                                                v-model="oOrden.id_tipo_moneda"
                                                type="radio"
                                                name="tipoMoneda"
                                                class="form-radio border-2"
                                                :value="Number(1)"
                                                checked
                                                required
                                            />
                                            <span class="text-dark ml-2 text-sm sm:text-base">Dólar</span>
                                        </label>
                                    </div>
                                    <div>
                                        <label class="flex items-center cursor-pointer">
                                            <input
                                                v-model="oOrden.id_tipo_moneda"
                                                type="radio"
                                                name="tipoMoneda"
                                                class="form-radio border-2"
                                                :value="Number(2)"
                                                required
                                            />
                                            <span class="text-dark ml-2 text-sm sm:text-base">Pesos</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="iva" class="block text-sm sm:text-base mb-1 sm:mb-2">IVA</label>
                                <input v-model="oOrden.iva" type="checkbox" id="iva" name="iva" class="form-checkbox h-4 w-4 sm:h-5 sm:w-5" />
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
                                    <input
                                        v-model="oOrden.envio"
                                        type="number"
                                        class="form-input rounded-l-none flex-1 border-2 text-sm"
                                        inputmode="numeric"
                                        pattern="[0-9]*"
                                        required
                                    />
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
                                    <input
                                        v-model="oOrden.descuento"
                                        type="number"
                                        class="form-input rounded-l-none flex-1 border-2 text-sm"
                                        inputmode="numeric"
                                        pattern="[0-9]*"
                                    />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="cuentaBancaria" class="block text-sm sm:text-base mb-1">Cuenta Bancaria</label>
                                <select
                                    v-model="oOrden.id_cuenta_bancaria"
                                    id="cuentaBancaria"
                                    class="form-select text-white-dark border-2 w-full text-sm"
                                    required
                                >
                                    <template v-for="cuenta in aCuentasBancarias">
                                        <option :value="cuenta">
                                            {{ cuenta }}
                                        </option>
                                    </template>
                                </select>
                            </div>
                        </div>

                        <!-- Comentarios -->
                        <div class="mb-3 sm:mb-5">
                            <label for="comentarios" class="block text-sm sm:text-base mb-1">Comentarios</label>
                            <textarea
                                v-model="oOrden.comentarios"
                                id="comentarios"
                                rows="2"
                                class="form-textarea border-2 resize-none overflow-hidden w-full text-sm"
                                required
                            ></textarea>
                        </div>

                        <!-- Botones -->
                        <div class="flex flex-col sm:flex-row justify-center gap-2 sm:gap-0 mt-2 sm:mt-4">
                            <button
                                type="button"
                                class="btn bg-gray-300 shadow-inherit mb-2 sm:mb-0 sm:mr-2 text-black hover:bg-gray-400 px-3 sm:px-4 py-1.5 sm:py-2 rounded-md flex items-center justify-center text-sm"
                                @click="cancelarRemision"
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
                                @click="modalCotizaciones.close"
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
                                @click="modalEspeciales.close"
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
    import { formatMoney, customSwal } from '@/mixins/generalfunctions';
    import { useProductsStore } from '@/stores/productStore';
    import '@bhplugin/vue3-datatable/dist/style.css';
    import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
    import { computed, reactive, ref } from 'vue';
    import { useModal } from '@/composables/use-modal';

    const productStore = useProductsStore();

    useMeta({ title: 'Dropdown' });
    useMeta({ title: 'Basic Table' });

    const aCartProducts = ref(JSON.parse(JSON.stringify(productStore.getCartProducts)));
    console.log(aCartProducts);
    // INICIALIZANDO LA PROPIEDAD cantidad PARA QUE EL VALOR POR DEFECTO SEA 1 EN CASO DE QUE NO VALGA NADA
    aCartProducts.value.forEach((product: { cantidad: number }) => {
        if (!product.cantidad) product.cantidad = 1;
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

    // MANEJANDO MODAL WINDOWS
    const modalRemisiones = useModal();
    const modalCotizaciones = useModal();
    const modalEspeciales = useModal();

    // MODAL REMISIONES
    async function guardarRemision() {
        console.log('Funcion guardarRemision ejecutada!');
        modalRemisiones.close();
        await handleSubmit();
        actualizarOrden();
        // vaciarModalWindow();
        console.log(oOrden);
    }

    function cancelarRemision() {
        console.log('Funcion cancelarRemision ejecutada!');
        console.log(oOrden);
        modalRemisiones.close();
        // vaciarModalWindow();
    }

    // MODAL COTIZACIONES
    function guardarCotizacion() {
        console.log('Funcion guardarCotizacion ejecutada!');
    }

    // MODAL ESPECIALES
    function guardarEspecial() {
        console.log('Funcion guardarEspecial ejecutada!');
    }

    // MANEJANDO DATOS

    const oOrden = reactive({
        id_cliente: 1,
        id_tipo_orden: 1,
        id_tipo_moneda: null,
        fecha: new Date().toISOString().split('.')[0],
        cantidad: null,
        detalles: [
            {
                id_producto: null,
                seriales: '',
                nombre: '',
                cantidad: null,
                precio: null,
            },
        ],
        nombre_cliente: '',
        id_empresa: null,
        valor_tipo_cambio: null,
        descuento: null,
        envio: null,
        iva: 0,
        comentarios: '',
        numero_guia: '',
        terminos_pago: '',
        terminos_entrega: '',
        id_idioma: null,
        id_cuenta_bancaria: null,
        orden_especial: false,
        id_estado_orden: null,
        fecha_entrega: '',
        id_paqueteria: null,

        // Datos adicionales del cliente
        email_cliente: '',
        direccion1: '',
        direccion2: '',
        telefono: '',
        codigo_postal: '',
        referencia: '',
        entre_calles: '',
        ciudad: '',
        estado: '',
        enviar_confirmacion_email: false,
    });

    const aCliente = ref([
        {
            nombre_cliente: 'Code Juan Pérez',
            id_empresa: 11,
            valor_tipo_cambio: 120.5,
            descuento: 110.0,
            envio: 150.0,
            iva: 116.0,
            comentarios: 'Code Comentarios adicionales sobre la orden',
            numero_guia: 'Code 12345ABC',
            terminos_pago: 'Code 30 días',
            terminos_entrega: 'Code Entrega inmediata',
            id_idioma: 11,
            id_cuenta_bancaria: 11,
            orden_especial: false,
            id_estado_orden: 11,
            fecha_entrega: 'Code 2025-02-01T12:00:00',
            id_paqueteria: 11,
        },
    ]);

    // DATOS REQUERIDOS POR LA API
    function handleCreateOrden() {
        const oApiOrden = reactive({
            id_cliente: oOrden.id_cliente || 1,
            id_tipo_orden: oOrden.id_tipo_orden || 1,
            id_tipo_moneda: oOrden.id_tipo_moneda || 1,
            fecha: oOrden.fecha,
            cantidad: oOrden.cantidad || 1,
            detalles: oOrden.detalles || [
                {
                    id_producto: 1,
                    seriales: '',
                    nombre: '',
                    cantidad: 0,
                    precio: 0,
                },
            ],
            nombre_cliente: oOrden.nombre_cliente,
            id_empresa: oOrden.id_empresa || 1,
            valor_tipo_cambio: oOrden.valor_tipo_cambio || 0,
            descuento: oOrden.descuento || 0,
            envio: oOrden.envio || 0,
            iva: oOrden.iva ? 16 : 0,
            comentarios: oOrden.comentarios,
            numero_guia: oOrden.numero_guia,
            terminos_pago: oOrden.terminos_pago,
            terminos_entrega: oOrden.terminos_entrega,
            id_idioma: oOrden.id_idioma || 1,
            id_cuenta_bancaria: oOrden.id_cuenta_bancaria || 1,
            orden_especial: oOrden.orden_especial,
            id_estado_orden: oOrden.id_estado_orden || 1,
            fecha_entrega: oOrden.fecha_entrega,
            id_paqueteria: oOrden.id_paqueteria || 1,
        });
        console.log(oApiOrden);
        // productStore.createOrder(oOrden);
    }

    // const aEmpresas = ref(['Nvidia', 'AMD', 'HP', 'KADOKAWA']);
    const aEmpresas = ref([1, 2, 3, 4]);
    const aIdiomas = ref([1, 2]);
    // const aPaqueterias = ref(['FedEx', 'DHL', 'Estafeta']);
    const aPaqueterias = ref([1, 2, 3]);
    // const aCuentasBancarias = ref(['BBVA', 'Santander', 'HSBC']);
    const aCuentasBancarias = ref([1, 2, 3]);

    // VALIDANDO DATOS
    // En el setup de tu componente
    const formErrors = ref({
        nombre_cliente: false,
        email_cliente: false,
        direccion1: false,
        direccion2: false,
        telefono: false,
        codigo_postal: false,
        referencia: false,
        entre_calles: false,
        ciudad: false,
        estado: false,
        productos: [],
    });

    // Función auxiliar para validar formato de email
    const validarEmail = (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    };

    const validarProductosCarrito = (productos) => {
        if (!productos.value || productos.value.length === 0) return false;

        for (const producto of productos.value) {
            if (!producto || !producto.numero_parte || !producto.precio_venta || !producto.cantidad) {
                return false;
            }

            // VALIDANDO QUE PRECIO Y CANTIDAD SEAN VALORES POSITIVOS
            if (parseFloat(producto.precio_venta) <= 0 || parseInt(producto.cantidad) <= 0) {
                return false;
            }
        }
        return true;
    };

    //
    const validarFormularioYCarrito = () => {
        // Resetear errores
        Object.keys(formErrors.value).forEach((key) => {
            if (key !== 'productos') {
                formErrors.value[key] = false;
            }
        });
        formErrors.value.productos = [];

        let sValidationErrorMsg = '';

        // VALIDANDO CAMPOS
        switch (true) {
            case !oOrden.nombre_cliente:
                sValidationErrorMsg = 'Debe ingresar el nombre del cliente';
                formErrors.value.nombre_cliente = true;
                break;
            case !validarEmail(oOrden.email_cliente):
                sValidationErrorMsg = 'El correo electrónico ingresado no es válido';
                formErrors.value.email_cliente = true;
                break;
            // case !oOrden.direccion1:
            //     sValidationErrorMsg = 'Debe ingresar la dirección principal';
            //     formErrors.value.direccion1 = true;
            //     break;
            // case !oOrden.direccion2:
            //     sValidationErrorMsg = 'Debe ingresar la dirección secundaria';
            //     formErrors.value.direccion2 = true;
            //     break;
            // case !oOrden.telefono:
            //     sValidationErrorMsg = 'Debe ingresar un número de teléfono';
            //     formErrors.value.telefono = true;
            //     break;
            // case !oOrden.codigo_postal:
            //     sValidationErrorMsg = 'Debe ingresar el código postal';
            //     formErrors.value.codigo_postal = true;
            //     break;
            // case !oOrden.referencia:
            //     sValidationErrorMsg = 'Debe ingresar una referencia de dirección';
            //     formErrors.value.referencia = true;
            //     break;
            // case !oOrden.entre_calles:
            //     sValidationErrorMsg = 'Debe ingresar las calles de referencia';
            //     formErrors.value.entre_calles = true;
            //     break;
            // case !oOrden.ciudad:
            //     sValidationErrorMsg = 'Debe ingresar la ciudad';
            //     formErrors.value.ciudad = true;
            //     break;
            // case !oOrden.estado:
            //     sValidationErrorMsg = 'Debe ingresar el estado';
            //     formErrors.value.estado = true;
            //     break;

            // VALIDANDO CARRITO
            case !aCartProducts.value || aCartProducts.value.length === 0:
                console.log(aCartProducts);
                sValidationErrorMsg = 'Debe agregar al menos un producto al carrito';
                break;
            case !validarProductosCarrito(aCartProducts):
                sValidationErrorMsg = 'Todos los productos deben tener número de parte, precio y cantidad válidos';
                // formErrors.value.productos = ???
                break;
        }

        if (sValidationErrorMsg) {
            customSwal({
                title: sValidationErrorMsg,
                icon: 'warning',
            });
            return false;
        }

        return true;
    };

    // const validarFormularioYCarrito = () => {
    //     let sValidationErrorMsg = '';
    //     let aCamposInvalidos = [];
    //     // VALIDACION DE LOS DATOS DEL CLIENTE
    //     switch (true) {
    //         case !oOrden.nombre_cliente:
    //             sValidationErrorMsg = 'Debe ingresar el nombre del cliente';
    //             break;
    //         case !oOrden.email_cliente:
    //             sValidationErrorMsg = 'Debe ingresar un correo electrónico';
    //             break;
    //         // case !validarEmail(oOrden.email_cliente):
    //         //     sValidationErrorMsg = 'El correo electrónico ingresado no es válido';
    //         //     break;
    //         // case !oOrden.direccion1:
    //         //     sValidationErrorMsg = 'Debe ingresar la dirección principal';
    //         //     break;
    //         // case !oOrden.telefono:
    //         //     sValidationErrorMsg = 'Debe ingresar un número de teléfono';
    //         //     break;
    //         // case !oOrden.codigo_postal:
    //         //     sValidationErrorMsg = 'Debe ingresar el código postal';
    //         //     break;
    //         // case !oOrden.referencia:
    //         //     sValidationErrorMsg = 'Debe ingresar una referencia de dirección';
    //         //     break;
    //         // case !oOrden.entre_calles:
    //         //     sValidationErrorMsg = 'Debe ingresar las calles de referencia';
    //         //     break;
    //         // case !oOrden.ciudad:
    //         //     sValidationErrorMsg = 'Debe ingresar la ciudad';
    //         //     break;
    //         // case !oOrden.estado:
    //         //     sValidationErrorMsg = 'Debe ingresar el estado';
    //         //     break;

    //         // VALIDANDO CARRITO
    //         case !aCartProducts || aCartProducts.length === 0:
    //             sValidationErrorMsg = 'Debe agregar al menos un producto al carrito';
    //             break;
    //         case !validarProductosCarrito(aCartProducts):
    //             sValidationErrorMsg = 'Todos los productos deben tener número de parte, precio y cantidad válidos';
    //             break;
    //     }

    //     if (sValidationErrorMsg) {
    //         return customSwal({
    //             title: sValidationErrorMsg,
    //             icon: 'error',
    //         });
    //     }
    //     return true;
    // };

    // FUNCION PRINCIPAL PARA MANEJAR EL ENVIO DEL FORMULARIO
    const handleSubmit = async () => {
        // VALIDANDO FORMULARIO Y CARRITO
        const esValido = validarFormularioYCarrito();

        if (!esValido) return;

        actualizarOrden();

        try {
            const response = await productStore.createOrder(oOrden);

            customSwal({
                title: response.message,
                icon: 'success',
            });
        } catch (error) {
            customSwal({
                title: 'Error al crear la orden',
                // message: error.message || 'Ocurrió un error inesperado',
                icon: 'error',
            });
        }
    };

    // BORRANDO DATOS PARA VOLVER A USAR TODOS LOS INPUTS
    function vaciarModalWindow() {
        // DATOS DE LA MODAL WINDOW
        oOrden.id_empresa = null;
        oOrden.id_idioma = null;
        oOrden.valor_tipo_cambio = null;
        oOrden.id_paqueteria = null;
        oOrden.numero_guia = '';
        oOrden.id_tipo_moneda = null;
        oOrden.iva = null;
        oOrden.envio = null;
        oOrden.descuento = null;
        oOrden.terminos_pago = '';
        oOrden.terminos_entrega = '';
        oOrden.id_cuenta_bancaria = null;
        oOrden.comentarios = '';
        oOrden.orden_especial = false;
    }

    function vaciarOrden() {
        // DATOS DEL RESTO DE LA PAGINA
        oOrden.id_cliente = 0;
        oOrden.id_tipo_orden = 0;
        oOrden.fecha = '';
        oOrden.cantidad = null;
        oOrden.detalles = [
            {
                id_producto: null,
                seriales: '',
                nombre: '',
                cantidad: null,
                precio: null,
            },
            {
                id_producto: null,
                seriales: '',
                nombre: '',
                cantidad: null,
                precio: null,
            },
        ];
        // DATOS ADICIONALES DEL CLIENTE (DATOS DE LA FORM)
        oOrden.enviar_confirmacion_email = false;
        oOrden.nombre_cliente = '';
        oOrden.email_cliente = '';
        oOrden.direccion1 = '';
        oOrden.direccion2 = '';
        oOrden.telefono = '';
        oOrden.codigo_postal = '';
        oOrden.referencia = '';
        oOrden.entre_calles = '';
        oOrden.ciudad = '';
        oOrden.estado = '';
        oOrden.fecha_entrega = '';
        oOrden.id_estado_orden = null;
    }

    // GUARDANDO LOS DATOS DEL MODAL
    const actualizarOrden = () => {
        // DEJAR LIMPIO EL ARRAY ANTES DE INTENTAR ACTUALIZARLO
        oOrden.detalles = [];

        aCartProducts.value.forEach((oProduct) => {
            oOrden.detalles.push({
                id_producto: oProduct.id_producto,
                seriales: oProduct.serialSeleccionado || oProduct.seriales,
                nombre: oProduct.nombre || '',
                cantidad: oProduct.cantidad,
                precio: oProduct.precio_venta,
            });
        });

        // SUMANDO LA CANTIDAD TOTAL DE CADA PRODUCTO
        oOrden.cantidad = aCartProducts.value.reduce((total, product) => total + Number(product.cantidad), 0);
    };
</script>
