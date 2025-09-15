<script setup lang="ts">
import { Arror, View } from '@/stores/icons'
import { useRouter } from 'vue-router'
const router = useRouter()

// បើចង់មើលលម្អិតប្រវត្តិសុំច្បាប់តាម id
const view = (id: number) => {
  router.push({ name: 'leave-detail', params: { id: id } })
}
</script>

<template>
  <div class="w-full overflow-x-auto">
    <table class="min-w-full table-auto border-collapse text-left">
      <thead class="bg-sky-700 text-white dark:text-gray-200">
        <tr>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">លេខ</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">លេខសម្គាល់សិស្ស</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ឈ្មោះសិស្ស</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">មូលហេតុសុំច្បាប់</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ថ្ងៃចាប់ផ្តើម</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ថ្ងៃបញ្ចប់</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ស្ថានភាព</th>
          <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">សកម្មភាព</th>
        </tr>
      </thead>
      <tbody class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border-slate-200">
        <tr v-for="(item, index) in 5" :key="index">
          <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy">{{ index + 1 }}</td>
          <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy">0011229933</td>
          <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy">ដារ៉ា សូវ៉ាន់ណា</td>
          <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy">ជំងឺ</td>
          <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy">2025-09-01</td>
          <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy">2025-09-05</td>
          <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy text-yellow-600">
            កំពុងរង់ចាំ
          </td>
          <td class="px-4 py-2 border-b border-slate-200 text-center">
            <button
              @click="view(index + 1)"
              title="View Student info"
              class="text-white bg-amber-500 rounded-md p-0.5 cursor-pointer"
            >
              <component :is="View" class="size-6"></component>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Pagination -->
  <div class="w-full p-3 pt-0 flex justify-end items-center gap-1">
    <button
      class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md rotate-180 cursor-pointer"
    >
      <component :is="Arror"></component>
    </button>

    <button
      v-for="page in [1, 2, 3]"
      :key="page"
      class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md cursor-pointer"
    >
      <span class="font-Kantumruy">{{ page }}</span>
    </button>

    <button
      class="p-2 border border-slate-300 size-7 flex justify-center items-center rounded-md cursor-pointer"
    >
      <component :is="Arror"></component>
    </button>
  </div>
</template>
