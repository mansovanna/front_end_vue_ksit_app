<!-- eslint-disable vue/multi-word-component-names -->
<!-- Policy.vue -->
<script setup lang="ts">
import AdminLayout from '@/layouts/AdminLayout.vue'
import { Arrow, Close, CSV, Search } from '@/stores/icon'
import { useRoute } from 'vue-router'
import { ref } from 'vue'

const route = useRoute()

// Form data
const policyName = ref('')
const category = ref('')
const effectiveDate = ref('')
const status = ref('Active')

// Example status options
const statusOptions = ['Active', 'Draft', 'Inactive']
</script>

<template>
  <AdminLayout>
    <div class="w-full space-y-3">
      <!-- Breadcrumb + Buttons -->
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
              class="flex justify-center items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md cursor-pointer hover:shadow-xl active:bg-blue-400"
            >
              <component :is="Close"></component>
              <span>Policy</span>
            </button>
            <button
              class="flex justify-center items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-md cursor-pointer hover:shadow-xl active:bg-green-400"
            >
              <component :is="CSV"></component>
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Create Policy Form -->
      <div class="w-full bg-white rounded-xl shadow-md p-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block mb-1 font-semibold">Policy Name</label>
            <input
              v-model="policyName"
              type="text"
              placeholder="Enter policy name"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label class="block mb-1 font-semibold">Category</label>
            <input
              v-model="category"
              type="text"
              placeholder="Enter category"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label class="block mb-1 font-semibold">Effective Date</label>
            <input
              v-model="effectiveDate"
              type="date"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label class="block mb-1 font-semibold">Status</label>
            <select
              v-model="status"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option v-for="option in statusOptions" :key="option" :value="option">
                {{ option }}
              </option>
            </select>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>
