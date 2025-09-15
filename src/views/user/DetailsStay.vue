<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import LayoutStudent from '@/layouts/LayoutStudent.vue'
import { ref, computed } from 'vue'
import { Arror } from '@/stores/icons'

const route = useRoute()
const router = useRouter()
const stayId = Number(route.params.id)

// mock data with member details
interface Member {
  id: number
  firstName: string
  lastName: string
  avatar: string
  studentId: string
  skill: string
  level: string
  year: number
}

interface Stay {
  id: number
  members: Member[]
}

const stayHistory: Stay[] = [
  {
    id: 1,
    members: [
      {
        id: 1,
        firstName: 'Sovanna',
        lastName: 'Man',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
        studentId: 'STU001',
        skill: 'Programming',
        level: 'Intermediate',
        year: 2,
      },
      {
        id: 2,
        firstName: 'Chanthy',
        lastName: 'Khmer',
        avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
        studentId: 'STU002',
        skill: 'Design',
        level: 'Beginner',
        year: 1,
      },
      {
        id: 3,
        firstName: 'Sokha',
        lastName: 'Chhin',
        avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
        studentId: 'STU003',
        skill: 'Marketing',
        level: 'Advanced',
        year: 3,
      },
      {
        id: 4,
        firstName: 'Rith',
        lastName: 'Ly',
        avatar: 'https://randomuser.me/api/portraits/men/4.jpg',
        studentId: 'STU004',
        skill: 'Finance',
        level: 'Intermediate',
        year: 2,
      },
      {
        id: 5,
        firstName: 'Srey',
        lastName: 'Chea',
        avatar: 'https://randomuser.me/api/portraits/women/5.jpg',
        studentId: 'STU005',
        skill: 'HR',
        level: 'Beginner',
        year: 1,
      },
      {
        id: 6,
        firstName: 'Vannak',
        lastName: 'Kim',
        avatar: 'https://randomuser.me/api/portraits/men/6.jpg',
        studentId: 'STU006',
        skill: 'Programming',
        level: 'Advanced',
        year: 3,
      },
    ],
  },
  {
    id: 2,
    members: [
      {
        id: 7,
        firstName: 'Sophea',
        lastName: 'Chan',
        avatar: 'https://randomuser.me/api/portraits/women/7.jpg',
        studentId: 'STU007',
        skill: 'Design',
        level: 'Intermediate',
        year: 2,
      },
    ],
  },
]

const stay = stayHistory.find((s) => s.id === stayId)

// Pagination
const currentPage = ref(1)
const pageSize = 5

const totalPages = computed(() => {
  return stay ? Math.ceil(stay.members.length / pageSize) : 1
})

const paginatedMembers = computed(() => {
  if (!stay) return []
  const start = (currentPage.value - 1) * pageSize
  const end = start + pageSize
  return stay.members.slice(start, end)
})

function goToPage(page: number) {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}
</script>

<template>
  <LayoutStudent>
    <div class="p-4 font-Kantumruy min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col gap-4">
      <!-- Header -->
      <div
        class="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow"
      >
        <div class="w-full flex justify-between items-center gap-2">
          <div class="flex justify-start items-center gap-2">
            <h2 class="text-xl text-gray-400">និស្សិត</h2>
            <component class="text-xl text-gray-400" :is="Arror" />
            <h2
              class="text-xl text-gray-400 cursor-pointer hover:text-blue-400"
              @click="router.back()"
            >
              ប្រវត្តិការស្នាក់នៅ
            </h2>
            <component class="text-xl text-gray-400" :is="Arror" />
            <h2 class="text-xl text-gray-800 dark:text-gray-100">សមាជិកនៅបន្ទប់</h2>
          </div>
          <button
            @click="router.back()"
            class="cursor-pointer px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            ត្រឡប់ក្រោយ
          </button>
        </div>
        <hr class="w-full text-slate-400 my-4" />
        <p class="w-full text-slate-400">ប្រវត្តិការស្នាក់នៅរបស់សិស្សនិស្សិត</p>
      </div>

      <!-- Members Table -->
      <div class="bg-white dark:bg-slate-800 overflow-clip rounded-xl shadow-md">
        <div v-if="stay" class="overflow-x-auto">
          <table class="w-full text-sm text-left text-gray-600 dark:text-gray-300">
            <thead class="bg-green-800 text-white text-sm uppercase">
              <tr>
                <th class="px-4 py-3">រូបភាព</th>
                <th class="px-4 py-3">នាមត្រកូល</th>
                <th class="px-4 py-3">នាមខ្លួន</th>
                <th class="px-4 py-3">អត្ថលេខ</th>
                <th class="px-4 py-3">ជំនាញ</th>
                <th class="px-4 py-3">កម្រិត</th>
                <th class="px-4 py-3">ឆ្នាំ</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-700">
              <tr
                v-for="member in paginatedMembers"
                :key="member.id"
                class="hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              >
                <td class="px-4 py-2">
                  <img
                    :src="member.avatar"
                    alt="Avatar"
                    class="w-12 h-12 rounded-full object-cover"
                  />
                </td>
                <td class="px-4 py-2">{{ member.lastName }}</td>
                <td class="px-4 py-2">{{ member.firstName }}</td>
                <td class="px-4 py-2">{{ member.studentId }}</td>
                <td class="px-4 py-2">{{ member.skill }}</td>
                <td class="px-4 py-2">{{ member.level }}</td>
                <td class="px-4 py-2">{{ member.year }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div v-else class="text-red-500">រកមិនឃើញព័ត៌មាន</div>

        <!--  -->
        <!-- Pagination -->
        <div
          class="w-full p-4 flex justify-end items-center border-t border-slate-200 dark:border-slate-600 dark:text-white"
        >
          <div class="flex gap-1">
            <button
              @click="goToPage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="border px-1 w-6.5 h-6.5 flex justify-center items-center rounded-md hover:bg-green-100 dark:hover:bg-slate-600"
            >
              <component class="rotate-180" :is="Arror" />
            </button>
            <button
              v-for="page in totalPages"
              :key="page"
              @click="goToPage(page)"
              :class="page === currentPage ? 'bg-green-600 text-white' : ''"
              class="border px-1 w-6.5 h-6.5 flex justify-center items-center rounded-md hover:bg-green-100 dark:hover:bg-slate-600"
            >
              {{ page }}
            </button>
            <button
              @click="goToPage(currentPage + 1)"
              :disabled="currentPage === totalPages"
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
