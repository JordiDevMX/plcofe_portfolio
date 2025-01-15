<template>
    <ul class="flex space-x-2 rtl:space-x-reverse">
      <li>
        <a href="javascript:;" class="text-primary hover:underline">Producto</a>
      </li>
      <li class="before:content-['/'] ltr:before:mr-2 rtl:before:ml-2">
        <span>Nuevo Producto</span>
      </li>
    </ul>
  
    <section class="panel my-5 p-5 border-2">
      <div class="grid gap-3">
        <div class="row-span-1">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="mb-5 md:col-span-1">
              <h1 class="font-semibold text-lg dark:text-white-light uppercase">Nombre Producto</h1>
            </div>
            <div class="mb-5 flex md:justify-end md:col-span-2">
              <div class="flex justify-end items-center w-full">
                <router-link to="/productos" class="flex items-center">
                  <button type="button" class="btn bg-botonNegro shadow-inherit mr-2 text-white border-principalflex items-center">
                    <IconX class="mr-2"/> Cancelar
                  </button>
                </router-link>
                <button type="button" class="btn bg-botonAzul shadow-inherit mr-2 text-white border-principal flex items-center">
                  <IconSave class="mr-2"/> Guardar 
                </button>
              </div>
            </div>
          </div>
        </div>
  
        <!-- Datos Generales -->
        <div class="row-span-1">
          <div class="border border-[#0d0f39] p-2 text-[#0d0f39] text-center rounded-xl uppercase mb-4">Datos Generales</div>
          <div class="grid grid-cols-4 gap-3">
            <div class="mb-5">
              <label for="">N° Parte</label>
              <input type="text" class="form-input border-2" required />
            </div>
            <div class="mb-5">
              <label for="url">Nombre</label>
              <input type="text" class="form-input border-2" required />
            </div>
            <div class="mb-5">
              <label for="url">Serie</label>
              <select class="form-select text-white-dark border-2"></select>
            </div>
            <div class="mb-5">
              <label for="url">Fabricante</label>
              <select class="form-select text-white-dark border-2"></select>
            </div>
          </div>
        </div>
  
        <!-- Categoría, Subcategoría, Revisión, Condición -->
        <div class="row-span-1">
          <div class="grid grid-cols-4 gap-3">
            <div class="mb-5">
              <label for="url">Categoría</label>
              <select class="form-select text-white-dark border-2">
                <option></option>
                <option>Informes y solicitando documentos</option>
              </select>
            </div>
            <div class="mb-5">
              <label for="url">Subcategoría</label>
              <select class="form-select text-white-dark border-2">
                <option></option>
                <option>Informes y solicitando documentos</option>
              </select>
            </div>
            <div class="mb-5">
              <label for="">Revisión</label>
              <input type="text" class="form-input border-2" required />
            </div>
            <div class="mb-5">
              <label for="url">Condición</label>
              <select class="form-select text-white-dark border-2">
                <option></option>
                <option>Informes y solicitando documentos</option>
              </select>
            </div>
          </div>
        </div>
  
        <!-- Descripción -->
        <div class="row-span-1">
          <div class="mb-5">
            <label>Descripción</label>
            <textarea id="ctnTextarea" rows="2" class="form-textarea border-2 resize-none overflow-hidden" placeholder="Descripción..." required></textarea>
          </div>
        </div>
  
        <!-- Cantidades y Seriales -->
        <div class="row-span-1">
          <div class="border border-[#0d0f39] p-2 text-[#0d0f39] p-2 text-white text-center rounded-xl uppercase mb-4">Cantitades y Seriales</div>
          <div class="grid grid-cols-4 gap-3">
            <div class="mb-5">
              <label>Cantidad</label>
              <input type="tel" class="form-input border-2" required inputmode="numeric" pattern="[0-9]*" />
            </div>
            <div class="mb-5">
              <label>Costo</label>
              <input type="text" class="form-input border-2" required />
            </div>
            <div class="mb-5">
              <label>Precio</label>
              <div class="flex">
                <div class="bg-[#eee] flex justify-center items-center ltr:rounded-l-md rtl:rounded-r-md px-3 font-semibold border ltr:border-r-0 rtl:border-l-0 border-[#e0e6ed] dark:border-[#17263c] dark:bg-[#1b2e4b]">
                  $
                </div>
                <input type="text" class="form-input ltr:rounded-l-none rtl:rounded-r-none flex-1 border-2" inputmode="numeric" pattern="[0-9]*" />
              </div>
            </div>
            <div class="mb-5">
              <label>Ubicación</label>
              <input type="text" class="form-input border-2" required />
            </div>
          </div>
        </div>
  
        <!-- Seriales -->
        <div class="row-span-1">
          <div class="mb-5">
            <label>Seriales</label>
            <textarea id="ctnTextarea" rows="2" class="form-textarea border-2 resize-none overflow-hidden" required></textarea>
          </div>
        </div>
  
        <!-- Comentarios -->
        <div class="row-span-1">
          <div class="mb-5">
            <label>Comentarios</label>
            <textarea id="ctnTextarea" rows="2" class="form-textarea border-2 resize-none overflow-hidden" required></textarea>
          </div>
        </div>
  
        <!-- Subir a Ebay y plcco.com.mx -->
        <div class="row-span-1">
          <div class="mb-5">
            <div class="grid grid-cols-2">
              <div>
                <label class="flex items-center cursor-pointer">
                  <input type="checkbox" name="custom_radio2" class="form-radio border-2" />
                  <span class="text-dark">Subir a Ebay</span>
                </label>
              </div>
            </div>
          </div>
          <div class="mb-5">
            <div class="grid grid-cols-2">
              <div>
                <label class="flex items-center cursor-pointer">
                  <input type="checkbox" name="custom_radio2" class="form-radio border-2" />
                  <span class="text-dark">Subir a plcco.com.mx</span>
                </label>
              </div>
            </div>
          </div>
        </div>
  
        <!-- Añadir Imágenes -->
        <div class="mb-5">
          <button type="button" class="btn shadow-inherit mr-2 text-principal border-principalflex items-center" @click="triggerFileInput">
            <IconGallery class="mr-2" /> Añadir Imágenes
          </button>
          <input ref="fileInput" type="file" class="hidden" multiple accept="image/*" @change="handleFileUpload" />
        </div>
  
        <!-- Mostrar imágenes seleccionadas -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div v-for="(image, index) in images" :key="index" class="relative group">
            <img :src="image.url" alt="Imagen" class="rounded-md border border-gray-300 w-full h-40 object-cover" />
            <button
              class="absolute top-1 right-1 bg-botonNegro text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
              @click="removeImage(index)"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  <script lang="ts" setup>
  import IconGallery from '@/components/icon/icon-gallery.vue';
  import IconSave from '@/components/icon/icon-save.vue';
  import IconX from '@/components/icon/icon-x.vue';
  import { ref } from 'vue';
  
  const fileInput = ref<HTMLInputElement | null>(null);
  const images = ref<{ url: string; file: File }[]>([]);
  
  const triggerFileInput = () => {
    if (fileInput.value) {
      fileInput.value.click();
    }
  };
  
  const handleFileUpload = (event: Event) => {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      Array.from(input.files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            images.value.push({ url: e.target.result as string, file });
          }
        };
        reader.readAsDataURL(file);
      });
      // Limpiar el input para permitir subir nuevamente
      input.value = '';
    }
  };
  
  const removeImage = (index: number) => {
    images.value.splice(index, 1);
  };
  </script>
  