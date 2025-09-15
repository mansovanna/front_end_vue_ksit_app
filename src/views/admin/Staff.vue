<!-- eslint-disable vue/multi-word-component-names -->
<script setup lang="ts">
import { Arror, Delete, Edit, Search, View } from '@/stores/icons'
import { useRoute } from 'vue-router'
import Loading from '@/widgets/Loading.vue'
import { onMounted } from 'vue'
import { useStaffStore } from '@/stores/staff'
import StaffUpdate from '@/components/StaffUpdate.vue'
import StaffCreate from '@/components/StaffCreate.vue'
//------------------
const route = useRoute()

const staffStore = useStaffStore()

onMounted(() => {
  staffStore.getStaffLists(1)
})
</script>

<template>
  <StaffCreate v-show="staffStore.moduleCreate" />
  <StaffUpdate v-show="staffStore.moduleUpdate" />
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

        <!--  -->
        <button
          @click="staffStore.setModuleCreate()"
          class="px-[16px] py-[10px] bg-blue-600 text-white font-medium rounded-lg cursor-pointer font-Kantumruy"
        >
          + Add Staff
        </button>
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
      v-if="staffStore.loading"
      class="w-full overflow-x-auto text-nowrap border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <Loading />
    </div>
    <!-- <div
      v-else-if="staffStore.staff_list.length <= 0"
      class="w-full overflow-x-auto text-nowrap border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <p>Data Not Fount</p>
    </div> -->
    <div
      v-else
      class="w-full overflow-x-auto text-nowrap border border-slate-300 flex flex-col gap-2 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
    >
      <!--  -->
      <table class="min-w-full table-auto border-collapse text-left">
        <thead class="bg-sky-700 text-white dark:text-gray-200">
          <tr>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">លេខ</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">នាមខ្លួន</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">នាមត្រកូល</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">
              ឈ្មោះអ្នកប្រើប្រាស់
            </th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">លេខទូរសព្ទ</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">តួនាទី</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">
              ការងារត្រូវចាត់តាំង
            </th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ស្ថានភាព</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">សកម្មភាព</th>
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border-slate-200">
          <tr v-for="(staff, index) in staffStore.staff_list" :key="index">
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">{{ staff.id }}</td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
              {{ staff.first_name }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
              {{ staff.last_name }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">
              {{ staff.user_name }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
              {{ staff.phone || 'N/A' }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">
              {{ staff.role }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
              {{ staff.roles }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              {{ staff.status === 'active' ? 'សកម្ម' : 'អសកម្ម' }}
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              <div class="flex justify-center items-center gap-2">
                <RouterLink
                  :to="{ name: 'staff-view', params: { id: staff.id } }"
                  class="text-white bg-amber-400 hover:bg-amber-300 rounded-md p-0.5 cursor-pointer"
                  title="មើលព័ត៌មានបុគ្គលិក"
                >
                  <component :is="View" class="size-6"></component>
                </RouterLink>
                <button
                  @click="staffStore.setModuleFormUpdate(staff)"
                  class="text-white bg-blue-500 hover:bg-blue-400 rounded-md p-0.5 cursor-pointer"
                  title="កែប្រែព័ត៌មាន"
                >
                  <component :is="Edit" class="size-6"></component>
                </button>
                <button
                  class="text-white bg-red-500 hover:bg-red-400 rounded-md p-0.5 cursor-pointer"
                  title="លុបបុគ្គលិក"
                >
                  <component :is="Delete" class="size-6"></component>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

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
