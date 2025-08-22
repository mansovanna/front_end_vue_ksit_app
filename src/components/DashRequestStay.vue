<template>
  <div class="overflow-x-auto">
    <table class="min-w-full text-sm">
      <thead class="bg-gray-100">
        <tr>
          <th class="px-4 py-2 border-b text-left font-semibold text-gray-700">#</th>
          <th class="px-4 py-2 border-b text-left font-semibold text-gray-700">ឈ្មោះនិស្សិត</th>
          <th class="px-4 py-2 border-b text-left font-semibold text-gray-700">អត្តលេខ</th>
          <th class="px-4 py-2 border-b text-left font-semibold text-gray-700">
            ថ្ងៃ-ខែ-ឆ្នាំកំណើត
          </th>
          <th class="px-4 py-2 border-b text-left font-semibold text-gray-700">ជំនាញ</th>
          <th class="px-4 py-2 border-b text-left font-semibold text-gray-700">ឆ្នាំសិក្សា</th>
          <th class="px-4 py-2 border-b text-left font-semibold text-gray-700">កម្រិតសិក្សា</th>
          <th class="px-4 py-2 border-b text-left font-semibold text-gray-700">សកម្មភាព</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(request, index) in stayRequests"
          :key="request.id"
          class="hover:bg-gray-50 transition-colors duration-200"
        >
          <td class="px-4 py-2 border-b text-gray-600">{{ index + 1 }}</td>
          <td class="px-4 py-2 border-b font-medium text-gray-800">
            {{ request.studentName }}
          </td>
          <td class="px-4 py-2 border-b text-gray-600">{{ request.studentId }}</td>
          <td class="px-4 py-2 border-b text-gray-600">{{ request.studentId }}</td>
          <td class="px-4 py-2 border-b text-gray-600">{{ request.dob }}</td>
          <td class="px-4 py-2 border-b text-gray-600">{{ request.major }}</td>
          <!-- Status badge -->
          <td class="px-4 py-2 border-b">
            <span
              class="px-3 py-1 rounded-full text-xs font-semibold"
              :class="{
                'bg-green-100 text-green-700': request.status === 'Approved',
                'bg-yellow-100 text-yellow-700': request.status === 'Pending',
                'bg-red-100 text-red-700': request.status === 'Rejected',
              }"
            >
              {{ request.status }}
            </span>
          </td>
          <td class="px-4 py-1 border-b whitespace-nowrap">
            <button class="bg-blue-500 text-white p-1 rounded hover:bg-blue-600 transition mr-2">
              <component :is="View" class="size-5"></component>
            </button>
            <button class="bg-red-500 text-white p-1 rounded hover:bg-red-600 transition">
              <component :is="Delete" class="size-5"></component>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { Delete, View } from '@/stores/icon'
import { ref } from 'vue'

const stayRequests = ref([
  {
    id: 1,
    studentName: 'Sovanna Man',
    studentId: 'STU001',
    dob: '2000-05-10',
    major: 'Computer Science',
    year: 'Year 4',
    level: 'Bachelor',
    status: 'Pending',
  },
  {
    id: 2,
    studentName: 'Dara Sok',
    studentId: 'STU002',
    dob: '2001-03-15',
    major: 'Finance',
    year: 'Year 3',
    level: 'Bachelor',
    status: 'Approved',
  },
])
</script>

<style scoped>
table {
  border-collapse: collapse;
}
th,
td {
  text-align: center;
}
</style>
