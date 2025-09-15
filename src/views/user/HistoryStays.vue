<script setup lang="ts">
import { ref } from 'vue'
import LayoutStudent from '@/layouts/LayoutStudent.vue'
import { Arror, View } from '@/stores/icons'
import { useRouter } from 'vue-router'

const router = useRouter()

interface Stay {
  id: number
  checkIn: string
  checkOut: string
  totalDays: number
  roomType: string
  members: number
  status: 'បានបញ្ចប់' | 'កំពុងស្នាក់' | 'បានបោះបង់'
  guestNames?: string[]
}

function calculateTotalDays(start: string, end: string) {
  const startDate = new Date(start)
  const endDate = new Date(end)
  const diffTime = endDate.getTime() - startDate.getTime()
  return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1
}

const stayHistory = ref<Stay[]>([
  {
    id: 1,
    checkIn: '2025-08-01',
    checkOut: '2025-08-03',
    totalDays: calculateTotalDays('2025-08-01', '2025-08-03'),
    roomType: 'Deluxe',
    members: 2,
    status: 'បានបញ្ចប់',
    guestNames: ['Sovanna', 'Chanthy'],
  },
  {
    id: 2,
    checkIn: '2025-09-10',
    checkOut: '2025-09-12',
    totalDays: calculateTotalDays('2025-09-10', '2025-09-12'),
    roomType: 'ស្តង់ដារ',
    members: 1,
    status: 'កំពុងស្នាក់',
    guestNames: ['Sokha'],
  },
])

function viewGuests(stay: Stay) {
  router.push({ name: 'details-stay', params: { id: stay.id } })
}
</script>

<template>
  <LayoutStudent>
    <div
      class="w-full flex flex-col gap-6 p-6 font-Kantumruy min-h-screen bg-slate-50 dark:bg-slate-900"
    >
      <div
        class="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow"
      >
        <div class="flex justify-start items-center gap-2">
          <h2 class="text-xl text-gray-400">និស្សិត</h2>
          <component class="text-xl text-gray-400" :is="Arror" />
          <h2 class="text-xl text-gray-800 dark:text-gray-100">ប្រវត្តិការស្នាក់នៅ</h2>
        </div>
        <hr class="w-full text-slate-400 my-4" />
        <p class="w-full text-slate-400">ប្រវត្តិការស្នាក់នៅរបស់សិស្សនិស្សិត</p>
      </div>

      <div
        class="rounded-xl border border-slate-200 dark:border-slate-700 shadow-md bg-white dark:bg-slate-800 overflow-clip"
      >
        <div class="overflow-x-auto">
          <table class="min-w-full text-sm text-left text-gray-600 dark:text-gray-300">
            <thead class="bg-green-800 text-white text-sm uppercase">
              <tr>
                <th class="px-4 py-3 text-base">#</th>
                <th class="px-4 py-3 text-base">ថ្ងៃចូល</th>
                <th class="px-4 py-3 text-base">ថ្ងៃចេញ</th>
                <th class="px-4 py-3 text-base">ចំនួនថ្ងៃ</th>
                <th class="px-4 py-3 text-base">ប្រភេទបន្ទប់</th>
                <th class="px-4 py-3 text-base">ចំនួនសមាជិក</th>
                <th class="px-4 py-3 text-base">ស្ថានភាព</th>
                <th class="px-4 py-3 text-base">ព័ត៌មានលំអិត</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
              <tr
                v-for="stay in stayHistory"
                :key="stay.id"
                class="hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <td class="px-4 py-2 font-medium">{{ stay.id }}</td>
                <td class="px-4 py-2">{{ stay.checkIn }}</td>
                <td class="px-4 py-2">{{ stay.checkOut }}</td>
                <td class="px-4 py-2">{{ stay.totalDays }}</td>
                <td class="px-4 py-2">{{ stay.roomType }}</td>
                <td class="px-4 py-2">{{ stay.members }}</td>
                <td class="px-4 py-2">
                  <span
                    :class="[
                      'px-2 py-1 rounded-full text-xs font-semibold',
                      stay.status === 'បានបញ្ចប់'
                        ? 'bg-green-100 text-green-700 dark:bg-green-700 dark:text-white'
                        : stay.status === 'កំពុងស្នាក់'
                          ? 'bg-blue-100 text-blue-700 dark:bg-blue-700 dark:text-white'
                          : 'bg-red-100 text-red-700 dark:bg-red-600 dark:text-white',
                    ]"
                  >
                    {{ stay.status }}
                  </span>
                </td>
                <td class="px-1 py-1">
                  <button
                    @click="viewGuests(stay)"
                    class="p-1.5 text-white cursor-pointer bg-blue-600 rounded-full hover:bg-blue-700 transition text-xs"
                  >
                    <component :is="View" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div
          class="w-full p-4 flex justify-end items-center border-t border-slate-200 dark:border-slate-600 dark:text-white"
        >
          <div class="flex gap-1">
            <button
              class="border px-1 w-6.5 h-6.5 flex justify-center items-center rounded-md hover:bg-green-100 dark:hover:bg-slate-600"
            >
              <component class="rotate-180" :is="Arror" />
            </button>
            <button
              v-for="value in 4"
              :key="value"
              :class="value === 1 ? 'bg-green-600 text-white' : ''"
              class="border px-1 w-6.5 h-6.5 flex justify-center items-center rounded-md hover:bg-green-100 dark:hover:bg-slate-600"
            >
              {{ value }}
            </button>
            <button
              class="border px-1 w-6.5 h-6.5 flex justify-center items-center rounded-md hover:bg-green-100 dark:hover:bg-slate-600"
            >
              <component :is="Arror" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </LayoutStudent>
</template>
