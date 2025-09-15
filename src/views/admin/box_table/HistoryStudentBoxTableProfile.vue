<script setup lang="ts">
import { Arror, View } from '@/stores/icons'
import { useRouter } from 'vue-router'
const router = useRouter()

const view = (id: number) => {
  router.push({ name: 'students-profile', params: { id: id } })
}
</script>

<template>
  <div class="w-full overflow-x-auto">
    <table class="min-w-full table-auto border-collapse text-left">
      <thead class="bg-sky-700 text-white dark:text-gray-200">
        <tr>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">លេខ</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">លេខសម្គាល់សិស្ស</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">នាមខ្លួន</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">នាមត្រកូល</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">
            ឈ្មោះអ្នកប្រើប្រាស់
          </th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ជំនាញ</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">កម្រិត</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ឆ្នាំសិក្សា</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">លេខទូរសព្ទ</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">សកម្មភាព</th>
        </tr>
      </thead>
      <tbody class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border-slate-200">
        <tr v-for="(item, index) in 5" :key="index">
          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
            {{ index + 1 }}
          </td>

          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
            0011229933
          </td>

          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
            Dara
          </td>

          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
            Sovan
          </td>

          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
            Dara Sovanna
          </td>
          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
            វិទ្យាសាស្រ្តកុំព្យូទ័រ
          </td>
          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
            បឋម
          </td>
          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">3</td>
          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
            0123456789
          </td>
          <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
            <div class="flex justify-center items-center gap-2">
              <!-- ប៊ូតុងសកម្មភាពនៅទីនេះ -->
              <div class="flex justify-center items-center gap-2">
                <button
                  @click="view(index + 1)"
                  title="View Student info"
                  class="text-white bg-amber-500 rounded-md p-0.5 cursor-pointer"
                >
                  <component :is="View" class="size-6"></component>
                </button>
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Pagination -->
  <div class="w-full p-3 pt-0 flex justify-end items-center gap-1">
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
</template>
