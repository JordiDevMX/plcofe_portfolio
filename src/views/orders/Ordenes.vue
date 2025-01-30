<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
      <li>
        <a href="javascript:;" class="text-blue_plcco hover:underline">Ordenes / Cotizaciones</a>
      </li>
    </ul>
  
    <div class="bg-white p-4 my-5 rounded-md shadow-md">
      <!-- Primera línea: botones y título -->
      <div class="grid grid-cols-1 sm:grid-cols-4 gap-1 mb-6 text-white">
        <!-- Búsqueda -->
        <form class="flex items-end justify-end xl:col-span-1 mt-2 w-full max-w-md">
          <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
            <input
              type="text"
              placeholder="Buscar Orden"
              class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-[#1b2e4b] placeholder:tracking-wider focus:outline-none py-2 px-2 w-full"
            />
            <button type="submit" class="text-[#9dbabc] bg-white p-2 flex items-center justify-center">
              <IconSearch />
            </button>
          </div>
        </form>
         <!-- Búsqueda -->
         <form class="flex items-end justify-end xl:col-span-1 mt-2 w-full max-w-md">
          <div class="relative border border-white-dark/20 rounded-md flex items-center w-full">
            <input
              type="text"
              placeholder="Buscar Cliente"
              class="form-input border-0 border-l rounded-none bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-[#1b2e4b] placeholder:tracking-wider focus:outline-none py-2 px-2 w-full"
            />
            <button type="submit" class="text-[#9dbabc] bg-white p-2 flex items-center justify-center">
              <IconSearch />
            </button>
          </div>
        </form>
  
        <!-- Select Fabricante -->
        <div class="relative">
          <select
            placeholder="Fabricante"
            class="appearance-none form-select mt-2 text-white-dark border border-white-dark/20 rounded-md bg-white focus:shadow-[0_0_5px_2px_rgb(194_213_255_/_62%)] dark:shadow-[#1b2e4b] focus:outline-none py-2 px-2 w-full"
          >
            <option disabled selected>Tipo Orden</option>
            <option>Helken</option>
            <option>Otro</option>
          </select>
        </div>

        
      </div>
  
      <!-- Tabla -->
      <div class="pb-0 mt-8 overflow-x-auto">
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
                  @click="modal1 = true"
                  class="w-fit p-2 rounded-full border-amarillo text-yellow_plcco hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-dark/60"
                >
                  <IconEye />
                </button>
                <button
                  type="button"
                  @click="modalImpresion = true"
                  class="w-fit p-2 rounded-full border-verde text-green_plcco hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-dark/60"
                >
                  <IconPrinter />
                </button>
                  <button
                    type="button"
                    @click="modalEditar = true"
                    class="w-fit p-2 rounded-full border-skyblue_plcco text-[#61A3BA] hover:text-hdisable hover:bg-white-light/50 dark:hover:bg-dark/60"
                  >
                    <IconEdit />
                  </button>
              </div>
            </template>
          </vue3-datatable>
        </div>
      </div>
  
      <!-- Modal -->
      <TransitionRoot appear :show="modal1" as="template">
        <Dialog as="div" @close="modal1 = false" class="relative z-50">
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
                    @click="modal1 = false"
                  >
                    <svg>...</svg>
                  </button>
                  <div class="p-5 text-center">
                    <p>¿Desea ver la orden?</p>
                    <div class="flex justify-center items-center mt-8">
                      <button type="button" @click="modal1 = false" class="btn bg-[#46ac63] text-white">
                        Aceptar
                      </button>
                      <button type="button" @click="modal1 = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">
                        Cancelar
                      </button>
                    </div>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </TransitionRoot>
       <!-- Modal Impresión -->
      <TransitionRoot appear :show="modalImpresion" as="template">
        <Dialog as="div" @close="modal1 = false" class="relative z-50">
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
                    @click="modalImpresion = false"
                  >
                    <svg>...</svg>
                  </button>
                  <div class="p-5 text-center">
                    <p>¿Desea imprimir la orden?</p>
                    <div class="flex justify-center items-center mt-8">
                      <button type="button" @click="modalImpresion = false" class="btn bg-[#46ac63] text-white">
                        Aceptar
                      </button>
                      <button type="button" @click="modalImpresion = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">
                        Cancelar
                      </button>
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
        <Dialog as="div" @close="modal1 = false" class="relative z-50">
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
                    <div class="flex justify-center items-center mt-8">
                      <button type="button" @click="modalImpresion = false" class="btn bg-[#46ac63] text-white">
                        Aceptar
                      </button>
                      <button type="button" @click="modalEditar = false" class="btn btn-outline-danger ltr:ml-4 rtl:mr-4">
                        Cancelar
                      </button>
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
  import { ref } from 'vue';
  import { useMeta } from '@/composables/use-meta';
  import { useAppStore } from '@/stores/index';
  import Vue3Datatable from '@bhplugin/vue3-datatable';
  import IconShoppingCart from '@/components/icon/icon-shopping-cart.vue';
  import IconPlus from '@/components/icon/icon-plus.vue';
  import IconEdit from '@/components/icon/icon-edit.vue';
  import IconSearch from '@/components/icon/icon-search.vue';
  import IconBookmark from '@/components/icon/icon-bookmark.vue';
  import {
    TransitionRoot,
    TransitionChild,
    Dialog,
    DialogPanel,
    DialogOverlay,
  } from '@headlessui/vue';
  
  import '@bhplugin/vue3-datatable/dist/style.css';
  import '@suadelabs/vue3-multiselect/dist/vue3-multiselect.css';
import IconEye from '@/components/icon/icon-eye.vue';
import IconPrinter from '@/components/icon/icon-printer.vue';
  
  // Variables
  const store = useAppStore();
  const modal1 = ref(false);
  const modalImpresion = ref(false);
  const modalEditar = ref(false);
  
  // Meta
  useMeta({ title: 'Dropdown' });
  useMeta({ title: 'Basic Table' });
  
  // Columnas y filas de la tabla
  const cols = ref([
    { field: 'fecha', title: 'Fecha' },
    { field: 'numOrden', title: 'N° Orden' },
    { field: 'tipo', title: 'Tipo' },
    { field: 'productos', title: 'Productos Cliente' },
    { field: 'moneda', title: 'Moneda' },
    { field: 'total', title: 'Total' },
    { field: 'acciones', title: 'Acciones' },
  ]);
  
  const rows = ref([
    {
      fecha: '17 Ene 2025',
      numOrden: '002574',
      tipo: 'Cotizacion',
      productos: 'Abisai',
      moneda: 'Pesos',
      total: '$ 19,000.80'
    },
    {
      fecha: '17 Ene 2025',
      numOrden: '002574',
      tipo: 'Cotizacion',
      productos: 'Abisai',
      moneda: 'Pesos',
      total: '$ 19,000.80'
    },
  ]);
  </script>
  
  <style lang="scss" scoped>
  .card-body {
    color: inherit;
  }
  </style>
  