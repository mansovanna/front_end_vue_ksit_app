<template>
  <div class="overflow-x-auto">
    <!-- Loading state -->
    <Loading v-if="isLoading" />
    <!-- Table -->
    <table v-else class="min-w-full text-sm">
      <thead class="bg-gray-100">
        <tr>
          <th class="px-4 py-2 border-b">#</th>
          <th class="px-4 py-2 border-b">ឈ្មោះនិស្សិត</th>
          <th class="px-4 py-2 border-b">អត្ថលេខ</th>
          <th class="px-4 py-2 border-b">ជំនាញ</th>
          <th class="px-4 py-2 border-b">ឆ្នាំ</th>
          <th class="px-4 py-2 border-b">ថ្ងៃ-ខែ-ឆ្នាំឈប់សម្រាក</th>
          <th class="px-4 py-2 border-b">ថ្ងៃ-ខែ-ត្រឡប់មកវិញ</th>
          <th class="px-4 py-2 border-b">មូលហេតុ</th>
          <th class="px-4 py-2 border-b">Status</th>
          <th class="px-4 py-2 border-b">Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(leave, index) in leaveRequest"
          :key="leave.id"
          class="hover:bg-gray-50 transition-colors duration-200"
        >
          <td class="px-4 py-2 border-b">{{ index + 1 }}</td>
          <td class="px-4 py-2 border-b font-medium">{{ leave.studentName }}</td>
          <td class="px-4 py-2 border-b">{{ leave.studentId }}</td>
          <td class="px-4 py-2 border-b">{{ leave.major }}</td>
          <td class="px-4 py-2 border-b">{{ leave.year }}</td>
          <td class="px-4 py-2 border-b">{{ leave.startDate }}</td>
          <td class="px-4 py-2 border-b">{{ leave.endDate }}</td>
          <td class="px-4 py-2 border-b">{{ leave.reason }}</td>

          <td class="px-4 py-2 border-b">
            <span
              class="px-3 py-1 rounded-full text-xs font-semibold"
              :class="{
                'bg-green-100 text-green-700': leave.status === 'Approved',
                'bg-yellow-100 text-yellow-700': leave.status === 'Pending',
                'bg-red-100 text-red-700': leave.status === 'Rejected',
              }"
            >
              {{ leave.status }}
            </span>
          </td>

          <td class="px-4 py-2 border-b">
            <button class="bg-blue-500 text-white p-1 rounded hover:bg-blue-600 mr-2">
              <component :is="View" class="size-5" />
            </button>
            <button class="bg-red-500 text-white p-1 rounded hover:bg-red-600">
              <component :is="Delete" class="size-5" />
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { Delete, View } from '@/stores/icon'
import { onMounted, ref } from 'vue'
import Loading from './Loading.vue'

interface Leave {
  id: number
  studentName: string
  studentId: string
  major: string
  year: string
  startDate: string
  endDate: string
  reason: string
  status: string
}

const props = defineProps<{
  leaves: Leave[]
}>()

const isLoading = ref(true)
const leaveRequest = ref<Leave[]>([])

onMounted(() => {
  isLoading.value = true
  setTimeout(() => {
    // clone props.leaves into local state
    leaveRequest.value = [...props.leaves]
    isLoading.value = false
  }, 1000)
})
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
