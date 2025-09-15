<script setup lang="ts">
import { useAlertStore } from '@/stores/alert'
import { Arror, Check, Delete } from '@/stores/icons'
import AlertDelete from '@/widgets/AlertDelete.vue'

const alerStore = useAlertStore()

const handleDelete = (id: any) => {
  if (id) {
    alerStore.id = id
    alerStore.setModuleDelete(true)
  }
}

function handleModalAlertDelete(result: boolean) {
  if (result) {
    console.log('✅ YES clicked')
    // Proceed with deletion
  } else {
    console.log('❌ NO clicked')
    // Cancel action
    alerStore.setModuleDelete(false)
  }
}
</script>

<template>
  <AlertDelete v-if="alerStore.isModuleDelete" @return="handleModalAlertDelete" />
  <div
    class="w-full border overflow-clip border-slate-300 rounded-xl bg-white dark:border-slate-600 dark:bg-slate-950"
  >
    <div class="w-full overflow-x-auto text-nowrap flex flex-col gap-2">
      <!--  -->
      <table class="min-w-full table-auto border-collapse text-left">
        <thead class="bg-violet-500 text-white dark:text-gray-200">
          <tr>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ID</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Name Khmer</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Name English</th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              Gender {{ alerStore.id ?? 'A' }}
            </th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              Phone
            </th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              Major
            </th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              Level
            </th>
            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              Year
            </th>

            <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              Action
            </th>
          </tr>
        </thead>
        <tbody class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border-slate-200">
          <!-- Table rows go here -->

          <tr v-for="(item, index) in 8" :key="index">
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">
              {{ index + 1 }}
            </td>
            <td
              class="capitalize px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy"
            >
              សុវណ្ណ ដារ៉ា
            </td>

            <td
              class="capitalize px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy"
            >
              Sovanna Dara
            </td>
            <td
              class="capitalize px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center"
            >
              male
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              000-000-0000
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              Computer Sience
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              Buler
            </td>
            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">3</td>

            <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
              <div class="flex justify-center items-center gap-2">
                <button
                  class="text-white bg-blue-500 hover:bg-blue-300 rounded-md p-0.5 cursor-pointer"
                  title="unassign to student"
                >
                  <component :is="Check" class="size-5"></component>
                </button>

                <button
                  @click="handleDelete(index + 1)"
                  class="text-white bg-red-500 hover:bg-red-300 rounded-md p-0.5 cursor-pointer"
                  title="delete assign student"
                >
                  <component :is="Delete" class="size-5"></component>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <!-- Block Pagination -->
    <div class="w-full p-3 pt-1 flex justify-end items-center gap-1 mt-2">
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
</template>
