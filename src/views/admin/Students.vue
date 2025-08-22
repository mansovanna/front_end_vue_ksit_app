<!-- eslint-disable vue/multi-word-component-names -->
<!-- StudentRequestStays.vue -->
<script setup lang="ts">
import AdminLayout from '@/layouts/AdminLayout.vue'
import { Arrow, CSV, Delete, Edit, Search, View } from '@/stores/icon'
import { useRoute } from 'vue-router'
import { ref, computed } from 'vue'

const route = useRoute()
const searchQuery = ref('')

// Generate 20 dummy records
const stayRequests = ref([
  {
    id: 1,
    studentName: 'Sovanna Man',
    room: 'A101',
    checkIn: '2025-08-20',
    checkOut: '2025-08-25',
    status: 'Pending',
  },
  {
    id: 2,
    studentName: 'Lida Chann',
    room: 'B202',
    checkIn: '2025-08-22',
    checkOut: '2025-08-28',
    status: 'Approved',
  },
  {
    id: 3,
    studentName: 'Kosal Rith',
    room: 'C303',
    checkIn: '2025-08-18',
    checkOut: '2025-08-20',
    status: 'Rejected',
  },
  {
    id: 4,
    studentName: 'Rina Sok',
    room: 'A102',
    checkIn: '2025-08-21',
    checkOut: '2025-08-26',
    status: 'Pending',
  },
  {
    id: 5,
    studentName: 'Sokha Chan',
    room: 'B203',
    checkIn: '2025-08-23',
    checkOut: '2025-08-29',
    status: 'Approved',
  },
  {
    id: 6,
    studentName: 'Vuthy Kim',
    room: 'C304',
    checkIn: '2025-08-19',
    checkOut: '2025-08-21',
    status: 'Rejected',
  },
  {
    id: 7,
    studentName: 'Srey Mom',
    room: 'A103',
    checkIn: '2025-08-20',
    checkOut: '2025-08-25',
    status: 'Pending',
  },
  {
    id: 8,
    studentName: 'Chenda Ny',
    room: 'B204',
    checkIn: '2025-08-22',
    checkOut: '2025-08-27',
    status: 'Approved',
  },
  {
    id: 9,
    studentName: 'Piseth Vong',
    room: 'C305',
    checkIn: '2025-08-18',
    checkOut: '2025-08-20',
    status: 'Rejected',
  },
  {
    id: 10,
    studentName: 'Sophea Thach',
    room: 'A104',
    checkIn: '2025-08-21',
    checkOut: '2025-08-26',
    status: 'Pending',
  },
  {
    id: 11,
    studentName: 'Ratanak Hun',
    room: 'B205',
    checkIn: '2025-08-23',
    checkOut: '2025-08-28',
    status: 'Approved',
  },
  {
    id: 12,
    studentName: 'Sophal Chea',
    room: 'C306',
    checkIn: '2025-08-19',
    checkOut: '2025-08-22',
    status: 'Rejected',
  },
  {
    id: 13,
    studentName: 'Vanna Keo',
    room: 'A105',
    checkIn: '2025-08-20',
    checkOut: '2025-08-25',
    status: 'Pending',
  },
  {
    id: 14,
    studentName: 'Monica Lim',
    room: 'B206',
    checkIn: '2025-08-22',
    checkOut: '2025-08-27',
    status: 'Approved',
  },
  {
    id: 15,
    studentName: 'Rithy Seng',
    room: 'C307',
    checkIn: '2025-08-18',
    checkOut: '2025-08-20',
    status: 'Rejected',
  },
  {
    id: 16,
    studentName: 'Sreymom Ly',
    room: 'A106',
    checkIn: '2025-08-21',
    checkOut: '2025-08-26',
    status: 'Pending',
  },
  {
    id: 17,
    studentName: 'Sophal Nhim',
    room: 'B207',
    checkIn: '2025-08-23',
    checkOut: '2025-08-28',
    status: 'Approved',
  },
  {
    id: 18,
    studentName: 'Pisey Tan',
    room: 'C308',
    checkIn: '2025-08-19',
    checkOut: '2025-08-22',
    status: 'Rejected',
  },
  {
    id: 19,
    studentName: 'Chantha Chum',
    room: 'A107',
    checkIn: '2025-08-20',
    checkOut: '2025-08-25',
    status: 'Pending',
  },
  {
    id: 20,
    studentName: 'Sokunthea Leng',
    room: 'B208',
    checkIn: '2025-08-22',
    checkOut: '2025-08-27',
    status: 'Approved',
  },
  {
    id: 21,
    studentName: 'Ravuth Seng',
    room: 'C309',
    checkIn: '2025-08-18',
    checkOut: '2025-08-20',
    status: 'Rejected',
  },
  {
    id: 22,
    studentName: 'Pich Srey',
    room: 'A108',
    checkIn: '2025-08-21',
    checkOut: '2025-08-26',
    status: 'Pending',
  },
  {
    id: 23,
    studentName: 'Sophea Nguon',
    room: 'B209',
    checkIn: '2025-08-23',
    checkOut: '2025-08-28',
    status: 'Approved',
  },
  {
    id: 24,
    studentName: 'Sovan Khem',
    room: 'C310',
    checkIn: '2025-08-19',
    checkOut: '2025-08-22',
    status: 'Rejected',
  },
  {
    id: 25,
    studentName: 'Channary Heng',
    room: 'A109',
    checkIn: '2025-08-20',
    checkOut: '2025-08-25',
    status: 'Pending',
  },
  {
    id: 26,
    studentName: 'Mony Keo',
    room: 'B210',
    checkIn: '2025-08-22',
    checkOut: '2025-08-27',
    status: 'Approved',
  },
  {
    id: 27,
    studentName: 'Rin Nary',
    room: 'C311',
    checkIn: '2025-08-18',
    checkOut: '2025-08-20',
    status: 'Rejected',
  },
  {
    id: 28,
    studentName: 'Srey Pich',
    room: 'A110',
    checkIn: '2025-08-21',
    checkOut: '2025-08-26',
    status: 'Pending',
  },
  {
    id: 29,
    studentName: 'Kosal Dara',
    room: 'B211',
    checkIn: '2025-08-23',
    checkOut: '2025-08-28',
    status: 'Approved',
  },
  {
    id: 30,
    studentName: 'Sophal Rith',
    room: 'C312',
    checkIn: '2025-08-19',
    checkOut: '2025-08-22',
    status: 'Rejected',
  },
])

// Pagination settings
const perPage = 5
const currentPage = ref(1)

// Filtered requests based on search query
const filteredRequests = computed(() =>
  stayRequests.value.filter(
    (request) =>
      request.studentName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      request.room.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      request.status.toLowerCase().includes(searchQuery.value.toLowerCase()),
  ),
)

// Compute total pages after filtering
const totalPages = computed(() => Math.ceil(filteredRequests.value.length / perPage))

// Paginated requests
const paginatedRequests = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredRequests.value.slice(start, start + perPage)
})

// Pagination methods
const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}

const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}
</script>

<template>
  <AdminLayout>
    <div class="w-full space-y-3 font-kantumruy-pro">
      <!-- Breadcrumb + Search -->
      <div
        class="w-full p-4 bg-white rounded-md font-kantumruy-pro border border-slate-400 space-y-3"
      >
        <div class="flex items-center text-[16px] gap-2">
          <router-link :to="{ name: 'dashboard' }" class="text-slate-400 hover:text-slate-500">
            Dashboard
          </router-link>
          <component :is="Arrow" class="w-4 h-4" />
          <span class="capitalize">{{ route.name }}</span>
        </div>
        <hr class="text-slate-300" />

        <div class="flex justify-between">
          <div class="w-1/2 relative">
            <input
              type="text"
              placeholder="Search..."
              v-model="searchQuery"
              class="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <span class="absolute top-0 left-0 bottom-0 flex justify-start items-center p-2"
              ><component :is="Search" class="text-slate-400"></component
            ></span>
          </div>

          <!-- Buttons -->
          <div class="flex gap-2">
            <button
              class="flex justify-center items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-md cursor-pointer hover:shadow-xl active:bg-green-400"
            >
              <component :is="CSV"></component>
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Table with pagination -->
      <div class="w-full overflow-x-auto bg-white rounded-lg shadow-sm border border-slate-400">
        <table class="min-w-full border-gray-200">
          <thead class="bg-secondary text-white">
            <tr>
              <th class="px-4 py-2 border-b border-slate-300 text-left">#</th>
              <th class="px-4 py-2 border-b border-slate-300 text-left">Student Name</th>
              <th class="px-4 py-2 border-b border-slate-300 text-left">Room</th>
              <th class="px-4 py-2 border-b border-slate-300 text-left">Check-In Date</th>
              <th class="px-4 py-2 border-b border-slate-300 text-left">Check-Out Date</th>
              <th class="px-4 py-2 border-b border-slate-300 text-left">Status</th>
              <th class="px-4 py-2 border-b border-slate-300 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(request, index) in paginatedRequests"
              :key="request.id"
              class="hover:bg-gray-50 transition"
            >
              <td class="px-4 py-2 border-b border-slate-300">
                {{ (currentPage - 1) * perPage + index + 1 }}
              </td>
              <td class="px-4 py-2 border-b border-slate-300">
                {{ request.studentName }}
              </td>
              <td class="px-4 py-2 border-b border-slate-300">
                {{ request.room }}
              </td>
              <td class="px-4 py-2 border-b border-slate-300">
                {{ request.checkIn }}
              </td>
              <td class="px-4 py-2 border-b border-slate-300">
                {{ request.checkOut }}
              </td>
              <td class="px-4 py-2 border-b border-slate-300">
                <span
                  class="px-3 py-1 rounded-full text-xs"
                  :class="{
                    'bg-green-100 text-green-700': request.status === 'Approved',
                    'bg-yellow-100 text-yellow-700': request.status === 'Pending',
                    'bg-red-100 text-red-700': request.status === 'Rejected',
                  }"
                >
                  {{ request.status }}
                </span>
              </td>
              <td class="px-4 py-1 border-b border-slate-300">
                <button
                  class="bg-blue-500 text-white p-1 rounded hover:bg-blue-600 transition mr-2"
                >
                  <component :is="View" class="size-5"></component>
                </button>
                <button
                  class="bg-amber-400 text-white p-1 rounded hover:bg-red-600 transition mr-2"
                >
                  <component :is="Edit" class="size-5"></component>
                </button>
                <button class="bg-red-500 text-white p-1 rounded hover:bg-red-600 transition">
                  <component :is="Delete" class="size-5"></component>
                </button>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="flex items-center justify-between px-6 py-3 border-gray-200 bg-gray-50">
          <div class="flex flex-row justify-end items-center gap-2">
            <p class="text-sm text-gray-600">Showing 1 to 2 of 50 results</p>
            <input
              type="number"
              v-model.number="perPage"
              min="1"
              class="w-16 px-2 border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          </div>
          <div class="flex gap-2">
            <button
              @click="prevPage"
              :disabled="currentPage === 1"
              class="p-2 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              <component :is="Arrow" class="w-4 h-4 rotate-180"></component>
            </button>
            <button class="px-3 py-1 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600">
              1
            </button>
            <button class="px-3 py-1 text-sm bg-gray-200 rounded-lg hover:bg-gray-300">2</button>
            <button class="px-3 py-1 text-sm bg-gray-200 rounded-lg hover:bg-gray-300">3</button>
            <button
              @click="nextPage"
              :disabled="currentPage === totalPages"
              class="p-2 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              <component :is="Arrow" class="w-4 h-4"></component>
            </button>
          </div>
        </div>
      </div>
    </div>
  </AdminLayout>
</template>
