<!-- StaffList.vue -->
<script setup lang="ts">
import AdminLayout from '@/layouts/AdminLayout.vue'
import { Arrow, View, Edit, Close, CSV, Search } from '@/stores/icon'
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <AdminLayout>
    <div class="w-full space-y-3">
      <!-- Breadcrumb + Search + Add Staff + Download CSV -->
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
              <span>Building</span>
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

      <!-- Staff Table -->
      <div class="w-full bg-white rounded-xl shadow-md overflow-hidden">
        <div class="overflow-x-auto max-h-[500px]">
          <table class="min-w-full border border-gray-200 text-nowrap">
            <!-- Table Header -->
            <thead
              class="bg-secondary text-white text-sm uppercase tracking-wide sticky top-0 z-10"
            >
              <tr>
                <th class="px-6 py-3 text-left">#</th>
                <th class="px-6 py-3 text-left">Staff ID</th>
                <th class="px-6 py-3 text-left">Name</th>
                <th class="px-6 py-3 text-left">Department</th>
                <th class="px-6 py-3 text-left">Position</th>
                <th class="px-6 py-3 text-left">Phone</th>
                <th class="px-6 py-3 text-left">Status</th>
                <th class="px-6 py-3 text-left">Action</th>
              </tr>
            </thead>

            <!-- Table Body -->
            <tbody class="divide-y divide-gray-200 text-sm">
              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 font-medium text-gray-700">1</td>
                <td class="px-6 py-4">STAFF001</td>
                <td class="px-6 py-4">Sovanna Man</td>
                <td class="px-6 py-4">IT Department</td>
                <td class="px-6 py-4">Manager</td>
                <td class="px-6 py-4">+855 12345678</td>
                <td class="px-6 py-4">
                  <span
                    class="px-3 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full"
                  >
                    Active
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-2">
                    <button
                      class="p-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
                      title="View"
                    >
                      <component :is="View" class="w-4 h-4" />
                    </button>
                    <button
                      class="p-1 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600"
                      title="Edit"
                    >
                      <component :is="Edit" class="w-4 h-4" />
                    </button>
                    <button
                      class="p-1 rounded-lg bg-red-500 text-white hover:bg-red-600"
                      title="Delete"
                    >
                      <component :is="Close" class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>

              <tr class="hover:bg-gray-50 transition-colors">
                <td class="px-6 py-4 font-medium text-gray-700">2</td>
                <td class="px-6 py-4">STAFF002</td>
                <td class="px-6 py-4">Chan Dara</td>
                <td class="px-6 py-4">HR Department</td>
                <td class="px-6 py-4">Assistant</td>
                <td class="px-6 py-4">+855 98765432</td>
                <td class="px-6 py-4">
                  <span
                    class="px-3 py-1 text-xs font-semibold text-yellow-700 bg-yellow-100 rounded-full"
                  >
                    On Leave
                  </span>
                </td>
                <td class="px-6 py-4">
                  <div class="flex items-center gap-2">
                    <button
                      class="p-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
                      title="View"
                    >
                      <component :is="View" class="w-4 h-4" />
                    </button>
                    <button
                      class="p-1 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600"
                      title="Edit"
                    >
                      <component :is="Edit" class="w-4 h-4" />
                    </button>
                    <button
                      class="p-1 rounded-lg bg-red-500 text-white hover:bg-red-600"
                      title="Delete"
                    >
                      <component :is="Close" class="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div
          class="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50"
        >
          <p class="text-sm text-gray-600">Showing 1 to 2 of 20 staff</p>
          <div class="flex gap-2">
            <button class="p-2 bg-gray-200 rounded-lg hover:bg-gray-300">
              <component :is="Arrow" class="w-4 h-4 rotate-180" />
            </button>
            <button class="px-3 py-1 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              1
            </button>
            <button class="px-3 py-1 text-sm bg-gray-200 rounded-lg hover:bg-gray-300">2</button>
            <button class="px-3 py-1 text-sm bg-gray-200 rounded-lg hover:bg-gray-300">3</button>
            <button class="p-2 bg-gray-200 rounded-lg hover:bg-gray-300">
              <component :is="Arrow" class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>
