<script setup lang="ts">
import SmallBoxPayViewDetails from '@/components/SmallBoxPayViewDetails.vue'
import { Arror, Block, Delete, Edit, Search, View } from '@/stores/icons'
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const students = ref([
  {
    id: 1,
    idCard: 'ST123456',
    firstName: 'John',
    lastName: 'Doe',
    major: 'Computer Science',
    level: 'Undergraduate',
    year: 3,
    paidAt: '2025-06-15',
    invoice: 'INV-001',
    reviewedAt: '2025-06-20',
    status: 'Approved',
  },
  {
    id: 2,
    idCard: 'ST789012',
    firstName: 'Jane',
    lastName: 'Smith',
    major: 'Mathematics',
    level: 'Graduate',
    year: 1,
    paidAt: null,
    invoice: null,
    reviewedAt: null,
    status: 'Pending',
  },
  {
    id: 2,
    idCard: 'ST789012',
    firstName: 'Jane',
    lastName: 'Smith',
    major: 'Mathematics',
    level: 'Graduate',
    year: 1,
    paidAt: '2025-06-15',
    invoice: '../../assets/images/invoice.jpg',
    reviewedAt: null,
    status: 'Pending',
  },
  // Add more students...
])

// Filter students who haven't paid
const unpaidStudents = computed(() => students.value.filter((student) => !student.reviewedAt))
</script>

<template>
  <small-box-pay-view-details v-if="false" />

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
        <table class="min-w-full w-full table-auto border-collapse text-left">
          <thead class="bg-violet-500 text-white dark:text-gray-200">
            <tr>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">ID</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">
                ID Card Student
              </th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">First Name</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Lanst Name</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Major</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Level</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Year</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Paid At</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Invoice</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Reviews At</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Status</th>
              <th class="px-4 py-2 border-b dark:border-gray-700 border-slate-200">Action</th>
            </tr>
          </thead>
          <tbody
            class="bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 border-slate-200"
          >
            <!-- Table rows go here -->

            <tr v-for="(student, index) in unpaidStudents" :key="student.id">
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ index + 1 }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ student.idCard }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ student.firstName }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ student.lastName }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ student.major }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ student.level }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ student.year }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ student.paidAt ?? 'N/A' }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                <img v-if="!student.invoice" :src="student.invoice ?? ''" alt="Invoice Image" />
                <span v-else>Invoice Null</span>
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ student.reviewedAt ?? 'N/A' }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 font-Kantumruy">
                {{ student.status }}
              </td>
              <td class="px-4 py-2 border-b dark:border-gray-700 border-slate-200 text-center">
                <div class="flex justify-center items-center gap-2">
                  <button class="text-white bg-amber-500 rounded-md p-0.5 cursor-pointer">
                    <component :is="View" class="size-5" />
                  </button>
                  <button class="text-white bg-blue-500 rounded-md p-0.5 cursor-pointer">
                    <component :is="Edit" class="size-5" />
                  </button>
                  <button class="text-white bg-red-500 rounded-md p-0.5 cursor-pointer">
                    <component :is="Delete" class="size-5" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="w-full p-3 pt-1 flex justify-end items-center gap-1">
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
