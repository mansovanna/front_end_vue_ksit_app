<script setup lang="ts">
import { Arror, Search, View } from '@/stores/icons'
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const view = (id: number) => {
  if (id) {
    router.push({ name: 'students-profile', params: { id: id } })
  } else {
    alert('ID is Down')
  }
}
type StudentStay = {
  id: number
  student_id: string
  first_name: string
  last_name: string
  user_name: string
  date_of_birth: string
  major: string
  level: string
  year: string
  phone: string
  phone_paren: string
  address: string
  created_at: string
  status?: 'pending' | 'approved' | 'rejected'
}

const studentRequestStays = ref<StudentStay[]>([
  {
    id: 1,
    student_id: '2025060724',
    first_name: 'វ៉ាន់',
    last_name: 'ដារ៉ា',
    user_name: 'Van Dara',
    date_of_birth: '2002-05-20',
    major: 'Computer Science',
    level: 'Bachelor',
    year: '3',
    phone: '000-000-0000',
    phone_paren: '111-111-1111',
    address: 'Phnom Penh',
    created_at: '2025-08-30',
    status: 'approved',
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
          <thead class="bg-sky-700 text-white dark:text-gray-200">
            <tr>
              <th class="px-4 py-2 border-b border-slate-200">#</th>
              <th class="px-4 py-2 border-b border-slate-200">លេខសម្គាល់សិស្ស</th>
              <th class="px-4 py-2 border-b border-slate-200">នាមខ្លួន</th>
              <th class="px-4 py-2 border-b border-slate-200">នាមត្រកូល</th>
              <th class="px-4 py-2 border-b border-slate-200">ឈ្មោះអ្នកប្រើប្រាស់</th>
              <th class="px-4 py-2 border-b border-slate-200">ថ្ងៃកំណើត</th>
              <th class="px-4 py-2 border-b border-slate-200">ជំនាញ</th>
              <th class="px-4 py-2 border-b border-slate-200">កម្រិត</th>
              <th class="px-4 py-2 border-b border-slate-200">ឆ្នាំសិក្សា</th>
              <th class="px-4 py-2 border-b border-slate-200">អាសយដ្ឋាន</th>
              <th class="px-4 py-2 border-b border-slate-200">លេខទូរសព្ទ</th>
              <th class="px-4 py-2 border-b border-slate-200">លេខទូរសព្ទអ្នកចិញ្ចឹម</th>
              <th class="px-4 py-2 border-b border-slate-200">បានបង្កើតនៅ</th>
              <th class="px-4 py-2 border-b border-slate-200">ស្ថានភាព</th>
              <th class="px-4 py-2 border-b border-slate-200">សកម្មភាព</th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
            <tr v-for="(item, index) in studentRequestStays" :key="item.id">
              <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy">{{ index + 1 }}</td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.student_id }}</td>
              <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy">
                {{ item.first_name }}
              </td>
              <td class="px-4 py-2 border-b border-slate-200 font-Kantumruy">
                {{ item.last_name }}
              </td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.user_name }}</td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.date_of_birth }}</td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.major }}</td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.level }}</td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.year }}</td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.address }}</td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.phone }}</td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.phone_paren }}</td>
              <td class="px-4 py-2 border-b border-slate-200">{{ item.created_at }}</td>
              <td class="px-4 py-2 border-b border-slate-200">
                <span
                  :class="{
                    'bg-yellow-500': item.status === 'pending',
                    'bg-green-500': item.status === 'approved',
                    'bg-red-500': item.status === 'rejected',
                  }"
                  class="capitalize px-2 py-1 text-xs rounded-full text-white"
                >
                  {{
                    item.status === 'pending'
                      ? 'កំពុងរង់ចាំ'
                      : item.status === 'approved'
                        ? 'អនុម័ត'
                        : 'បដិសេធ'
                  }}
                </span>
              </td>
              <td class="px-4 py-2 border-b text-center border-slate-200">
                <div class="flex justify-center items-center gap-2">
                  <button
                    @click="view(item.id)"
                    title="មើលព័ត៌មានសិស្ស"
                    class="text-white bg-amber-500 rounded-md p-0.5 cursor-pointer"
                  >
                    <component :is="View" class="size-6"></component>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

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
    </div>
  </div>
</template>
