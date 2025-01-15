<template>
  <ul class="flex space-x-2 rtl:space-x-reverse">
    <li>
      <a href="javascript:;" class="text-primary hover:underline">Producto</a>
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
            <div class="datatable">
              <div class="overflow-x-auto">
                <table class="table-auto w-full text-left bg-white shadow-md rounded-md">
                  <!-- Encabezado de la tabla -->
                  <thead class="bg-gray-100 text-gray-700 text-sm font-semibold rounded-t-lg">
                    <tr>
                      <th class="p-2">Imagen</th>
                      <th class="p-2">N° Parte</th>
                      <th class="p-2">Seriales</th>
                      <th class="p-2">Precio</th>
                      <th class="p-2">Cantidad</th>
                      <th class="p-2">Total</th>
                      <th class="p-2 text-center">
                        <button
                          type="button"
                          class="bg-botonNegro text-white rounded-full px-2 py-2 hover:bg-blue-600 transition"
                          @click="realizarAccion"
                        >
                          <IconPlus />
                        </button>
                      </th>
                    </tr>
                  </thead>

                  <!-- Cuerpo de la tabla -->
                  <tbody class="text-sm text-gray-600">
                    <tr
                      v-for="(row, index) in rows"
                      :key="index"
                      class="hover:bg-gray-50 transition"
                    >
                      <td class="p-3">
                        <img
                          :src="row.image"
                          alt="Imagen del Producto"
                          class="w-16 h-16 object-cover rounded-md shadow-sm"
                        />
                      </td>
                      <td class="p-3">{{ row.numparte }}</td>
                      <td class="p-3">
                        <select
                          class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                          v-model="row.serialSeleccionado"
                        >
                          <option
                            v-for="serial in JSON.parse(row.seriales)"
                            :key="serial"
                            :value="serial"
                          >
                            {{ serial }}
                          </option>
                        </select>
                      </td>
                      <td class="p-3">
                        <input
                          type="number"
                          class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                          v-model="row.precio"
                        />
                      </td>
                      <td class="p-3">
                        <input
                          type="number"
                          class="w-full border border-gray-300 rounded-md p-2 focus:ring focus:ring-blue-200"
                          v-model="row.cantidad"
                        />
                      </td>
                      <td class="p-3">
                        {{ (row.precio * row.cantidad).toFixed(2) }}
                      </td>
                      <td class="p-3 text-center">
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
          <div class="text-2xl m-5 text-center justify-center font-semibold ltr:mr-3 rtl:ml-3">
            ${{ calcularTotalOrden() }}
          </div>
        </div>

        <div class="panel h-full">
          <!-- Contenedor de botones agrupados -->
          <div class="flex flex-col xl:grid xl:grid-cols-3 gap-2 col-span-2 xl:col-span- items-end">
            <div class="flex flex-wrap gap-1 items-end justify-end xl:col-span-4">
              <router-link to="/ListadoCompras" class="flex items-center">
                <button type="button" class="btn flex items-center text-white bg-botonNegro rounded-md cursor-pointer p-2 h-10">
                  Remisión
                </button>
              </router-link>
              <router-link to="/NuevoProducto" class="flex items-center">
                <button type="button" class="btn flex items-center text-white bg-botonAzul border-none rounded-md cursor-pointer p-2 h-10">
                  Cotización
                </button>
              </router-link>
              <router-link to="/NuevoProducto" class="flex items-center">
                <button type="button" class="btn flex items-center text-white bg-[#9bb9bb] border-none rounded-md cursor-pointer p-2 h-10">
                  Especial
                </button>
              </router-link>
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
  </div>
</template>

<script lang="ts" setup>
import '@bhplugin/vue3-datatable/dist/style.css';
import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
import { ref } from 'vue';
import { useMeta } from '@/composables/use-meta';
import { TransitionRoot, TransitionChild, Dialog, DialogPanel, DialogOverlay } from '@headlessui/vue';
import IconTrash from '@/components/icon/icon-trash.vue';
import IconPlus from '@/components/icon/icon-plus.vue';

useMeta({ title: 'Dropdown' });
useMeta({ title: 'Basic Table' });

const cols = ref([
  { field: 'imagen', title: 'Imagen' },
  { field: 'numparte', title: 'N° Parte' },
  { field: 'seriales', title: 'Seriales' },
  { field: 'precio', title: 'Precio' },
  { field: 'cantidad', title: 'Cantidad' },
  { field: 'total', title: 'Total' },
]);

const rows = ref([
{
    image: 'https://plccompany.com.mx/wp-content/uploads/2025/01/27498_183404.jpg',
    numparte: 'IV4-500CA',
    seriales: '["#630Q000944", "#630Q000955"]',
    serialSeleccionado: '',
    precio: 3569.0,
    cantidad: 1,
  },
  {
    image: 'https://plccompany.com.mx/wp-content/uploads/2020/06/e4d7c17f-eb95-4ccf-adb2-c5e4675a7c40-scaled.jpg',
    numparte: 'IV3-600CA',
    seriales: '["#630Q000912", "#630Q000948"]',
    serialSeleccionado: '',
    precio: 3569.0,
    cantidad: 1,
  },
]);

function realizarAccion() {
  rows.value.push({
    image: '',
    numparte: '',
    seriales: '[]',
    serialSeleccionado: '',
    precio: 0,
    cantidad: 0,
  });
}

function eliminarFila(index) {
  rows.value.splice(index, 1);
}

function calcularTotalOrden() {
  return rows.value.reduce((total, row) => total + row.precio * row.cantidad, 0).toFixed(2);
}
</script>
