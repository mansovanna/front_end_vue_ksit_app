<script setup lang="ts">
import { Arror, Block, Check, Close, Delete, Edit, Search } from '@/stores/icons'
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const leaves = ref([
  {
    id: 1,
    first_name: 'Sov',
    last_name: 'Dara',
    user_name: 'Sov Dara',
    major: 'Computer Science',
    level: 'Buler',
    year: '3',
    reason: 'go home',
    start_date: '2025-09-01',
    last_date: '2025-09-03',
    admin_id: 1,
    admin: {
      id: 1,
      user_name: 'Admin Dara',
      phone: '000-000-0000',
    },
  },
  {
    id: 2,
    first_name: 'Sok',
    last_name: 'Rina',
    user_name: 'Sok Rina',
    major: 'IT',
    level: 'Freshman',
    year: '1',
    reason: 'family issue',
    start_date: '2025-09-02',
    last_date: '2025-09-05',
    admin_id: 1,
    admin: {
      id: 1,
      user_name: 'Admin Dara',
      phone: '000-000-0000',
    },
  },
])
</script>

<template>
  <div class="w-full flex flex-col gap-3 dark:text-white">
    <div
      class="w-full p-4 border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <div class="w-full flex justify-between items-center">
        <div class="flex flex-row justify-start items-center">
          <router-link :to="{ name: 'dashboard' }" class="text-slate-400">Dashbaord</router-link>
          <component :is="Arror" class="size-5"></component>
          <p class="capitalize">{{ route.name }}</p>
        </div>
      </div>
      <hr class="text-slate-300" />
      <div>
        <div class="relative">
          <input
            type="text"
            class="w-full p-3 pl-12 border border-slate-400 rounded-md focus:outline-blue-400 focus:ring-4 focus:ring-blue-200"
            placeholder="Search!..."
          />
          <div
            class="absolute top-0 left-0 bottom-0 p-3 flex justify-center items-center text-slate-500"
          >
            <component :is="Search"></component>
          </div>
        </div>
      </div>
    </div>

    <!-- ------------------------------------------- -->
    <div
      class="w-full overflow-clip text-nowrap border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <!--  -->
      <div class="w-full overflow-x-auto">
        <table class="min-w-full table-auto border-collapse text-left">
          <thead class="bg-violet-500 text-white dark:text-gray-200">
            <tr>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ID</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Student ID</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">First Name</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Last Name</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">User Name</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Major</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Level</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Year</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Reason</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Start Date</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Last Date</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Action</th>
            </tr>
          </thead>
          <tbody
            class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border-slate-200"
          >
            <!-- Table rows go here -->

            <tr v-for="(item, index) in leaves">
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ index + 1 }}
              </td>

              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                0011229933
              </td>

              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ item.first_name }}
              </td>

              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ item.last_date }}
              </td>

              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ item.user_name ?? 'N/A' }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ item.major ?? 'N/A' }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ item.level ?? 'N/A' }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ item.year ?? 'N/A' }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ item.reason ?? 'N/A' }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ item.start_date ?? 'N/A' }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ item.last_date ?? 'N/A' }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                <div class="flex justify-center items-center gap-2">
                  <button
                    title="Approved"
                    class="text-white bg-blue-500 rounded-md p-0.5 cursor-pointer"
                  >
                    <component :is="Check" class="size-5"></component>
                  </button>
                  <button
                    title="Rejected"
                    class="text-white bg-red-500 rounded-md p-0.5 cursor-pointer"
                  >
                    <component :is="Close" class="size-5"></component>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="w-full p-3 pt-1 flex justify-end items-center gap-1">
        <!--  -->
        <button
          class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md rotate-180 cursor-pointer"
        >
          <component :is="Arror"></component>
        </button>

        <!--  -->

        <button
          v-for="page in [1, 2, 3]"
          :key="page"
          class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md cursor-pointer"
        >
          <span class="font-Kantumruy">{{ page }}</span>
        </button>

        <!-- Next -->
        <button
          class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md cursor-pointer"
        >
          <component :is="Arror"></component>
        </button>
      </div>
    </div>
  </div>
</template>
