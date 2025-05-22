<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
        <li>
            <router-link :to="`${sIdOrden ? '/Ordenes' : '/'}`" class="text-primary hover:underline">
                {{ sIdOrden ? 'Ordenes y Cotizaciones' : 'Productos' }}
            </router-link>
        </li>
        <li class="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
            <span>{{ sIdOrden ? 'Editar Orden' : 'Carrito' }}</span>
        </li>
    </ul>

    <!-- TABLA VERSION ESCRITORIO -->
    <div class="pt-5">
        <div class="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-6">
            <!-- Tarjeta 1 -->
            <div class="grid gap-6 xl:col-span-3">
                <div class="panel">
                    <div class="pb-0 mt-8 overflow-x-auto">
                        <div class="overflow-x-auto max-h-[50rem] overflow-y-auto hidden md:block">
                            <table class="w-full text-left bg-white dark:bg-black shadow-md rounded-md">
                                <!-- Encabezado de la tabla -->
                                <thead
                                    class="bg-white-light dark:bg-dark text-dark dark:text-white-dark text-sm font-semibold rounded-t-lg sticky top-[-4px] z-10"
                                >
                                    <tr>
                                        <th class="p-2 hidden lg:table-cell">Imagen</th>
                                        <th class="p-2">Descripción</th>
                                        <th class="p-2 hidden lg:table-cell">Seriales</th>
                                        <th class="p-2">Precio</th>
                                        <th class="p-2">Cantidad</th>
                                        <th class="p-2">Total</th>
                                        <th class="p-2 text-center">
                                            <!-- BOTON PARA AGREGAR PRODUCTO EN EL CARRITO -->
                                            <button
                                                class="bg-primary text-white rounded-full px-2 py-2 hover:bg-blues_plcco active:bg-blue_plcco focus:bg-green_plcco"
                                                @click="addCartProduct"
                                            >
                                                <IconPlus />
                                            </button>
                                        </th>
                                    </tr>
                                </thead>

                                <!-- Cuerpo de la tabla -->
                                <tbody class="text-sm text-black dark:text-white-dark">
                                    <tr v-if="aCartProducts.length === 0">
                                        <td colspan="9" class="text-center">Aún no has agregado ningún producto</td>
                                    </tr>
                                    <tr
                                        v-for="(oProduct, index) in aCartProducts"
                                        :key="oProduct.id_producto"
                                        class="hover:bg-white-light/40 dark:hover:bg-dark/40 transition"
                                    >
                                        <!-- IMAGEN -->
                                        <td class="p-3 hidden lg:table-cell">
                                            <img
                                                :src="oProduct.imagen_url || genericProductImg"
                                                alt="Imagen del Producto"
                                                class="w-16 h-16 object-cover rounded-md shadow-sm"
                                            />
                                        </td>
                                        <!-- NOMBRE PRODUCTO -->
                                        <td class="p-3">
                                            <input
                                                class="w-full border border-white-light dark:border-dark rounded-md p-2 bg-white dark:bg-black focus:ring focus:ring-primary-light dark:focus:ring-primary-dark-light"
                                                type="text"
                                                v-model="oProduct.nombre"
                                            />
                                        </td>
                                        <!-- SERIALES -->
                                        <td class="p-3 hidden lg:table-cell">
                                            <select
                                                class="w-full border border-white-light dark:border-dark rounded-md p-2 bg-white dark:bg-black focus:ring focus:ring-primary-light dark:focus:ring-primary-dark-light"
                                                v-model="oProduct.seriales"
                                            >
                                                <option :value="oProduct.seriales">
                                                    {{ oProduct.seriales }}
                                                </option>
                                            </select>
                                        </td>
                                        <!-- PRECIO -->
                                        <td class="p-3">
                                            <input
                                                type="number"
                                                inputmode="decimal"
                                                pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                                min="0"
                                                required
                                                class="w-full border border-white-light dark:border-dark rounded-md p-2 bg-white dark:bg-black focus:ring focus:ring-primary-light dark:focus:ring-primary-dark-light"
                                                v-model="oProduct.precio"
                                            />
                                        </td>
                                        <!-- CANTIDAD -->
                                        <td class="p-3">
                                            <input
                                                type="number"
                                                inputmode="decimal"
                                                pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                                min="0"
                                                required
                                                class="w-full border border-white-light dark:border-dark rounded-md p-2 bg-white dark:bg-black focus:ring focus:ring-primary-light dark:focus:ring-primary-dark-light"
                                                v-model="oProduct.cantidad"
                                            />
                                        </td>
                                        <!-- TOTAL DEL PRODUCTO -->
                                        <td class="p-3">{{ formatMoney(calcTotalProducts(oProduct.cantidad, oProduct.precio)) }}</td>
                                        <!-- ACCIONES -->
                                        <td class="p-3 text-center lg:table-cell">
                                            <button
                                                class="w-fit p-2 rounded-full text-danger dark:bg-dark/40 hover:bg-white-light/40 dark:hover:bg-dark/60 focus:bg-green_plcco"
                                                @click="eliminarFila(index)"
                                                title="Eliminar"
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
                            <div
                                v-if="aCartProducts.length === 0"
                                class="bg-white dark:bg-black shadow-md rounded-lg mb-4 p-4 border border-gray-100 dark:border-slate-700"
                            >
                                <p class="text-center text-gray-500 dark:text-gray-400">Aún no has agregado ningún producto</p>
                            </div>
                            <div
                                v-for="(oProduct, index) in aCartProducts"
                                :key="oProduct.id_producto"
                                class="bg-white dark:bg-black shadow-md rounded-lg mb-4 p-4 border border-gray-100 dark:border-slate-700"
                            >
                                <!-- CABECERA DE LA CARD CON IMAGEN Y BOTON DE ELIMINAR -->
                                <div class="flex justify-between items-center mb-3">
                                    <img
                                        :src="oProduct.imagen_url || genericProductImg"
                                        alt="Imagen del Producto"
                                        class="w-16 h-16 object-cover rounded-md shadow-sm"
                                    />
                                    <div class="ml-4 flex-grow">
                                        <h3 class="font-semibold text-lg text-gray-800 dark:text-white">{{ oProduct?.nombre || 'Nuevo Producto' }}</h3>
                                        <p class="text-primary">{{ oProduct.id_fabricante?.nombre || 'Sin Fabricante' }}</p>
                                    </div>
                                    <button
                                        class="w-fit ml-4 p-2 rounded-full bg-white-light/40 dark:bg-dark/40 text-danger hover:bg-white-light/90 dark:hover:bg-dark/60 focus:bg-green_plcco"
                                        @click="eliminarFila(index)"
                                    >
                                        <IconTrash />
                                    </button>
                                </div>

                                <!-- FORMULARIO DE DATOS DEL PRODUCTO -->
                                <div class="space-y-3">
                                    <!-- NOMBRE PRODUCTO -->
                                    <div>
                                        <label class="block text-sm font-medium text-black dark:text-white-dark mb-1">Descripción</label>
                                        <input
                                            class="w-full border border-white-light dark:border-dark rounded-md p-2 bg-white dark:bg-black focus:ring focus:ring-primary-light dark:focus:ring-primary-dark-light"
                                            type="text"
                                            v-model="oProduct.nombre"
                                        />
                                    </div>
                                    <!-- SERIALES -->
                                    <div>
                                        <label class="block text-sm font-medium text-black dark:text-white-dark mb-1">Seriales</label>
                                        <select
                                            class="w-full border border-white-light dark:border-dark rounded-md p-2 bg-white dark:bg-black focus:ring focus:ring-primary-light dark:focus:ring-primary-dark-light"
                                            v-model="oProduct.serialSeleccionado"
                                        >
                                            <option :value="oProduct.seriales">
                                                {{ oProduct.seriales }}
                                            </option>
                                        </select>
                                    </div>

                                    <!-- PRECIO -->
                                    <div>
                                        <label class="block text-sm font-medium text-black dark:text-white-dark mb-1">Precio</label>
                                        <input
                                            type="number"
                                            inputmode="decimal"
                                            pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                            min="0"
                                            required
                                            class="w-full border border-white-light dark:border-dark rounded-md p-2 bg-white dark:bg-black focus:ring focus:ring-primary-light dark:focus:ring-primary-dark-light"
                                            v-model="oProduct.precio"
                                        />
                                    </div>

                                    <!-- CANTIDAD -->
                                    <div>
                                        <label class="block text-sm font-medium text-black dark:text-white-dark mb-1">Cantidad</label>
                                        <input
                                            type="number"
                                            inputmode="decimal"
                                            pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                            min="0"
                                            required
                                            class="w-full border border-white-light dark:border-dark rounded-md p-2 bg-white dark:bg-black focus:ring focus:ring-primary-light dark:focus:ring-primary-dark-light"
                                            v-model="oProduct.cantidad"
                                        />
                                    </div>

                                    <!-- TOTAL -->
                                    <div class="flex justify-between items-center border-t border-white-light dark:border-dark pt-3 mt-3">
                                        <span class="font-semibold text-black dark:text-white-dark">Total:</span>
                                        <span class="font-bold text-primary">
                                            {{ formatMoney(calcTotalProducts(oProduct.cantidad, oProduct.precio)) }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <!-- AGREGAR PRODUCTO -->
                            <div class="flex justify-center my-4">
                                <button
                                    class="bg-primary text-white rounded-md px-4 py-2 hover:bg-blues_plcco active:bg-blue_plcco flex items-center focus:bg-green_plcco"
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
                                @click="handleOpenModal('remisiones')"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer px-4 h-10 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[120px] focus:bg-green_plcco"
                            >
                                Remisión
                            </button>
                            <button
                                @click="handleOpenModal('cotizaciones')"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer px-4 h-10 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[120px] focus:bg-green_plcco"
                            >
                                Cotización
                            </button>
                            <button
                                @click="handleOpenModal('especiales')"
                                class="btn flex items-center text-white bg-primary hover:bg-blues_plcco active:bg-blue_plcco border-none rounded-md cursor-pointer px-4 h-10 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[120px] focus:bg-green_plcco"
                            >
                                Especial
                            </button>
                        </div>
                    </div>

                    <!-- DATOS DEL CLIENTE -->
                    <div class="row-span-1">
                        <div
                            class="dark:text-white-light border border-[#0d0f39] dark:border-white-dark p-2 text-[#0d0f39] text-center rounded-xl uppercase my-4"
                        >
                            Datos Cliente
                        </div>
                        <div class="relative border border-white-dark/20 rounded-md flex items-center w-full shadow-sm">
                            <!-- BUSCAR AL CLIENTE -->
                            <input
                                type="text"
                                placeholder="Buscar Cliente...."
                                class="form-input border-0 rounded-l-md focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-primary placeholder:tracking-wider focus:outline-none py-3 px-4 w-full"
                                v-model="(clientsStore.getFilters as clientsFilters).nombre_completo"
                                :disabled="clientsStore.isLoading"
                                @keyup.enter="handleClientSearch({ current_page: 1 })"
                            />

                            <button class="text-blue_plcco dark:text-white p-2 flex items-center justify-center focus:bg-green_plcco">
                                <IconSearch />
                            </button>
                        </div>
                        <div class="mb-4 border-b pb-3">
                            <p class="block mt-1 text-gray-500">¿Recibir confirmación por email?</p>
                            <div class="flex my-2">
                                <div class="flex items-center text-center mr-4">
                                    <input
                                        v-model="oOrden.enviar_correo"
                                        type="radio"
                                        name="send-email-confirmation"
                                        id="send-email-yes"
                                        class="mr-2 h-4 w-4"
                                        :value="true"
                                    />
                                    <p for="send-email-yes">Sí</p>
                                </div>
                                <div class="flex items-center text-center">
                                    <input
                                        v-model="oOrden.enviar_correo"
                                        type="radio"
                                        id="send-email-no"
                                        name="send-email-confirmation"
                                        class="mr-2 h-4 w-4"
                                        :value="false"
                                    />
                                    <p for="send-email-no">No</p>
                                </div>
                            </div>
                        </div>
                        <form id="form__carrito" method="get">
                            <input
                                v-model="oOrden.nombre"
                                type="text"
                                id="given-name"
                                name="given-name"
                                autocomplete="given-name"
                                :class="{ 'border-red-500 border-2': formErrors.nombre, 'form-input border-2 mb-2': true }"
                                placeholder="Nombre..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.apellido_paterno"
                                type="text"
                                id="family-name"
                                name="family-name"
                                autocomplete="family-name"
                                :class="{ 'border-red-500 border-2': formErrors.apellido_paterno, 'form-input border-2 mb-2': true }"
                                placeholder="Apellido Paterno..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.apellido_materno"
                                type="text"
                                id="additional-name"
                                name="additional-name"
                                autocomplete="additional-name"
                                :class="{ 'border-red-500 border-2': formErrors.apellido_materno, 'form-input border-2 mb-2': true }"
                                placeholder="Apellido Materno..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.correo_electronico"
                                type="email"
                                id="email"
                                name="email"
                                autocomplete="email"
                                :class="{ 'border-red-500 border-2': formErrors.correo_electronico, 'form-input border-2 mb-2': true }"
                                placeholder="Correo Electrónico..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.direccion1"
                                type="text"
                                id="address-line1"
                                name="address-line1"
                                autocomplete="address-line1"
                                class="form-input border-2 mb-2"
                                placeholder="Dirección 1..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.direccion2"
                                type="text"
                                id="address-line2"
                                name="address-line2"
                                autocomplete="address-line2"
                                class="form-input border-2 mb-2"
                                placeholder="Dirección 2..."
                                :disabled="clientsStore.isLoading"
                            />
                            <input
                                v-model="oOrden.telefono"
                                type="tel"
                                id="phone"
                                name="phone"
                                autocomplete="tel"
                                class="form-input border-2 mb-2"
                                placeholder="Teléfono..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.codigo_postal"
                                type="text"
                                id="postal-code"
                                name="postal-code"
                                autocomplete="postal-code"
                                class="form-input border-2 mb-2"
                                placeholder="Código Postal..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.referencia"
                                type="text"
                                id="address-reference"
                                name="address-reference"
                                class="form-input border-2 mb-2"
                                placeholder="Referencia..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.entre_calles"
                                type="text"
                                id="cross-streets"
                                name="cross-streets"
                                class="form-input border-2 mb-2"
                                placeholder="Entre Calles..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.ciudad"
                                type="text"
                                id="city"
                                name="city"
                                autocomplete="address-level2"
                                class="form-input border-2 mb-2"
                                placeholder="Ciudad..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                            <input
                                v-model="oOrden.estado"
                                type="text"
                                id="state"
                                name="state"
                                autocomplete="address-level1"
                                class="form-input border-2 mb-2"
                                placeholder="Estado..."
                                :disabled="clientsStore.isLoading"
                                required
                            />
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <!--MODAL REMISIONES -->
        <ModalWindow ref="modalRemisiones">
            <div class="my-3 sm:my-5">
                <div class="grid gap-2 sm:gap-3">
                    <!-- Header -->
                    <h2 class="border border-[#0d0f39] p-2 text-[#0d0f39] dark:text-white dark:border-white text-center rounded-xl uppercase mb-2 sm:mb-4">
                        Remisiones
                    </h2>
                    <!-- Row 1 -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                        <div class="mb-3 sm:mb-5">
                            <label for="empresa" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Empresas</label>
                            <select
                                v-model="oOrden.id_empresa"
                                id="empresa"
                                class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                required
                            >
                                <option v-for="empresa in aEmpresas" :key="empresa.id_empresa" :value="empresa.id_empresa">
                                    {{ empresa.nombre }}
                                </option>
                            </select>
                        </div>
                        <div class="mb-3 sm:mb-5">
                            <label for="idioma" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Idioma</label>
                            <select
                                v-model="oOrden.id_idioma"
                                id="idioma"
                                class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                required
                            >
                                <option v-for="idioma in aIdiomas" :key="idioma.id_idioma" :value="idioma.id_idioma">
                                    {{ idioma.nombre }}
                                </option>
                            </select>
                        </div>
                        <div class="mb-3 sm:mb-5">
                            <label for="tipoCambio" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Tipo Cambio</label>
                            <input
                                v-model="oOrden.valor_tipo_cambio"
                                type="number"
                                inputmode="decimal"
                                pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                id="tipoCambio"
                                class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                required
                            />
                        </div>
                    </div>

                    <!-- Row 2 -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                        <div class="mb-5">
                            <label for="paqueteria" class="dark:text-white-dark">Paquetería</label>
                            <select
                                v-model="oOrden.id_paqueteria"
                                id="paqueteria"
                                class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full"
                                required
                            >
                                <option v-for="paqueteria in aPaqueterias" :key="paqueteria.id_paqueteria" :value="paqueteria.id_paqueteria">
                                    {{ paqueteria.nombre }}
                                </option>
                            </select>
                        </div>
                        <div class="mb-5">
                            <label for="numGuia" class="dark:text-white-dark">N° Guía</label>
                            <input
                                v-model="oOrden.numero_guia"
                                type="text"
                                id="numGuia"
                                class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full"
                                required
                            />
                        </div>
                    </div>

                    <!-- Row 3 -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                        <div class="mb-3 sm:mb-5">
                            <label class="block text-sm sm:text-base mb-1 dark:text-white-dark">Tipo Moneda</label>
                            <div class="grid grid-cols-2 mt-1 sm:mt-2">
                                <div class="flex items-center">
                                    <input
                                        v-model="oOrden.id_tipo_moneda"
                                        id="USD"
                                        type="radio"
                                        class="form-radio border-2 dark:border-gray-700 focus:bg-primary-light dark:focus:bg-primary"
                                        :value="2"
                                        required
                                    />
                                    <label for="USD" class="mt-1 cursor-pointer text-dark dark:text-white-dark ml-2 text-sm sm:text-base">Dólar</label>
                                </div>
                                <div class="flex items-center">
                                    <input
                                        v-model="oOrden.id_tipo_moneda"
                                        id="MXN"
                                        type="radio"
                                        class="form-radio border-2 dark:border-gray-700 focus:bg-primary-light dark:focus:bg-primary"
                                        :value="1"
                                        required
                                    />
                                    <label for="MXN" class="mt-1 cursor-pointer text-dark dark:text-white-dark ml-2 text-sm sm:text-base">Pesos</label>
                                </div>
                            </div>
                        </div>
                        <div class="mb-3 sm:mb-5">
                            <label for="iva" class="block text-sm sm:text-base mb-1 sm:mb-2 dark:text-white-dark">IVA</label>
                            <input
                                v-model="bIVA"
                                type="checkbox"
                                id="iva"
                                name="iva"
                                class="form-checkbox h-4 w-4 sm:h-5 sm:w-5 dark:border-gray-700 dark:bg-gray-700 focus:bg-primary-light dark:focus:bg-primary"
                            />
                        </div>
                    </div>

                    <!-- Row 4 -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                        <div class="mb-3 sm:mb-5">
                            <label class="block text-sm sm:text-base mb-1 dark:text-white-dark">Envio</label>
                            <div class="flex">
                                <div
                                    class="bg-[#eee] dark:bg-[#2d2d2d] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:text-white-dark"
                                >
                                    $
                                </div>
                                <input
                                    v-model="oOrden.envio"
                                    type="number"
                                    inputmode="decimal"
                                    pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                    min="0"
                                    class="form-input rounded-l-none flex-1 border-2 text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                                    required
                                />
                            </div>
                        </div>
                        <div class="mb-3 sm:mb-5">
                            <label class="block text-sm sm:text-base mb-1 dark:text-white-dark">Descuento</label>
                            <div class="flex">
                                <div
                                    class="bg-[#eee] dark:bg-[#2d2d2d] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:text-white-dark"
                                >
                                    %
                                </div>
                                <input
                                    v-model="oOrden.descuento"
                                    type="number"
                                    inputmode="decimal"
                                    pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                    min="0"
                                    max="100"
                                    class="form-input rounded-l-none flex-1 border-2 text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                                    required
                                />
                            </div>
                        </div>
                        <div class="mb-3 sm:mb-5">
                            <label for="cuentaBancaria" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Cuenta Bancaria</label>
                            <select
                                v-model="oOrden.id_cuenta_bancaria"
                                id="cuentaBancaria"
                                class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                required
                            >
                                <option v-for="cuenta in aCuentasBancarias" :key="cuenta.id_cuenta_bancaria" :value="cuenta.id_cuenta_bancaria">
                                    {{ cuenta.nombre_cuenta }}
                                </option>
                            </select>
                        </div>
                    </div>

                    <!-- Comentarios -->
                    <div class="mb-3 sm:mb-5">
                        <label for="comentarios" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Comentarios</label>
                        <textarea
                            v-model="oOrden.comentarios"
                            id="comentarios"
                            rows="2"
                            class="form-textarea border-2 resize-none overflow-hidden w-full text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                            required
                        ></textarea>
                    </div>

                    <!-- BOTONES -->
                    <div class="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3 mt-6">
                        <button
                            class="btn border-none shadow-none mb-2 sm:mb-0 bg-white-light text-black hover:bg-gray-400 active:bg-white-dark px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors focus:bg-green_plcco"
                            @click="handleCloseModal('remisiones', 'cerrar')"
                        >
                            <IconX class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                            Cancelar
                        </button>
                        <button
                            class="btn border-none bg-primary shadow-none text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors focus:bg-green_plcco"
                            @click="handleCloseModal('remisiones', 'guardar')"
                        >
                            <IconSave class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                            Guardar
                        </button>
                    </div>
                </div>
            </div>
        </ModalWindow>

        <!-- MODAL COTIZACIONES -->
        <ModalWindow ref="modalCotizaciones">
            <div class="p-4 sm:p-5 rounded-lg w-full text-black dark:text-white-dark">
                <div class="my-3 sm:my-5">
                    <div class="grid gap-2 sm:gap-3">
                        <!-- Header -->
                        <h2
                            class="border border-[#0d0f39] p-2 text-[#0d0f39] dark:text-white-dark dark:border-white-dark text-center rounded-xl uppercase mb-2 sm:mb-4"
                        >
                            Cotizaciones
                        </h2>
                        <!-- Row 1 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label for="empresa" class="block text-sm sm:text-base mb-1">Empresas</label>
                                <select
                                    v-model="oOrden.id_empresa"
                                    id="empresa"
                                    class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                >
                                    <option v-for="empresa in aEmpresas" :key="empresa.id_empresa" :value="empresa.id_empresa">
                                        {{ empresa.nombre }}
                                    </option>
                                </select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="idioma" class="block text-sm sm:text-base mb-1">Idioma</label>
                                <select
                                    v-model="oOrden.id_idioma"
                                    id="idioma"
                                    class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                >
                                    <option v-for="idioma in aIdiomas" :key="idioma.id_idioma" :value="idioma.id_idioma">
                                        {{ idioma.nombre }}
                                    </option>
                                </select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="tipoCambio" class="block text-sm sm:text-base mb-1">Tipo Cambio</label>
                                <input
                                    v-model="oOrden.valor_tipo_cambio"
                                    type="number"
                                    inputmode="decimal"
                                    pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                    id="tipoCambio"
                                    class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <!-- Row 2 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-5">
                                <label for="numGuia">Términos de Pago</label>
                                <input
                                    v-model="oOrden.terminos_pago"
                                    type="text"
                                    id="terminosPago"
                                    class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                />
                            </div>
                            <div class="mb-5">
                                <label for="numGuia">Términos de Entrega</label>
                                <input
                                    v-model="oOrden.terminos_entrega"
                                    type="text"
                                    id="terminosEntrega"
                                    class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <!-- Row 3 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1">Tipo Moneda</label>
                                <div class="grid grid-cols-2 mt-1 sm:mt-2">
                                    <div class="flex items-center">
                                        <input
                                            v-model="oOrden.id_tipo_moneda"
                                            id="USD"
                                            type="radio"
                                            class="form-radio border-2 dark:border-gray-700 focus:bg-primary-light dark:focus:bg-primary"
                                            :value="2"
                                            required
                                        />
                                        <label for="USD" class="mt-1 cursor-pointer text-dark dark:text-white-dark ml-2 text-sm sm:text-base">Dólar</label>
                                    </div>
                                    <div class="flex items-center">
                                        <input
                                            v-model="oOrden.id_tipo_moneda"
                                            id="MXN"
                                            type="radio"
                                            class="form-radio border-2 dark:border-gray-700 focus:bg-primary-light dark:focus:bg-primary"
                                            :value="1"
                                            required
                                        />
                                        <label for="MXN" class="mt-1 cursor-pointer text-dark dark:text-white-dark ml-2 text-sm sm:text-base">Pesos</label>
                                    </div>
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="iva" class="block text-sm sm:text-base mb-1 sm:mb-2 dark:text-white-dark">IVA</label>
                                <input
                                    v-model="bIVA"
                                    type="checkbox"
                                    id="iva"
                                    name="iva"
                                    class="form-checkbox h-4 w-4 sm:h-5 sm:w-5 dark:border-gray-700 dark:bg-gray-700 focus:bg-primary-light dark:focus:bg-primary"
                                />
                            </div>
                        </div>

                        <!-- Row 4 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1 dark:text-white-dark">Envio</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] dark:bg-[#2d2d2d] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:text-white-dark"
                                    >
                                        $
                                    </div>
                                    <input
                                        v-model="oOrden.envio"
                                        type="number"
                                        inputmode="decimal"
                                        pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                        min="0"
                                        class="form-input rounded-l-none flex-1 border-2 text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                                        required
                                    />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1 dark:text-white-dark">Descuento</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] dark:bg-[#2d2d2d] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:text-white-dark"
                                    >
                                        %
                                    </div>
                                    <!-- ESTE PATTERN PERMITE NUMEROS DESDE EL 0 AL 99 CON HASTA 2 DECIMALES
                                     O SOLO 100 EXACTOS. ADEMAS ACTIVA EL TECLADO NUMERICO EN CELULARES-->
                                    <input
                                        v-model="oOrden.descuento"
                                        type="number"
                                        inputmode="decimal"
                                        pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                        min="0"
                                        max="100"
                                        class="form-input rounded-l-none flex-1 border-2 text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                                        required
                                    />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="cuentaBancaria" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Cuenta Bancaria</label>
                                <select
                                    v-model="oOrden.id_cuenta_bancaria"
                                    id="cuentaBancaria"
                                    class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                >
                                    <option v-for="cuenta in aCuentasBancarias" :key="cuenta.id_cuenta_bancaria" :value="cuenta.id_cuenta_bancaria">
                                        {{ cuenta.nombre_cuenta }}
                                    </option>
                                </select>
                            </div>
                        </div>

                        <!-- Comentarios -->
                        <div class="mb-3 sm:mb-5">
                            <label for="comentarios" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Comentarios</label>
                            <textarea
                                v-model="oOrden.comentarios"
                                id="comentarios"
                                rows="2"
                                class="form-textarea border-2 resize-none overflow-hidden w-full text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                                required
                            ></textarea>
                        </div>

                        <!-- BOTONES -->
                        <div class="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3 mt-6">
                            <button
                                class="btn border-none bg-white-light shadow-none mb-2 sm:mb-0 text-black hover:bg-gray-400 active:bg-white-dark px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors focus:bg-green_plcco"
                                @click="handleCloseModal('cotizaciones', 'cerrar')"
                            >
                                <IconX class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Cancelar
                            </button>
                            <button
                                class="btn border-none bg-primary shadow-none text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors focus:bg-green_plcco"
                                @click="handleCloseModal('cotizaciones', 'guardar')"
                            >
                                <IconSave class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Guardar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ModalWindow>

        <!-- MODAL ESPECIALES -->
        <ModalWindow ref="modalEspeciales">
            <div class="p-4 sm:p-5 rounded-lg w-full text-black dark:text-white-dark">
                <div class="my-3 sm:my-5">
                    <div class="grid gap-2 sm:gap-3">
                        <!-- Header -->
                        <h2 class="border border-[#0d0f39] p-2 text-[#0d0f39] dark:text-white dark:border-white text-center rounded-xl uppercase mb-2 sm:mb-4">
                            Órden Especial
                        </h2>
                        <!-- Row 1 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label for="empresa" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Empresas</label>
                                <select
                                    v-model="oOrden.id_empresa"
                                    id="empresa"
                                    class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                >
                                    <option v-for="empresa in aEmpresas" :key="empresa.id_empresa" :value="empresa.id_empresa">
                                        {{ empresa.nombre }}
                                    </option>
                                </select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="idioma" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Idioma</label>
                                <select
                                    v-model="oOrden.id_idioma"
                                    id="idioma"
                                    class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                >
                                    <option v-for="idioma in aIdiomas" :key="idioma.id_idioma" :value="idioma.id_idioma">
                                        {{ idioma.nombre }}
                                    </option>
                                </select>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="tipoCambio" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Tipo Cambio</label>
                                <input
                                    v-model="oOrden.valor_tipo_cambio"
                                    type="number"
                                    inputmode="decimal"
                                    pattern="(^100$)|(^[0-9]{1,2}([\\.][0-9]{1,2})?$)"
                                    id="tipoCambio"
                                    class="form-input text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                />
                            </div>
                        </div>

                        <!-- Row 3 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1 dark:text-white-dark">Tipo Moneda</label>
                                <div class="grid grid-cols-2 mt-1 sm:mt-2">
                                    <div class="flex items-center">
                                        <input
                                            v-model="oOrden.id_tipo_moneda"
                                            id="USD"
                                            type="radio"
                                            class="form-radio border-2 dark:border-gray-700 focus:bg-primary-light dark:focus:bg-primary"
                                            :value="2"
                                            required
                                        />
                                        <label for="USD" class="mt-1 cursor-pointer text-dark dark:text-white-dark ml-2 text-sm sm:text-base">Dólar</label>
                                    </div>
                                    <div class="flex items-center">
                                        <input
                                            v-model="oOrden.id_tipo_moneda"
                                            id="MXN"
                                            type="radio"
                                            class="form-radio border-2 dark:border-gray-700 focus:bg-primary-light dark:focus:bg-primary"
                                            :value="1"
                                            required
                                        />
                                        <label for="MXN" class="mt-1 cursor-pointer text-dark dark:text-white-dark ml-2 text-sm sm:text-base">Pesos</label>
                                    </div>
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="iva" class="block text-sm sm:text-base mb-1 sm:mb-2 dark:text-white-dark">IVA</label>
                                <input
                                    v-model="bIVA"
                                    type="checkbox"
                                    id="iva"
                                    name="iva"
                                    class="form-checkbox h-4 w-4 sm:h-5 sm:w-5 dark:border-gray-700 dark:bg-gray-700 focus:bg-primary-light dark:focus:bg-primary"
                                />
                            </div>
                        </div>

                        <!-- Row 4 -->
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1 dark:text-white-dark">Envio</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] dark:bg-[#2d2d2d] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:text-white-dark"
                                    >
                                        $
                                    </div>
                                    <input
                                        v-model="oOrden.envio"
                                        type="number"
                                        class="form-input rounded-l-none flex-1 border-2 text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                                        inputmode="decimal"
                                        pattern="(^[0-9]{1,2}([\.]?[0-9]{1,2})?$)"
                                        min="0"
                                        required
                                    />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label class="block text-sm sm:text-base mb-1 dark:text-white-dark">Descuento</label>
                                <div class="flex">
                                    <div
                                        class="bg-[#eee] dark:bg-[#2d2d2d] flex justify-center items-center rounded-l-md px-2 sm:px-3 font-semibold border border-r-0 border-[#e0e6ed] dark:border-[#17263c] dark:text-white-dark"
                                    >
                                        %
                                    </div>
                                    <input
                                        v-model="oOrden.descuento"
                                        type="number"
                                        inputmode="decimal"
                                        pattern="(^100$)|(^[0-9]{1,2}(\.[0-9]{1,2})?$)"
                                        min="0"
                                        class="form-input rounded-l-none flex-1 border-2 text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                                    />
                                </div>
                            </div>
                            <div class="mb-3 sm:mb-5">
                                <label for="cuentaBancaria" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Cuenta Bancaria</label>
                                <select
                                    v-model="oOrden.id_cuenta_bancaria"
                                    id="cuentaBancaria"
                                    class="form-select text-black dark:text-white-dark border-2 dark:border-gray-700 dark:bg-[#1e1e1e] w-full text-sm"
                                    required
                                >
                                    <option v-for="cuenta in aCuentasBancarias" :key="cuenta.id_cuenta_bancaria" :value="cuenta.id_cuenta_bancaria">
                                        {{ cuenta.nombre_cuenta }}
                                    </option>
                                </select>
                            </div>
                        </div>

                        <!-- Comentarios -->
                        <div class="mb-3 sm:mb-5">
                            <label for="comentarios" class="block text-sm sm:text-base mb-1 dark:text-white-dark">Comentarios</label>
                            <textarea
                                v-model="oOrden.comentarios"
                                id="comentarios"
                                rows="2"
                                class="form-textarea border-2 resize-none overflow-hidden w-full text-sm text-black dark:text-white-dark dark:border-gray-700 dark:bg-[#1e1e1e]"
                                required
                            ></textarea>
                        </div>

                        <!-- Botones -->
                        <div class="flex flex-col sm:flex-row justify-center gap-2 sm:gap-3 mt-6">
                            <button
                                class="btn border-none bg-white-light shadow-none mb-2 sm:mb-0 text-black hover:bg-gray-400 active:bg-white-dark px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors focus:bg-green_plcco"
                                @click="handleCloseModal('especiales', 'cerrar')"
                            >
                                <IconX class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Cancelar
                            </button>
                            <button
                                class="btn border-none bg-primary shadow-none text-white hover:bg-blues_plcco active:bg-blue_plcco-light px-4 py-2 rounded-md flex items-center justify-center text-sm transition-colors focus:bg-green_plcco"
                                @click="handleCloseModal('especiales', 'guardar')"
                            >
                                <IconSave class="mr-1 sm:mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                                Guardar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ModalWindow>
    </div>
    <!-- INDICADOR DE CARGA -->
    <ModalWindow ref="modalLoading" is-loading-modal="true" />
</template>

<script lang="ts" setup>
    // ICONS
    import IconPlus from '@/components/icon/icon-plus.vue';
    import IconSave from '@/components/icon/icon-save.vue';
    import IconTrash from '@/components/icon/icon-trash.vue';
    import IconSearch from '@/components/icon/icon-search.vue';
    import IconX from '@/components/icon/icon-x.vue';
    import genericProductImg from '@/assets/images/generic-product.svg';

    // OTROS
    import { useMeta } from '@/composables/use-meta';
    import { formatMoney, customSwal, validEmail } from '@/mixins/generalfunctions';
    import { computed, onMounted, reactive, Ref, ref } from 'vue';
    import ModalWindow from '@/components/ModalWindow.vue';
    import { useRoute } from 'vue-router';
    import { useRouter } from 'vue-router';
    import { clientsFilters, clientsData, clients } from '@/types/clients';

    // STORES
    import { useConceptStore } from '@/stores/conceptStore';
    import { useCartStore } from '@/stores/cartStore';
    import { useOrdersStore } from '@/stores/orderStore';
    import { Order } from '@/types/cart';
    import { useClientStore } from '@/stores/clientStore';

    const conceptStore = useConceptStore();
    const cartStore = useCartStore();
    const ordersStore = useOrdersStore();
    const clientsStore = useClientStore();
    const route = useRoute();
    const router = useRouter();

    useMeta({ title: 'Listado de Compras' });

    onMounted(async () => {
        openLoadingModal();
        try {
            const fetch = await conceptStore.readAllConcepts();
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
            // SOLO SE EJECUTA SI SE ENCUENTRA UN ID DE ORDEN
            if (sIdOrden) await handleUpdateOrder(sIdOrden);
            clientsStore.isLoading = false;
            vaciarModalWindow();
        } catch (error: any) {
            customSwal({
                title: error?.error || 'Error inesperado',
                message: 'Intente de nuevo más tarde',
                icon: 'error',
            });
        } finally {
            closeLoadingModal();
        }
    });

    const sIdOrden = route.params.id as string;
    const aCartProducts = ref(JSON.parse(JSON.stringify(cartStore.getCartProducts)));

    // INICIALIZANDO LA PROPIEDAD cantidad PARA QUE EL VALOR POR DEFECTO SEA 1 EN CASO DE QUE NO VALGA NADA
    aCartProducts.value.forEach((product: { cantidad: number }) => {
        if (!product.cantidad) product.cantidad = 1;
    });

    const calcTotalProducts = (precio: number, cantidad: number) => Number(precio) * Number(cantidad);

    const totalCost = computed(() => {
        return (
            aCartProducts.value.reduce((sum: number, product: { cantidad: number; precio: string }) => {
                const cantidad = product.cantidad || 1;
                const price = parseFloat(product.precio);
                return sum + price * cantidad;
            }, 0) || 0
        );
    });

    function eliminarFila(index: number) {
        cartStore.cartProducts.splice(index, 1);
        aCartProducts.value.splice(index, 1);
    }

    // AGREGAR NUEVO PRODUCTO AL CARRITO
    function addCartProduct() {
        const bValidation = aCartProducts.value.some(
            (oProduct: { cantidad: number; precio: string; nombre: string }) => !oProduct.precio || !oProduct.nombre || !oProduct.cantidad,
        );
        if (bValidation)
            return customSwal({
                title: 'Llena todos los campos antes de intentar agregar un nuevo producto',
                icon: 'warning',
            });

        aCartProducts.value.push({
            id_producto: 1,
            imagen_url: genericProductImg,
            precio: 0,
            nombre: '',
            seriales: '',
            cantidad: 1,
        });
    }

    // ----> MANEJANDO MODAL WINDOWS <----
    const modalRemisiones = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModalRemisiones = () => modalRemisiones.value?.open();
    const closeModalRemisiones = () => modalRemisiones.value?.close();

    const modalCotizaciones = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModalCotizaciones = () => modalCotizaciones.value?.open();
    const closeModalCotizaciones = () => modalCotizaciones.value?.close();

    const modalEspeciales = ref<InstanceType<typeof ModalWindow> | null>(null);
    const openModalEspeciales = () => modalEspeciales.value?.open();
    const closeModalEspeciales = () => modalEspeciales.value?.close();

    // INDICADOR DE CARGA
    const modalLoading = ref<InstanceType<typeof ModalWindow> | null>(null);

    const openLoadingModal = () => modalLoading.value?.open();

    const closeLoadingModal = () => modalLoading.value?.close();

    function handleOpenModal(modal: string) {
        const esValido = validarFormularioYCarrito();

        if (esValido) {
            switch (modal) {
                case 'remisiones':
                    openModalRemisiones();
                    break;
                case 'cotizaciones':
                    openModalCotizaciones();
                    break;
                case 'especiales':
                    openModalEspeciales();
                    break;
                default:
                    console.error('Ocurrio un error al intentar abrir la modal');
                    break;
            }
        }
    }

    async function handleCloseModal(modal: string, accion: string) {
        switch (modal) {
            case 'remisiones':
                closeModalRemisiones();
                break;
            case 'cotizaciones':
                closeModalCotizaciones();
                break;
            case 'especiales':
                closeModalEspeciales();
                break;
            default:
                console.error(`Ocurrio un error al intentar ${accion === 'cerrar' ? 'cerrar' : 'abrir'} la modal`);
                break;
        }
        if (accion === 'cerrar') vaciarModalWindow();

        if (accion === 'guardar') {
            actualizarOrden(modal);
            await handleSubmit(modal, sIdOrden);
        }
    }

    // ----> MANEJANDO DATOS <----

    // VARIABLES PARA MANEJAR IVA Y TIPO DE MONEDA
    const bIVA = ref(false);

    const oOrden = reactive({
        fecha: new Date().toISOString().split('.')[0],
        fecha_entrega: new Date().toISOString().split('.')[0],
        enviar_correo: false,
    }) as Order;

    // USANDO DATOS DE LA API
    const aEmpresas = computed(() => conceptStore.getCompanies);
    const aCuentasBancarias = computed(() => conceptStore.getBankAccounts);
    const aIdiomas = computed(() => conceptStore.getLanguages);
    const aPaqueterias = computed(() => conceptStore.getCouriers);

    // VALIDANDO DATOS
    const formErrors = ref({
        nombre: false,
        apellido_paterno: false,
        apellido_materno: false,
        productos: [],
        correo_electronico: false,
        // OTROS CAMPOS...
    });

    //BUSQUEDA CLIENTES
    const handleClientSearch = async (data: { current_page: number }): Promise<void> => {
        try {
            clientsStore.filters.page = data.current_page;
            const oRespuesta = await clientsStore.read();
            if (oRespuesta.ok) {
                const oCliente = oRespuesta?.data as clientsData;
                const aCliente = oCliente.data[0] as clients;
                if (!aCliente) {
                    customSwal({
                        title: 'No se encontró el cliente',
                        icon: 'warning',
                    });
                    return;
                }

                (clientsStore.getFilters as clientsFilters).nombre_completo = ''; // LIMPIANDO CAMPO DE BUSQUEDA
                // ASIGNANDO VALORES A LA ORDEN
                oOrden.id_cliente = aCliente.id_cliente;
                oOrden.nombre = aCliente.nombre;
                oOrden.apellido_paterno = aCliente.apellido_paterno || '';
                oOrden.apellido_materno = aCliente.apellido_materno || '';
                oOrden.correo_electronico = aCliente.correo_electronico;
                oOrden.direccion1 = aCliente.direccion1 || '';
                oOrden.direccion2 = aCliente.direccion2 || '';
                oOrden.telefono = aCliente.telefono || '';
                oOrden.codigo_postal = aCliente.codigo_postal || '';
                oOrden.referencia = aCliente.referencia || '';
                oOrden.entre_calles = aCliente.entre_calles || '';
                oOrden.ciudad = aCliente.ciudad || '';
                oOrden.estado = aCliente.estado || '';
            }
        } catch (error) {
            console.error(`Un error ha ocurrido al cambiar de página: ${error}`);
        }
    };

    const validarProductosCarrito = (productos: Ref) => {
        for (const producto of productos.value) {
            // VALIDANDO VALORES DE LOS PRODUCTOS DEL CARRITO
            if (!producto || !producto.nombre || !producto.precio || !producto.cantidad) return false;

            // VALIDANDO QUE PRECIO Y CANTIDAD SEAN VALORES POSITIVOS
            if (parseFloat(producto.precio) <= 0 || parseInt(producto.cantidad) <= 0) return false;
        }
        return true;
    };

    // GUARDANDO LOS DATOS DE LOS PRODUCTOS EN EL CARRITO DE LA ORDEN
    const actualizarOrden = (modal: string) => {
        // DEJAR LIMPIO EL ARRAY ANTES DE INTENTAR ACTUALIZARLO
        oOrden.detalles = [];

        oOrden.orden_especial = modal === 'especiales' ? 1 : 0;

        switch (modal) {
            case 'remisiones':
                oOrden.id_tipo_orden = 2;
                break;
            case 'cotizaciones':
                oOrden.id_tipo_orden = 1;
                break;
            case 'especiales':
                oOrden.id_tipo_orden = 2;
                break;
            default:
                console.error('Ocurrio un error al intentar abrir la modal');
                break;
        }

        aCartProducts.value.forEach(
            (producto: {
                id_orden_detalle: number;
                id_producto: number;
                seriales: string;
                nombre: string;
                cantidad: number;
                precio: number;
                numero_parte: string;
                serialSeleccionado: string;
            }) => {
                oOrden.detalles.push({
                    id_orden_detalle: producto.id_orden_detalle,
                    id_producto: producto.id_producto || 1,
                    seriales: producto.serialSeleccionado || producto.seriales,
                    nombre: producto.nombre || '',
                    cantidad: producto.cantidad,
                    precio: producto.precio,
                });
            },
        );

        // SUMANDO LA CANTIDAD TOTAL DE CADA PRODUCTO
        oOrden.cantidad = aCartProducts.value.reduce((acc: number, product: { cantidad: number }) => acc + Number(product.cantidad), 0);
        // CAMBIANDO VALOR DEL IVA
        bIVA.value === true ? (oOrden.iva = 16) : (oOrden.iva = 0);
    };

    const validarModal = (modal: string) => {
        // VACIAR LOS ERRORES CADA VEZ QUE SE EJECUTE LA FUNCION PARA AGREGAR NUEVOS SI SE NECESITA
        Object.keys(formErrors.value).forEach((key) => {
            if (key !== 'productos') {
                formErrors.value[key] = false;
            }
        });
        formErrors.value.productos = [];

        let sValidationErrorMsg = '';
        let bIsModalError = false;

        // VALIDACION DE LAS MODALES
        switch (true) {
            case oOrden.id_empresa <= 0 || !oOrden.id_empresa:
                sValidationErrorMsg = 'Asegurate de escoger una empresa valida';
                bIsModalError = true;
                break;
            case oOrden.id_idioma <= 0 || !oOrden.id_idioma:
                sValidationErrorMsg = 'Asegurate de escoger un idioma valido';
                bIsModalError = true;
                break;
            case oOrden.id_tipo_moneda <= 0 || !oOrden.id_tipo_moneda:
                sValidationErrorMsg = 'Asegurate de escoger un tipo de moneda';
                bIsModalError = true;
                break;
            case oOrden.envio < 0:
                sValidationErrorMsg = 'El costo de envío no puede ser negativo';
                bIsModalError = true;
                break;
            case oOrden.descuento < 0:
                sValidationErrorMsg = 'El descuento tiene que ser positivo';
                bIsModalError = true;
                break;
            case oOrden.descuento > 100:
                sValidationErrorMsg = 'El descuento no puede ser mayor a 100';
                bIsModalError = true;
                break;

            case oOrden.id_cuenta_bancaria <= 0 || !oOrden.id_cuenta_bancaria:
                sValidationErrorMsg = 'Asegurate de escoger una cuenta bancaria';
                bIsModalError = true;
                break;
        }

        // VALIDACIONES ESPECIFICAS DE MODALES
        switch (modal) {
            // VALIDACIONES ESPECIFICAS EN REMISIONES
            case 'remisiones':
                if (!oOrden.id_paqueteria) {
                    sValidationErrorMsg = 'Asegurate de escoger una paquetería valida';
                    bIsModalError = true;
                }
                break;

            // VALIDACIONES ESPECIFICAS EN COTIZACIONES
            case 'cotizaciones':
                if (!oOrden.terminos_pago) {
                    sValidationErrorMsg = 'Los términos de pago son requeridos';
                    bIsModalError = true;
                }
                if (!oOrden.terminos_entrega) {
                    sValidationErrorMsg = 'Los términos de entrega son requeridos';
                    bIsModalError = true;
                }
                break;
        }

        // SI HAY UN INPUT INVALIDO EN LA MODAL, MOSTRAR EL ERROR Y LUEGO ABRIR DE NUEVO LA MODAL
        // PARA MEJOR UX
        if (sValidationErrorMsg && bIsModalError) {
            customSwal({
                title: sValidationErrorMsg,
                icon: 'warning',
                thenFunction: async (result) => {
                    if (result.isConfirmed) {
                        switch (modal) {
                            case 'remisiones':
                                openModalRemisiones();
                                break;
                            case 'cotizaciones':
                                openModalCotizaciones();
                                break;
                            case 'especiales':
                                openModalEspeciales();
                                break;
                        }
                    }
                },
            });

            return false;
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

    // VALIDANDO FORMULARIO Y CARRITO ANTES DE ABRIR MODAL
    const validarFormularioYCarrito = () => {
        // VACIAR LOS ERRORES CADA VEZ QUE SE EJECUTE LA FUNCION PARA AGREGAR NUEVOS SI SE NECESITA
        Object.keys(formErrors.value).forEach((key) => {
            if (key !== 'productos') {
                formErrors.value[key] = false;
            }
        });
        formErrors.value.productos = [];

        let sValidationErrorMsg = '';

        switch (true) {
            // VALIDANDO CARRITO
            case !aCartProducts.value || aCartProducts.value.length === 0:
                sValidationErrorMsg = 'Debe agregar al menos un producto al carrito';
                break;
            case !validarProductosCarrito(aCartProducts):
                sValidationErrorMsg = 'Todos los productos deben tener descripción, precio y cantidad válidos';
                break;
            case !oOrden.nombre:
                sValidationErrorMsg = 'Ingresa el nombre del cliente';
                formErrors.value.nombre = true;
                break;
            case !validEmail(oOrden.correo_electronico):
                sValidationErrorMsg = 'El correo electrónico ingresado no es válido';
                formErrors.value.correo_electronico = true;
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

    // FUNCION PRINCIPAL PARA MANEJAR EL ENVIO DEL FORMULARIO
    const handleSubmit = async (modal: string, editarOrden?: string) => {
        // VALIDANDO FORMULARIO Y CARRITO
        const esValido = validarModal(modal);
        let result = { message: '', status: undefined, id_orden: editarOrden || '', id_orden_encabezado: '' };
        if (!esValido) return;

        openLoadingModal();
        try {
            const response = editarOrden ? await cartStore.createOrEditOrder(oOrden, editarOrden) : await cartStore.createOrEditOrder(oOrden);
            result.message = response?.data?.message || `Orden ${editarOrden ? 'editada' : 'creada'} con éxito!`;
            result.status = response?.status || 200;
            result.id_orden = response?.data?.id || editarOrden;
            result.id_orden_encabezado = (response?.data?.orden?.id_orden_encabezado as string) || 'id_orden_encabezado no encontrada';
        } catch (error: any) {
            result.message = error?.message || 'Error al guardar la orden';
            result.status = error?.response?.status;
        } finally {
            closeLoadingModal();
        }
        // MOSTRANDO RESULTADO
        customSwal({
            title: result?.message,
            icon: result?.status === 200 ? 'success' : 'error',
            confirmButtonText: result?.status === 200 ? 'Ver Orden en PDF' : 'Aceptar',
            showDenyButton: result?.status === 200 ? true : false,
            denyButtonText: `Regresar`,
            thenFunction: async (action) => {
                // SOLO VACIA EL DOM EN CASO DE QUE LA RESPUESTA HAYA SIDO EXITOSA
                if (result?.status !== 200) return;
                if (action.isDismissed || action.isConfirmed || action.isDenied) {
                    // REINICIANDO DATOS
                    vaciarModalWindow();
                    vaciarOrden();
                }

                // OPCION PARA VER LA ORDEN EN PDF
                if (action.isConfirmed) {
                    if (result?.id_orden || result?.id_orden_encabezado) {
                        openLoadingModal();
                        try {
                            await ordersStore.view(result.id_orden ? result.id_orden : result.id_orden_encabezado);
                            router.push({ name: 'ListadoCompras' });
                        } catch (error: any) {
                            console.error(`Un error ha ocurrido: ${error}`);
                            customSwal({
                                title: error.message || 'Error al abrir el PDF',
                                message: 'Intentalo de nuevo más tarde',
                                icon: 'error',
                            });
                            throw { message: 'Error al abrir el PDF' };
                        } finally {
                            closeLoadingModal();
                        }
                    }
                }
            },
        });
    };

    // ----> BORRANDO DATOS <----
    // VACIANDO MODAL PARA VOLVER A USAR TODOS LOS INPUTS
    function vaciarModalWindow() {
        // DATOS DE LA MODAL WINDOW
        oOrden.valor_tipo_cambio = 0;
        oOrden.numero_guia = '';
        oOrden.id_tipo_moneda = 0;
        // sTipoMoneda.value = '';
        // REINICIANDO IVA
        bIVA.value = false;
        oOrden.envio = 0;
        oOrden.descuento = 0;
        oOrden.terminos_pago = '';
        oOrden.terminos_entrega = '';
        oOrden.comentarios = '';
        oOrden.orden_especial = 0;

        // asignar valores por defecto si aún no tienen valor
        switch (true) {
            case aEmpresas.value.length > 0 && !oOrden.id_empresa:
                oOrden.id_empresa = aEmpresas.value[0].id_empresa;
                break;
            case aIdiomas.value.length > 0 && !oOrden.id_idioma:
                oOrden.id_idioma = aIdiomas.value[0].id_idioma;
                break;
            case aPaqueterias.value.length > 0 && !oOrden.id_paqueteria:
                oOrden.id_paqueteria = aPaqueterias.value[0].id_paqueteria;
                break;
            case aCuentasBancarias.value.length > 0 && !oOrden.id_cuenta_bancaria:
                oOrden.id_cuenta_bancaria = aCuentasBancarias.value[0].id_cuenta_bancaria;
                break;
        }
    }

    function vaciarOrden() {
        // DATOS DEL RESTO DE LA PAGINA
        oOrden.id_cliente = 1;
        oOrden.id_tipo_orden = 0;
        // oOrden.fecha = '';
        oOrden.cantidad = 0;
        // VACIANDO CARRITO
        oOrden.detalles = [];
        aCartProducts.value = [];
        cartStore.cartProducts = [];
        // DATOS ADICIONALES DEL CLIENTE (DATOS DE LA FORM)
        oOrden.enviar_correo = false;
        oOrden.nombre = '';
        oOrden.apellido_paterno = '';
        oOrden.apellido_materno = '';
        oOrden.correo_electronico = '';
        oOrden.direccion1 = '';
        oOrden.direccion2 = '';
        oOrden.telefono = '';
        oOrden.codigo_postal = '';
        oOrden.referencia = '';
        oOrden.entre_calles = '';
        oOrden.ciudad = '';
        oOrden.estado = '';
        // oOrden.fecha_entrega = '';
        oOrden.id_estado_orden = 1;
    }

    // ----> EDITANDO ORDENES <----

    const handleUpdateOrder = async (id: string) => {
        const response = await ordersStore.read(id);

        if (!response.data) {
            customSwal({
                title: response.message || 'Error al actualizar la orden',
                message: 'Intenta de nuevo más tarde',
                icon: 'error',
            });
            return;
        }
        // DATOS DEL CARRITO
        aCartProducts.value = response.data?.detalles || [];
        oOrden.cantidad = response.data?.cantidad || 0;
        oOrden.detalles = response.data?.detalles || [];

        // DATOS DEL CLIENTE
        oOrden.enviar_correo = response.data?.cliente.enviar_correo ? true : false;
        oOrden.nombre = response.data?.cliente.nombre || '';
        oOrden.apellido_paterno = response.data?.cliente.apellido_paterno || '';
        oOrden.apellido_materno = response.data?.cliente.apellido_materno || '';
        oOrden.correo_electronico = response.data?.cliente.correo_electronico || '';
        oOrden.direccion1 = response.data?.cliente.direccion1 || '';
        oOrden.direccion2 = response.data?.cliente.direccion2 || '';
        oOrden.telefono = response.data?.cliente.telefono || '';
        oOrden.codigo_postal = response.data?.cliente.codigo_postal || '';
        oOrden.referencia = response.data?.cliente.referencia || '';
        oOrden.entre_calles = response.data?.cliente.entre_calles || '';
        oOrden.ciudad = response.data?.cliente.ciudad || '';
        oOrden.estado = response.data?.cliente.estado || '';

        // DATOS GENERALES DE LAS MODALES
        oOrden.id_empresa = response.data?.id_empresa || 0;
        oOrden.id_idioma = response.data?.id_idioma || 0;
        oOrden.valor_tipo_cambio = response.data?.valor_tipo_cambio || 0;
        oOrden.id_tipo_moneda = response.data?.id_tipo_moneda || 0;
        if (response.data?.iva) {
            bIVA.value = true;
            oOrden.iva = response.data?.iva;
        } else {
            bIVA.value = false;
            oOrden.iva = 0;
        }
        oOrden.envio = response.data?.envio || 0;
        oOrden.descuento = response.data?.descuento || 0;
        oOrden.id_cuenta_bancaria = response.data?.id_cuenta_bancaria || 0;
        oOrden.comentarios = response.data?.comentarios || '';

        // DATOS ESPECIFICOS DE LA MODAL REMISIONES
        oOrden.id_paqueteria = response.data?.id_paqueteria || null;
        oOrden.numero_guia = response.data?.numero_guia || '';

        // DATOS ESPECIFICOS DE LA MODAL COTIZACIONES
        oOrden.terminos_pago = response.data?.terminos_pago || '';
        oOrden.terminos_entrega = response.data?.terminos_entrega || '';

        // OTROS DATOS
        oOrden.id_cliente = response.data?.id_cliente || 1;
        oOrden.id_tipo_orden = response.data?.id_tipo_orden || 0;
        oOrden.fecha = response.data?.fecha || '';
        oOrden.fecha_entrega = response.data?.fecha_entrega || '';
        oOrden.id_estado_orden = response.data?.id_estado_orden || 1;
        oOrden.id_tipo_orden = response.data?.id_tipo_orden || 0;
        oOrden.orden_especial = response.data?.orden_especial || 0;
    };
</script>
