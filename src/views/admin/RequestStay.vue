<!-- eslint-disable vue/multi-word-component-names -->
<!-- StudentRequestStays.vue -->
<script setup lang="ts">
import AdminLayout from '@/layouts/AdminLayout.vue'
import { Arrow, CSV, Search } from '@/stores/icon'
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <AdminLayout>
    <div class="w-full space-y-3">
      <!-- Breadcrumb + Search -->
      <div
        class="w-full p-4 bg-white rounded-md font-kantumruy-pro border border-slate-400 space-y-3"
      >
        <div class="flex items-center text-[16px] gap-2">
          <router-link :to="{ name: 'dashboard' }" class="text-slate-400 hover:text-slate-500">
            Dashboard
          </router-link>
          <component :is="Arrow" class="w-4 h-4" />
          <span class="capitalize">{{ route.name }}</span>
        </div>
        <hr class="text-slate-300" />

        <div class="flex justify-between">
          <div class="w-1/2 relative">
            <input
              type="text"
              placeholder="Search..."
              class="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <span class="absolute top-0 left-0 bottom-0 flex justify-start items-center p-2"
              ><component :is="Search" class="text-slate-400"></component
            ></span>
          </div>

          <!-- Buttons -->
          <div class="flex gap-2">
            <button
              class="flex justify-center items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-md cursor-pointer hover:shadow-xl active:bg-green-400"
            >
              <component :is="CSV"></component>
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Table with pagination -->
      <div class="w-full overflow-x-auto bg-white rounded-md shadow-sm p-4">
        <table class="min-w-full border border-gray-200">
          <!--  -->
        </table>
      </div>
    </div>
  </AdminLayout>
</template>
