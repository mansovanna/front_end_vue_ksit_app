<script setup lang="ts">
import StudentLayout from '@/layouts/StudentLayout.vue'
import { Arrow } from '@/stores/icon'
import { ref, computed } from 'vue'

// Example dummy data – later you can fetch from API
const leaveHistory = ref([
  {
    id: 1,
    name: 'John Doe',
    role: 'Admin',
    start_date: '2025-08-10',
    end_date: '2025-08-11',
    reason: 'Sick Leave',
    status: 'Approved',
  },
  {
    id: 2,
    name: 'Jane Smith',
    role: 'Staff',
    start_date: '2025-08-12',
    end_date: '2025-08-13',
    reason: 'Family Event',
    status: 'Pending',
  },
  {
    id: 3,
    name: 'Alex Kim',
    role: 'Student',
    start_date: '2025-08-15',
    end_date: '2025-08-15',
    reason: 'Medical Checkup',
    status: 'Rejected',
  },
  {
    id: 4,
    name: 'Sara Lee',
    role: 'Staff',
    start_date: '2025-08-16',
    end_date: '2025-08-17',
    reason: 'Personal Work',
    status: 'Approved',
  },
  {
    id: 5,
    name: 'Tom Chan',
    role: 'Admin',
    start_date: '2025-08-17',
    end_date: '2025-08-19',
    reason: 'Travel',
    status: 'Pending',
  },
  {
    id: 6,
    name: 'Maria Garcia',
    role: 'Student',
    start_date: '2025-08-18',
    end_date: '2025-08-20',
    reason: 'Emergency',
    status: 'Approved',
  },
  {
    id: 7,
    name: 'David Wu',
    role: 'Staff',
    start_date: '2025-08-19',
    end_date: '2025-08-19',
    reason: 'Checkup',
    status: 'Rejected',
  },
])

// Search & filter
const search = ref('')
const filterStatus = ref('All')

const filteredLeaves = computed(() => {
  return leaveHistory.value.filter((leave) => {
    const matchesSearch =
      leave.reason.toLowerCase().includes(search.value.toLowerCase()) ||
      leave.name.toLowerCase().includes(search.value.toLowerCase()) ||
      leave.role.toLowerCase().includes(search.value.toLowerCase())
    const matchesStatus = filterStatus.value === 'All' || leave.status === filterStatus.value
    return matchesSearch && matchesStatus
  })
})

// Small helper to return icon by status
function statusIcon(status: string) {
  if (status === 'Approved') return '✅'
  if (status === 'Pending') return '⏳'
  if (status === 'Rejected') return '❌'
  return 'ℹ️'
}

// Pagination
const currentPage = ref(1)
const itemsPerPage = 5

const totalPages = computed(() => Math.ceil(filteredLeaves.value.length / itemsPerPage))

const paginatedLeaves = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredLeaves.value.slice(start, start + itemsPerPage)
})

function goToPage(page: number) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

// Showing X to Y of Z results
const showingRange = computed(() => {
  if (filteredLeaves.value.length === 0) return 'Showing 0 results'
  const start = (currentPage.value - 1) * itemsPerPage + 1
  const end = Math.min(currentPage.value * itemsPerPage, filteredLeaves.value.length)
  const total = filteredLeaves.value.length
  return `Showing ${start} to ${end} of ${total} results`
})
</script>

<template>
  <StudentLayout>
    <div class="w-full p-6 flex flex-col space-y-4">
      <div class="w-full bg-white rounded-md border border-slate-400 p-4">
        <div class="flex items-center justify-between font-kantumruy-pro">
          <div class="flex justify-start items-center gap-2">
            <h2 class="text-slate-400">History Payment</h2>
            <component class="size-4" :is="Arrow"></component>
            <p class="capitalize">Overview</p>
          </div>

          <!-- Request Leave button -->
          <router-link
            :to="{ name: 'form-request-leave' }"
            class="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >➕ Request Leave</router-link
          >
        </div>
        <hr class="my-2 text-slate-300" />
        <!-- Controls -->
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <input
            v-model="search"
            type="text"
            placeholder="Search by name, role or reason..."
            class="w-full sm:w-1/3 border rounded-lg border-slate-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          <select
            v-model="filterStatus"
            class="border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none border-slate-300"
          >
            <option value="All">All</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>
      </div>

      <div class="w-full bg-white rounded-xl border border-slate-400">
        <!-- Table -->
        <div class="overflow-x-auto rounded-t-xl">
          <table class="w-full border-collapse">
            <thead class="bg-secondary text-white text-left">
              <tr>
                <th class="px-3 py-2 border-b border-slate-300">#</th>
                <th class="px-3 py-2 border-b border-slate-300">Name</th>
                <th class="px-3 py-2 border-b border-slate-300">Role</th>
                <th class="px-3 py-2 border-b border-slate-300">Start Date</th>
                <th class="px-3 py-2 border-b border-slate-300">End Date</th>
                <th class="px-3 py-2 border-b border-slate-300">Reason</th>
                <th class="px-3 py-2 border-b border-slate-300">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(leave, index) in paginatedLeaves"
                :key="leave.id"
                class="hover:bg-gray-50 transition"
              >
                <td class="px-3 py-2 border-b border-slate-300 font-medium">
                  {{ (currentPage - 1) * itemsPerPage + index + 1 }}
                </td>
                <td class="px-3 py-2 border-b border-slate-300">{{ leave.name }}</td>
                <td class="px-3 py-2 border-b border-slate-300">{{ leave.role }}</td>
                <td class="px-3 py-2 border-b border-slate-300">{{ leave.start_date }}</td>
                <td class="px-3 py-2 border-b border-slate-300">{{ leave.end_date }}</td>
                <td class="px-3 py-2 border-b border-slate-300">{{ leave.reason }}</td>
                <td class="px-3 py-2 border-b border-slate-300">
                  <span
                    class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium"
                    :class="{
                      'bg-green-100 text-green-700': leave.status === 'Approved',
                      'bg-yellow-100 text-yellow-700': leave.status === 'Pending',
                      'bg-red-100 text-red-700': leave.status === 'Rejected',
                    }"
                  >
                    {{ statusIcon(leave.status) }}
                    {{ leave.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>

          <!-- Empty state -->
          <div v-if="paginatedLeaves.length === 0" class="text-center py-6 text-gray-500">
            No leave records found
          </div>
        </div>

        <!-- Pagination + Showing results -->
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 gap-2">
          <p class="text-sm text-gray-600">{{ showingRange }}</p>

          <div v-if="totalPages > 1" class="flex items-center justify-center gap-2">
            <button
              @click="goToPage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-200"
            >
              « Prev
            </button>

            <button
              v-for="page in totalPages"
              :key="page"
              @click="goToPage(page)"
              :class="[
                'px-3 py-1 border rounded',
                page === currentPage ? 'bg-blue-500 text-white' : 'hover:bg-gray-200',
              ]"
            >
              {{ page }}
            </button>

            <button
              @click="goToPage(currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 border rounded disabled:opacity-50 hover:bg-gray-200"
            >
              Next »
            </button>
          </div>
        </div>
      </div>
    </div>
  </StudentLayout>
</template>
