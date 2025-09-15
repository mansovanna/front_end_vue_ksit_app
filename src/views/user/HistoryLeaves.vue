<script setup lang="ts">
import LayoutStudent from '@/layouts/LayoutStudent.vue'
import { Arror } from '@/stores/icons'
import { ref, computed } from 'vue'

// Interface for Leave
interface Leave {
  id: number
  startDate: string
  endDate: string
  totalDays: number
  reason: string
  status: 'Approved' | 'Pending' | 'Rejected'
  admin_id?: number
  admin?: {
    id: number
    first_name: string
    last_name: string
  }
}

// Function to calculate total days
function calculateTotalDays(start: string, end: string) {
  const startDate = new Date(start)
  const endDate = new Date(end)
  const diffTime = endDate.getTime() - startDate.getTime()
  return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1
}

// Leave history
const leaveHistory = ref<Leave[]>([
  {
    id: 1,
    startDate: '2025-08-01',
    endDate: '2025-08-02',
    totalDays: calculateTotalDays('2025-08-01', '2025-08-02'),
    reason: 'ស្លាប់មេឃ',
    status: 'Approved',
    admin_id: 1,
    admin: {
      id: 1,
      first_name: 'Admin',
      last_name: 'Admin',
    },
  },
  {
    id: 2,
    startDate: '2025-08-10',
    endDate: '2025-08-12',
    totalDays: calculateTotalDays('2025-08-10', '2025-08-12'),
    reason: 'មានការជួបអ្នកគ្រួសារ',
    status: 'Pending',
  },
  {
    id: 3,
    startDate: '2025-08-15',
    endDate: '2025-08-16',
    totalDays: calculateTotalDays('2025-08-15', '2025-08-16'),
    reason: 'បញ្ហាផ្ទាល់ខ្លួន',
    status: 'Rejected',
  },
])

// Pagination
const currentPage = ref(1)
const perPage = 5
const totalPages = computed(() => Math.ceil(leaveHistory.value.length / perPage))

const paginatedLeaves = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return leaveHistory.value.slice(start, start + perPage)
})

// Modal & Form
const showLeaveForm = ref<boolean>(false)
const newStartDate = ref<string>('')
const newEndDate = ref<string>('')
const newReason = ref<string>('')

// Validation error message
const errorMessage = ref<string>('')

// Computed total days in form
const formTotalDays = computed(() => {
  if (!newStartDate.value || !newEndDate.value) return 0
  return calculateTotalDays(newStartDate.value, newEndDate.value)
})

// Submit leave
function submitLeave() {
  errorMessage.value = ''

  if (!newStartDate.value || !newEndDate.value || !newReason.value) {
    errorMessage.value = 'សូមបំពេញគ្រប់ទិន្នន័យ'
    return
  }

  if (new Date(newEndDate.value) < new Date(newStartDate.value)) {
    errorMessage.value = 'ថ្ងៃបញ្ចប់មិនអាចមុនថ្ងៃចាប់ផ្តើមបានទេ'
    return
  }

  leaveHistory.value.push({
    id: leaveHistory.value.length + 1,
    startDate: newStartDate.value,
    endDate: newEndDate.value,
    totalDays: formTotalDays.value,
    reason: newReason.value,
    status: 'Pending',
  })

  // Reset form
  newStartDate.value = ''
  newEndDate.value = ''
  newReason.value = ''
  showLeaveForm.value = false
}
</script>

<template>
  <LayoutStudent>
    <div
      class="w-full flex flex-col gap-6 p-4 font-Kantumruy min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors"
    >
      <!-- Header -->
      <div
        class="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0"
      >
        <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100">ស្នើសុំច្បាប់</h1>
        <button
          @click="showLeaveForm = true"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition w-full sm:w-max"
        >
          ស្នើសុំច្បាប់ថ្មី
        </button>
      </div>

      <!-- Table -->
      <div
        class="rounded-xl border border-slate-200 dark:border-slate-700 shadow-md bg-white dark:bg-slate-800 overflow-clip"
      >
        <div class="overflow-x-auto">
          <table class="min-w-full text-sm text-left text-gray-600 dark:text-gray-300">
            <thead class="bg-green-800 text-white text-sm uppercase">
              <tr>
                <th class="px-4 py-3">#</th>
                <th class="px-4 py-3">ថ្ងៃចាប់ផ្តើម</th>
                <th class="px-4 py-3">ថ្ងៃបញ្ចប់</th>
                <th class="px-4 py-3">ចំនួនថ្ងៃ</th>
                <th class="px-4 py-3">មូលហេតុ</th>
                <th class="px-4 py-3">ស្ថានភាព</th>
                <th class="px-4 py-3">អនុម័តដោយ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
              <tr
                v-for="leave in paginatedLeaves"
                :key="leave.id"
                class="hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <td class="px-4 py-2 font-medium">{{ leave.id }}</td>
                <td class="px-4 py-2">{{ leave.startDate }}</td>
                <td class="px-4 py-2">{{ leave.endDate }}</td>
                <td class="px-4 py-2">{{ leave.totalDays }}</td>
                <td class="px-4 py-2">{{ leave.reason }}</td>
                <td class="px-4 py-3">
                  <span
                    :class="[
                      'px-3 py-1 rounded-full text-xs font-semibold',
                      leave.status === 'Approved'
                        ? 'bg-green-500 text-white'
                        : leave.status === 'Pending'
                          ? 'bg-yellow-400 text-white'
                          : 'bg-red-500 text-white',
                    ]"
                  >
                    {{ leave.status }}
                  </span>
                </td>
                <td class="px-4 py-2">
                  {{ leave.admin ? leave.admin.first_name + ' ' + leave.admin.last_name : '-' }}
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
              @click="currentPage = Math.max(1, currentPage - 1)"
              class="border px-1 w-7 h-7 flex justify-center items-center rounded-md hover:bg-green-100 dark:hover:bg-slate-600"
            >
              <component class="rotate-180" :is="Arror" />
            </button>

            <button
              v-for="value in totalPages"
              :key="value"
              @click="currentPage = value"
              :class="value === currentPage ? 'bg-green-600 text-white' : ''"
              class="border px-1 w-7 h-7 flex justify-center items-center rounded-md hover:bg-green-100 dark:hover:bg-slate-600"
            >
              {{ value }}
            </button>

            <button
              @click="currentPage = Math.min(totalPages, currentPage + 1)"
              class="border px-1 w-7 h-7 flex justify-center items-center rounded-md hover:bg-green-100 dark:hover:bg-slate-600"
            >
              <component :is="Arror" />
            </button>
          </div>
        </div>
      </div>

      <!-- Modal -->
      <transition name="fade">
        <div
          v-if="showLeaveForm"
          class="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 p-4"
        >
          <div
            class="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl w-full max-w-md p-6 relative animate-slideIn"
          >
            <button
              @click="showLeaveForm = false"
              class="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-200 transition rounded-full p-1"
            >
              ✕
            </button>

            <h2 class="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
              ស្នើសុំច្បាប់ថ្មី
            </h2>

            <div v-if="errorMessage" class="mb-4 text-red-600 dark:text-red-400 font-medium">
              {{ errorMessage }}
            </div>

            <label class="block mb-2">ថ្ងៃចាប់ផ្តើម</label>
            <input
              v-model="newStartDate"
              type="date"
              class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 mb-3"
            />

            <label class="block mb-2">ថ្ងៃបញ្ចប់</label>
            <input
              v-model="newEndDate"
              type="date"
              class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 mb-3"
            />

            <div class="mb-3 text-gray-700 dark:text-gray-300">
              ចំនួនថ្ងៃ៖ <span class="font-semibold">{{ formTotalDays }}</span>
            </div>

            <label class="block mb-2">មូលហេតុ</label>
            <textarea
              v-model="newReason"
              placeholder="មូលហេតុ"
              class="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-600 mb-4"
            ></textarea>

            <button
              @click="submitLeave"
              class="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              ស្នើសុំ
            </button>
          </div>
        </div>
      </transition>
    </div>
  </LayoutStudent>
</template>

<style scoped>
/* Fade overlay */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Slide modal */
@keyframes slideIn {
  0% {
    transform: translateY(-20px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}
.animate-slideIn {
  animation: slideIn 0.3s ease-out forwards;
}
</style>
